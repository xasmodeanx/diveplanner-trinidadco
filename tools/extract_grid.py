"""Build the illustrated South Shore tiles. See docs/TERRAIN.md for data and limits."""
import argparse
import base64
import hashlib
import heapq
import json
from math import cos, exp, hypot, pi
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


# Interpreted banks from the three co-registered NAIP flights. Local east,
# south in feet. Each pair of lines bounds the main pool, not every inlet.
# See docs/TERRAIN.md for the dates, gauge statistics and review stations.
LOW, MID, HIGH = 6164.29, 6179.62, 6182.87
NORTH_2013 = [
    (-2900, -1420), (-2520, -1540), (-2420, -1620), (-2400, -1760), (-2370, -1800),
    (-2230, -1860), (-2100, -1850), (-2020, -1890), (-1900, -2000), (-1700, -2240),
    (-1500, -2360), (-1200, -2610), (-1000, -2650), (-980, -2930),
    (-930, -2940), (-800, -2780), (-690, -2690), (-550, -2640),
    (-500, -2550), (-390, -2570), (-300, -2440), (-100, -2250),
    (-10, -2170), (110, -2140), (180, -2190), (320, -2100),
    (490, -2060), (720, -2070), (740, -2695), (920, -2820),
    (1020, -2780), (1140, -2735), (1180, -2690), (1220, -2520), (1330, -2440),
    (1500, -2380), (1540, -2300), (1600, -2300), (1680, -2330),
    (1720, -2370), (1780, -2470), (1900, -2550),
    (2000, -2610), (2100, -2700), (2260, -2560), (2420, -2390), (2480, -2300),
    (2610, -2200), (2720, -2080), (2740, -1730), (2900, -1720),
]
SOUTH_2013 = [
    (-2900, 100), (-2780, 100), (-2760, 205), (-2700, 180), (-2620, 35),
    (-2440, -20), (-2290, -70), (-2100, -110), (-2060, -195), (-1900, -235),
    (-1790, -300), (-1610, -290), (-1500, -155), (-1370, -25), (-1220, -50),
    (-960, -125), (-790, -85), (-490, -165), (-440, -320), (-380, -335),
    (-325, -460), (-270, -470), (-200, -405), (-80, -365), (-49, -380),
    (-38, -515), (-20, -525), (60, -550), (105, -560), (145, -525), (205, -430),
    (275, -420), (390, -490), (540, -540), (560, -505), (568, -300),
    (690, -345), (760, -495), (900, -705), (1080, -910), (1260, -916),
    (1360, -980), (1500, -1040),
    (2000, -1110), (2060, -1030), (2066, -865), (2100, -885), (2180, -860), (2220, -950),
    (2270, -1180),
    (2340, -1370), (2680, -1580), (2720, -1545), (2780, -1290), (2900, -1280),
]
# A small detached patch of dry ground west of the point at low water.
ISLAND = [
    (-1670, -745), (-1540, -820), (-1420, -895), (-1360, -880),
    (-1230, -945), (-1190, -910), (-1210, -820), (-1330, -805),
    (-1420, -765), (-1550, -730), (-1670, -745),
]
NORTH_2023 = [
    (-2900, -1480), (-2600, -1590), (-2560, -1690), (-2540, -2045), (-2300, -1920),
    (-2120, -1900), (-1940, -2045), (-1880, -2120), (-1680, -2335),
    (-1600, -2380), (-1540, -2430), (-1430, -2530),
    (-1190, -2710), (-1100, -2740), (-1080, -3120), (-940, -3110),
    (-730, -2930), (-600, -2880), (-460, -2850), (-310, -2760), (-210, -2680),
    (-130, -2470), (-60, -2450), (0, -2330), (150, -2320),
    (295, -2170), (450, -2130), (500, -2150), (520, -2870),
    (560, -2810), (620, -2680), (835, -2800), (880, -2950), (1020, -2810),
    (1140, -2850), (1200, -2720), (1240, -2710), (1280, -2495),
    (1380, -2450), (1520, -2420), (1640, -2380), (1720, -2430),
    (1840, -2540), (1880, -2575), (1940, -2600), (1960, -2895), (2220, -2640),
    (2560, -2305), (2680, -2180), (2910, -1950),
]
NORTH_2019 = [
    (-2900, -1490), (-2600, -1640), (-2580, -1690), (-2560, -2070), (-2340, -1950),
    (-2130, -1910), (-1940, -2070), (-1880, -2140), (-1680, -2350),
    (-1600, -2390), (-1540, -2440), (-1440, -2545), (-1200, -2750), (-1140, -2760),
    (-1120, -3130), (-900, -3120), (-720, -2950), (-420, -2870),
    (-300, -2790), (-140, -2680), (-60, -2510), (100, -2370),
    (220, -2310), (300, -2190), (480, -2155), (495, -2920),
    (560, -2840), (620, -2700), (700, -2730), (825, -2850), (880, -2990), (1010, -2825),
    (1140, -2860), (1200, -2730), (1240, -2725), (1280, -2520),
    (1380, -2460), (1520, -2435), (1640, -2395), (1720, -2445),
    (1840, -2550), (1880, -2585), (1940, -2610), (1960, -2920), (2200, -2680),
    (2370, -2510), (2680, -2200), (2900, -1980),
]
SOUTH_2023 = [
    (-2900, 375), (-2750, 590), (-2660, 610), (-2640, 180), (-2580, 105), (-2470, 140),
    (-2460, 685), (-2250, 645), (-2090, 425), (-1780, 285), (-1700, 230),
    (-1170, 195), (-950, 225), (-700, 55), (-450, 5), (-355, 70), (-265, 95),
    (-133, 70), (-50, 50), (0, 33), (52, 2), (104, -37), (119, 27), (170, 52),
    (245, 56), (350, 21), (417, -40), (553, -155), (740, -105), (760, -260), (800, -440),
    (870, -580), (960, -695), (1040, -803), (1120, -855), (1260, -855),
    (1340, -930), (1400, -972), (1500, -990), (1820, -1020), (1980, -980),
    (2000, -590), (2060, -505), (2068, -250), (2220, -365), (2400, -640),
    (2405, -1070), (2500, -1195), (2680, -1220), (2900, -1160),
]
SOUTH_2019 = [
    (-2900, 650), (-2620, 625), (-2600, 165), (-2540, 125), (-2520, 665),
    (-2485, 725), (-2481, 975), (-2450, 970), (-2445, 710),
    (-2180, 645), (-2100, 470), (-1980, 400), (-1740, 350), (-1610, 335),
    (-1170, 220), (-1050, 220), (-940, 295), (-810, 135), (-665, 55),
    (-550, 50), (-460, 120), (-355, 90), (-245, 155), (-95, 115), (50, 85),
    (246, 86), (380, 19), (560, -135), (760, -65), (800, -300), (840, -515),
    (960, -645), (1040, -785), (1110, -840), (1310, -850), (1360, -925),
    (1400, -960), (1500, -975), (1550, -975), (1630, -805), (1860, -845),
    (1900, -515), (1940, -185), (1980, -180), (2100, -245), (2200, -330),
    (2340, -445), (2416, -600), (2422, -1040), (2500, -1170),
    (2600, -1195), (2680, -1200), (2900, -1110),
]
# Shape at the group pin from the undated reference, positioned for Reset.
POINT = [
    (-915, 175), (-707, 40), (-505, -20), (-435, -59), (-386, -71),
    (-344, 26), (-269, 70), (-202, 66), (-105, 38), (-47, 17),
    (0, -9), (40, -38), (86, -94), (108, -119), (119, -97),
    (127, -19), (146, 16), (198, 36), (282, 43), (335, 10),
    (415, -65), (555, -188), (756, -145), (820, -555),
]

