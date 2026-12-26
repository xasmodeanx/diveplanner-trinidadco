"""Build the illustrated South Shore tiles. See docs/TERRAIN.md for data and limits."""
import argparse
import base64
import hashlib
import heapq
import json
from math import cos, exp, hypot, pi, sin
from pathlib import Path
import struct
import sys
import zlib

LAND = Path(__file__).with_name('trinidad-land.b64')
TIF_SHA = 'd2b6d0d6abf534d8afc95067261e9ab476e4ce7536b114a0450a0c8bf1aab757'
ORIGIN = 6120
# East, south, in feet from the group's pin. Both grids share the same nodes every 20 feet.
DETAIL = (-540, -1180, 221, 305, 5)
BASIN = (-2840, -3140, 286, 222, 20)
X, Z, NX, NZ, STEP = BASIN
PIXEL_FT = 2 * cos(37.1362093 * pi / 180) / .3048


def sample_land(path):
    """Import the public 3DEP land only. The hydro-flattened value is not a depth."""
    from PIL import Image
    if hashlib.sha256(path.read_bytes()).hexdigest() != TIF_SHA:
        raise ValueError('Check source edition, extent and pixel format')
    with Image.open(path) as img:
        assert img.size == (1200, 1000) and img.mode == 'F'
        samples = []
        for j in range(NZ):
            for i in range(NX):
                x = round(649.5 + (X + STEP * i) / PIXEL_FT)
                z = round(609.5 + (Z + STEP * j) / PIXEL_FT)
                feet = img.getpixel((x, z)) / .3048 - 3.45
                samples.append(round((feet - ORIGIN) * 100) if feet > 6190.2 else 0)
    raw = struct.pack(f'<{len(samples)}h', *samples)
    LAND.write_bytes(base64.encodebytes(zlib.compress(raw, 9)))


def land_mesh():
    data = zlib.decompress(base64.b64decode(LAND.read_bytes()))
    land = struct.unpack(f'<{NX * NZ}h', data)
    # Distance to a dry DEM sample for softening joins around the outer banks.
    distance = [float('inf')] * len(land)
    queue = []
    for index, value in enumerate(land):
        if value:
            distance[index] = 0
            queue.append((0, index))
    while queue:
        d, index = heapq.heappop(queue)
        if d != distance[index]:
            continue
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                k = index + di + dj * NX
                if 0 <= k < len(land) and 0 <= index % NX + di < NX:
                    step = d + STEP * hypot(di, dj)
                    if step < distance[k]:
                        distance[k] = step
                        heapq.heappush(queue, (step, k))

    def point(x, z):
        u, v = (x - X) / STEP, (z - Z) / STEP
        i, j = min(int(u), NX - 2), min(int(v), NZ - 2)
        a, b = u - i, v - j
        k = i + j * NX

        def blend(data):
            return ((1 - b) * ((1 - a) * data[k] + a * data[k + 1])
                    + b * ((1 - a) * data[k + NX] + a * data[k + NX + 1]))

        return blend(land) / 100, blend(distance)
    return point


def along(x, nodes):
    for (xa, a), (xb, b) in zip(nodes, nodes[1:]):
        if x <= xb:
            return a + (b - a) * max(0, (x - xa) / (xb - xa))
    return nodes[-1][1]


def smooth(t):
    t = max(0, min(t, 1))
    return t * t * (3 - 2 * t)


def shore(x):
    # Interpreted edges in local feet. Dates match daily gauge values, not an
    # instantaneous survey. The middle curve follows the supplied shoreline shape.
    shoals = [(-2850, 260), (-1700, 0), (-1050, -100), (-745, -70),
                    (-470, -125), (-440, -298), (-385, -326), (-325, -445),
                    (-260, -442), (-200, -382), (-80, -360), (-20, -394),
                    (-19, -467), (6, -520), (96, -540), (146, -511),
                    (203, -412), (279, -408), (398, -492), (505, -524),
                    (558, -470), (597, -293), (711, -285), (1150, -1050),
                    (1920, -1150), (2160, -720), (2580, -1500)]
    # A near-vertical reach of shore should not produce a wall running
    # hundreds of feet offshore. Soften only the inferred low-water edge.
    weights = [(dx, exp(-0.5 * (dx / 34) ** 2)) for dx in range(-100, 101, 5)]
    low = sum(w * along(x + dx, shoals) for dx, w in weights) / sum(w for _, w in weights)
    reference = along(x, [(-2850, 565), (-1760, 285), (-1150, 160), (-889, 184),
                          (-707, 72), (-505, -2), (-435, -59), (-386, -71),
                          (-344, 26), (-269, 70), (-202, 66), (-105, 38), (-47, 17),
                          (0, -7), (40, -38), (86, -94), (108, -119), (119, -97),
                          (127, -19), (146, 16), (198, 36), (282, 43), (335, 22),
                          (415, -18), (555, -188), (756, -134), (802, -252),
                          (888, -647), (1160, -922), (1740, -986), (2000, -412),
                          (2230, -487), (2520, -1260)])
    middle = along(x, [(-2850, 620), (-1770, 350), (-1110, 160), (-900, 205),
                       (-692, 55), (-435, -2), (-362, 43), (-265, 92), (-133, 71),
                       (-50, 50), (0, 33), (52, 2), (104, -37), (119, 27), (170, 52),
                       (245, 56), (350, 38), (417, -6), (553, -161), (749, -91),
                       (796, -200), (898, -591), (1120, -878), (1760, -930),
                       (2000, -310), (2240, -408), (2500, -1230)])
    high = along(x, [(-2850, 690), (-2120, 647), (-1750, 423), (-1115, 211),
                     (-967, 296), (-819, 153), (-661, 47), (-554, 51), (-479, 128),
                     (-292, 169), (-110, 140), (52, 99), (241, 84), (380, 16),
                     (565, -137), (776, -29), (812, -164), (846, -485),
                     (1040, -855), (1630, -854), (1860, -91), (2116, -209),
                     (2400, -457), (2500, -1150)])
    # A gently crowned, low gravel access track, flanked by a shallow backwater.
    road = road_z(x)
    middle = max(reference + 6, middle)
    return min(low, reference - 12), reference, middle, max(middle + 8, high), road