# Approximate plan position of the pre-dam Purgatoire River, read from
# USGS Trinidad (1951), 1:24,000. No old elevation is a modern sounding.
RIVER = [
    (-2960, 90), (-2590, -10), (-2170, -230), (-1980, -430),
    (-1800, -830), (-1620, -1200), (-1430, -1450), (-1300, -1730),
    (-1080, -1860), (-830, -1920), (-520, -1910), (-250, -1850),
    (0, -1730), (230, -1520), (520, -1300), (740, -1130),
    (1010, -1040), (1270, -1030), (1490, -1100), (1740, -1300),
    (2040, -1560), (2250, -1930), (2380, -2290), (2640, -2640),
]


def road_z(x):
    return along(x, [(-880, 219), (-604, 166), (-410, 167), (-123, 170),
                     (272, 181), (703, 195), (1202, 216), (1530, 214), (1810, 188), (2630, 41)])


def line_at(x, line):
    """Crossing and distance to the nearest segment for one grid column.

    Using Z alone would project each narrow point into a long ridge. Search
    in order of horizontal distance so we can stop once no closer line fits.
    """
    segments = []
    for (xa, za), (xb, zb) in zip(line, line[1:]):
        dx, dz = xb - xa, zb - za
        gap = max(0, min(xa, xb) - x, x - max(xa, xb))
        segments.append((gap * gap, x - xa, za, dx, dz, dx * dx + dz * dz))
    segments.sort()

    def distance(z):
        best = float('inf')
        for gap, u, za, dx, dz, square in segments:
            if gap >= best:
                break
            v = z - za
            t = max(0, min(1, (u * dx + v * dz) / square))
            a, b = u - t * dx, v - t * dz
            best = min(best, a * a + b * b)
        return best ** .5

    return along(x, line), distance


def island_at(x):
    # A separate shoreline is needed here. The main ground falls away
    # again on the landward side of the low-water island.
    _, distance = line_at(x, ISLAND)
    cuts = sorted(za + (zb - za) * (x - xa) / (xb - xa)
                  for (xa, za), (xb, zb) in zip(ISLAND, ISLAND[1:])
                  if min(xa, xb) <= x < max(xa, xb))

    def height(z):
        d = distance(z)
        if len(cuts) == 2 and cuts[0] <= z <= cuts[1]:
            return LOW + .05 * d
        return LOW - .06 * d

    return height


# Some north-south sections cross the lake *twice*. Follow the second
# pair of edges of Carpios Cove instead of stopping at the first point.
# East, north and south in feet, from the 2023 and 2013 aerials.
COVE = [
    (-400, -3477, -3278), (-300, -3383, -3215), (-200, -3315, -3168),
    (-100, -3299, -3090), (0, -3362, -3022), (100, -3351, -2865),
    (200, -3304, -2478), (300, -3200, -2368), (400, -3053, -2248),
    (500, -2886, -2174), (600, -2718, -2140), (700, -2718, -2140),
]
COVE_LOW = [
    (0, -3300, -3290), (80, -3291, -3166), (160, -3187, -2768),
    (240, -3061, -2810), (320, -2977, -2496), (400, -2935, -2329),
    (480, -2831, -2266), (560, -2726, -2224), (640, -2663, -2140),
]
# Narrow dark band behind the track in 2023, inside the broader 2019
# backwater. Its color differs from open water, so only infer a depression.
HOLLOW = [
    (-925, 208, 268), (-875, 300, 368), (-825, 342, 410), (-775, 357, 415),
    (-725, 342, 420), (-675, 326, 431), (-575, 326, 431), (-525, 326, 420),
    (-475, 316, 415), (-425, 310, 404), (-375, 310, 389), (-325, 310, 373),
    (-275, 279, 373), (-225, 279, 378), (-175, 284, 368), (-125, 263, 357),
    (-75, 268, 352), (-25, 297, 315),
]


def span(x, edges):
    return tuple(along(x, [(row[0], row[i]) for row in edges]) for i in (1, 2))