def road_z(x):
    return along(x, [(-880, 219), (-604, 166), (-410, 167), (-123, 170),
                     (272, 181), (703, 195), (1202, 216), (1530, 214), (1810, 188), (2630, 41)])


def illustrated_floor(x, z, elevation):
    """Limit deep water in this drawing. No surveyed bed is available.

    Preserve the shallow banks and the existing story around the tree.
    Outside that scene, lift the broad trough progressively. Inside, round
    the narrow hollow off above the zero-storage reference. All shape and
    transition constants here are artistic. The separate regression checks
    area and storage against whole-lake bounds, never point depths.
    """
    if elevation >= 6150:
        return elevation
    radius = hypot(x / 220, max(0, -z - 980) / 100)
    blend = smooth((radius - .6) / 1.9)
    outer = elevation + 17.2 * ((6150 - elevation) / 48.2) ** 1.15
    local = elevation if elevation >= 6123 else 6116 + 7 * exp((elevation - 6123) / 7)
    return local + blend * (outer - local)


def terrain(x, z, edges, point):
    dem, d = point(x, z)
    if not d:
        return ORIGIN + dem
    low, ref, middle, high, road = edges
    channel = min(low - 526, -1380 + 128 * sin(x / 316))
    # This is a schematic slope below the lowest exposed bank. Do not infer
    # soundings, submerged objects, navigable courses or access from it.
    depth_curve = [(channel, 6103), (low + (channel - low) * .55, 6124),
                   (low, 6164.29), (ref, 6177.53), (middle, 6179.62), (high, 6182.87)]
    ridge = max(high + 20, road)
    depth_curve.extend([(ridge, 6184.9), (max(600, ridge + 180), 6190.2)])
    south = along(z, depth_curve)
    if z < channel:
        south = 6103 + (channel - z) * .055
    # Local shoals, the hollow west of the spit and silt texture. The small
    # relief is artistic. Preserve continuity at the interpreted shorelines.
    hollow = hypot((x + 165) / 205, (z + 144 - (x + 165) * -.27) / 92)
    south -= 4.1 * smooth((1.09 - hollow) / .56)
    south += .75 * exp(-((hollow - 1.10) / .16) ** 2)
    if z > ridge:
        west = smooth((227 - x) / 301) * smooth((x + 1080) / 180)
        centre = road + 130 - x * .057
        south -= 9.9 * west * exp(-((z - centre) / 97) ** 2) * smooth((z - ridge) / 60)
    crossing = exp(-((x + 935) / 43) ** 2 - ((z - 250) / 157) ** 2)
    south -= 6.5 * crossing
    fine = .12 * sin(x / 7 + z / 5) + .07 * cos(z / 2.7 - x / 4.3)
    ripple = .54 * cos(z / 23 + x / 48) + .62 * sin(x / 29) * cos(z / 17)
    south += fine + smooth((ref - z) / 150) * ripple
    # Outer shore and broad floor, feathered to the 3DEP land boundary.
    bank = 6190.14 - min(87, d * .081)
    south = min(south, 6190.14 - d * .009)
    weight = smooth(d / 108) * smooth((z - channel + 1050) / 676)
    if z < channel:
        weight *= smooth((d - 120) / 460)
    elevation = bank + (south - bank) * weight + max(0, dem - 70.14)
    return illustrated_floor(x, z, elevation)


def tile(bounds):
    x0, z0, nx, nz, step = bounds
    point = land_mesh()
    columns = [(x, shore(x)) for x in range(x0, x0 + nx * step, step)]
    values = [round(100 * (terrain(x, z, edges, point) - ORIGIN))
              for z in range(z0, z0 + nz * step, step) for x, edges in columns]
    payload = struct.pack(f'<{nx * nz}h', *values)
    return base64.b64encode(payload).decode('ascii')


def main():
    sys.stdout.reconfigure(newline="\n")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, help='rebuild land cache from the pinned USGS GeoTIFF')
    parser.add_argument('--basin', action='store_true')
    args = parser.parse_args()
    if args.source:
        sample_land(args.source)
    print('// Illustrated Trinidad Lake relief. See docs/TERRAIN.md and tools/extract_grid.py.')
    if args.basin:
        print("globalThis.TrinidadBasin = '" + tile(BASIN) + "';")
    else:
        x, z, nx, nz, _ = DETAIL
        data = dict(nx=nx, nz=nz, x=x, z=z, heights=tile(DETAIL))
        print('globalThis.TrinidadGrid = Object.freeze(' + json.dumps(data, separators=(',', ':')) + ');')


if __name__ == '__main__':
    main()