def shore(x):
    south, south_dist = line_at(x, SOUTH_2013)
    north, north_dist = line_at(x, NORTH_2013)
    s_mid, s_mid_dist = line_at(x, SOUTH_2023)
    n_mid, n_mid_dist = line_at(x, NORTH_2023)
    s_high, s_high_dist = line_at(x, SOUTH_2019)
    n_high, n_high_dist = line_at(x, NORTH_2019)
    island = island_at(x)

    # Retreat from the old river where the modern pool cuts across a bend.
    # The deep band lies in open water, not at the bottom of a V-shaped cut.
    def center(q):
        s, n = along(q, SOUTH_2013), along(q, NORTH_2013)
        span = s - n
        return max(n + .25 * span, min(s - .25 * span,
                                       .75 * along(q, RIVER) + .125 * (n + s)))

    # Average along the bend, so that small headlands do not steer the river.
    axis = sum(center(x + i * 40) * (7 - abs(i)) for i in range(-6, 7)) / 49
    axis = max(north + 70, min(south - 70, axis))
    # Relative relief below the July 2013 edge. The fishing chart suggests
    # a shallower western reach, then a broad lower floor toward the dam.
    relief = along(x, [(-2900, 22), (-1950, 27), (-1250, 31),
                       (-400, 34), (800, 35), (1750, 36), (2900, 33)])
    east = smooth((x + 540) / 740)
    road = road_z(x)
    near, far = span(x, HOLLOW)
    c1, c2 = span(x, COVE)
    low1, low2 = span(x, COVE_LOW)

    def carpios(z, bank):
        # Keep the peninsula between the two water bodies. Soften only
        # the end of the cove where it opens out into the main reservoir.
        if not (-420 < x < 650 and z < -2050):
            return bank
        gap = min(z - c1, c2 - z)
        if gap < 0:
            arm = MID - .17 * gap
        elif x < 0:
            arm = MID - (4 + 11.33 * smooth((x + 310) / 310)) * smooth(gap / 93)
        else:
            low_gap = min(z - low1, low2 - z)
            if low_gap < 0:
                arm = MID - (MID - LOW) * gap / max(1, gap - low_gap)
            else:
                arm = LOW - (10 + 11 * smooth(x / 480)) * (1 - exp(-low_gap / 99))
        blend = smooth((x + 420) / 110) * smooth((650 - x) / 110)
        return bank + blend * (min(arm, bank) - bank)
    ref = min(s_mid - 6, max(south + 8, along(x, POINT)))
    spit = smooth((x + 1130) / 480) * smooth((810 - x) / 290)

    def elevation(z, d):
        if north <= z <= south:
            # Approximate the shape visible on the fishing chart. A shelf
            # extends farther on the west side of the bend. On the east the
            # slope breaks earlier. Across the river the bank rises quickly.
            if z < axis:
                side = north_dist(z)
                t = side / (side + axis - z)
                fall = 1 - (1 - t) ** 3.5
            else:
                side = south_dist(z)
                t = side / (side + z - axis)
                west = .33 * t + .67 * smooth((t - .43) / .53)
                drop = .22 * t + .78 * smooth(t / .56)
                fall = west + (drop - west) * east
            # A historic bend can run into the side of the present pool.
            # Taper the available relief against both banks, including
            # promontories on the opposite side of the section.
            clearance = min(south_dist(z), north_dist(z))
            bank_limit = 1 - (1 - min(1, clearance / 190)) ** 2
            bed = LOW - relief * min(fall, bank_limit)
            if -2350 < x < -500:
                bed = max(bed, island(z))
            return bed

        # Above the lowest waterline, interpolate *between* the dated
        # boundaries. Keep small separations where photo registration differs.
        if z < north:
            a, b, c = north_dist(z), n_mid_dist(z), n_high_dist(z)
            within_mid, within_high = z >= n_mid, z >= n_high
        else:
            a, b, c = south_dist(z), s_mid_dist(z), s_high_dist(z)
            within_mid, within_high = z <= s_mid, z <= s_high
        if within_mid:
            bank = LOW + (MID - LOW) * a / max(1, a + b)
        elif within_high:
            bank = MID + (HIGH - MID) * b / max(1, b + c)
        else:
            bank = HIGH + (6190.14 - HIGH) * c / max(1, c + d)
        if z < north:
            return carpios(z, bank)
        if not spit:
            return bank

        # Gravel point, road and the backwater visible behind it. The
        # undated point shape is illustrative and only used near the pin.
        ridge = max(s_high + 20, road)
        local = along(z, [(south, LOW), (ref, 6177.53), (s_mid, MID),
                          (s_high, HIGH), (ridge, 6184.9), (max(600, ridge + 180), 6190.2)])
        if z > ridge:
            margin = min(z - near, far - z)
            # No sounding or level is known for the isolated hollow.
            # Keep it exposed at Reset. The 2023 dark band supports a
            # shallow dip here, without implying a separate permanent pool.
            dip = 6179.7 - min(1.25, .029 * margin) if margin > 0 else 6179.7 - .063 * margin
            blend = smooth((x + 970) / 75) * smooth((-x - 8) / 50) * smooth((z - ridge) / 48)
            local += blend * (min(dip, local) - local)
        local -= 6.5 * exp(-((x + 935) / 43) ** 2 - ((z - 250) / 157) ** 2)
        return bank + spit * (local - bank)

    return elevation


# Limit the amount of ground flooding at once. The unadjusted valley and
# upper bank both put more area into some elevation bands than the entire
# reservoir has available. These monotone adjustments redistribute relief
# within the unobserved ranges only. Each pair maps an initial estimate
# to a revised bed elevation, feet NGVD 29. See docs/TERRAIN.md.
LOWER = [
    (6128.29, 6128.29), (6128.75, 6130), (6129.1, 6131),
    (6130.1, 6133), (6131.2, 6134), (6134.59, 6136),
    (6135.44, 6137), (6136, 6138), (6138.57, 6141),
    (6140.2, 6142), (6142.6, 6143), (6144.8, 6144.8),
]
UPPER = [
    (6182.87, 6182.87), (6183.62, 6185), (6184.45, 6186),
    (6186.53, 6187), (6190.14, 6190.14),
]


# Starting at 6,118 ft, each entry gives the offset to the corresponding
# preliminary elevation at full weight. Invert the curve between knots.
# Fitted to a share of the Corps' whole-lake area at each elevation. These
# are model parameters, not sounding corrections. See docs/TERRAIN.md.
OFFSHORE = [
    10.34, 13.10, 13.52, 13.62, 13.75, 14.73, 15.36, 15.25,
    14.91, 13.94, 13.20, 12.58, 11.78, 11.047, 10.334, 9.522,
    9.182, 10.943, 12.4, 12.1, 11.8, 11.5, 11.3, 11.0,
    11.7, 13.3, 13.0, 12.7, 12.3, 11.9, 11.5, 11.2,
    11.0, 10.4, 9.8, 9.2, 8.6, 8.0, 7.4,
]
# A curve must meet the lowest photographed edge continuously at all
# weights. A monotone full-weight fit guarantees all the blends are too.
INPUTS = [h + delta for h, delta in enumerate(OFFSHORE, 6118)] + [LOW]
assert all(a < b for a, b in zip(INPUTS, INPUTS[1:]))


def channel(x, z, y):
    # The west shelf carries farther offshore. Blend into the deeper
    # former valley beyond the point, retaining the photographed banks.
    shelf = 315 * smooth((-x - 130) / 400) * smooth((x + 1950) / 850)
    weight = smooth((-z + .67 * max(0, abs(x) - 250) - 1000 - shelf) / 390)
    # Fade before the north bank’s low-water edge. Even a horizontal
    # shift of a few yards at a steep bank can bias the displayed shore.
    weight *= 1 - smooth((-z - 1300) / 650) * (1 - smooth((LOW - 6 - y) / 16))
    if not weight:
        return y
    knots = [(h + weight * d, h) for h, d in enumerate(OFFSHORE, 6118)]
    return along(y, knots + [(LOW, LOW)])


def terrain(x, z, elevation, point):
    dem, d = point(x, z)
    if not d:
        return ORIGIN + dem
    # Beyond the dam crest the ground can lie below the pool. This is
    # outside the reservoir, so keep it above the display water plane.
    if x - z > 5300:
        return 6190.65
    # Only soften the last few cells where the DEM was hydro-flattened.
    bed = elevation(z, d)
    bank = 6190.14 - d * .081
    y = bank + (bed - bank) * smooth(d / 32) + max(0, dem - 70.14)
    if LOWER[0][0] < y < LOWER[-1][0]:
        y = along(y, LOWER)
    if y < LOW:
        return channel(x, z, y)
    if MID < y < HIGH:
        # A steeper last section spreads inundation away from HIGH.
        # Both lake elevations still cross at their original banks.
        t = (y - MID) / (HIGH - MID)
        return MID + (y - MID) * (.70 + .30 * t)
    if HIGH < y < UPPER[-1][0]:
        return along(y, UPPER)
    return y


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
