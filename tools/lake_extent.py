"""Convert the reviewed terrain and water masks to a coarse, stitched backdrop.

An illustration for orientation. Never substitute it for the South Shore
measurement surface or infer an observed depth at a map point. See TERRAIN.md.
"""
import argparse
import base64
import hashlib
from collections import deque
from math import cos, radians
from pathlib import Path
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
PIXEL = 2 * cos(radians(37.1362093)) / .3048
PX, PZ = 2531.672674, 1233.174405
# 1 foot intervals from 6115 through 6190. USACE, effective Nov 2019.
ACRES = [
    0, 1, 1, 2, 15, 29, 45, 61, 71, 78, 82, 85, 87, 90, 94, 97,
    102, 109, 116, 129, 147, 162, 168, 172, 177, 182, 188, 200, 219, 227, 235,
    242, 249, 258, 268, 282, 294, 304, 315, 325, 334, 343, 351, 358, 366, 374,
    384, 395, 407, 421, 439, 455, 475, 489, 503, 519, 534, 550, 564, 581, 599,
    617, 633, 649, 663, 674, 683, 690, 695, 701, 707, 719, 743, 760, 773, 786,
]


def main_pool(wet):
    """Keep the pool connected to open water near the dam. Fill isolated noise."""
    def flood(mask, j, i):
        fill = np.zeros_like(mask)
        queue = deque([(j, i)])
        fill[j, i] = True
        while queue:
            z, x = queue.popleft()
            for a, b in [(z + 1, x), (z - 1, x), (z, x + 1), (z, x - 1)]:
                if 0 <= a < mask.shape[0] and 0 <= b < mask.shape[1] and mask[a,b] and not fill[a,b]:
                    fill[a,b] = True
                    queue.append((a,b))
        return fill
    z, x = np.nonzero(wet)
    k = np.argmin((z - 900 / 4)**2 + (x - 2680 / 4)**2)
    pool = flood(wet, z[k], x[k])
    return pool | (~flood(~pool, 0, 0) & (mean(pool, 2) > .35))


def mean(a, radius=1):
    pad = np.pad(a * 1., radius, mode='edge')
    n = radius * 2 + 1
    return sum(pad[j:j+a.shape[0], i:i+a.shape[1]] for i in range(n) for j in range(n)) / n**2


def contours():
    """Classify the three dated NAIP water edges. RGB thresholds differ by flight."""
    masks = []
    for year in (2013, 2023, 2019):
        path = ROOT / 'assets' / f'trinidad-{year}.webp'
        with Image.open(path) as im:
            assert im.size == (3840, 2048)
            r, g, b = np.asarray(im.resize((960,512), Image.Resampling.BOX), dtype=np.float64).transpose(2,0,1)
        if year == 2013:
            wet = (abs(r-157)<7)&(abs(g-158)<7)&(abs(b-131)<10)&(abs(g-r)<5)
        elif year == 2023:
            wet = (r < 110)&(g-r>=5)&(g>76)&(g<129)&(b>35)&(g-b>20)
        else:
            wet = (r < 112)&(g-r>=16)&(b>28)
        masks.append(main_pool(mean(wet) > .4))
    return masks


def distance(mask):
    """8-neighbor distance to the mask, in pixels. Two monotone chamfer sweeps."""
    dist = np.where(mask, 0., 4096.)
    for _ in range(2):
        for axis in (dist, dist.T):
            for d in (axis, axis[::-1]):
                for i in range(1, d.shape[0]):
                    dst, prev = d[i], d[i-1]
                    np.minimum(dst, prev + 1, out=dst)
                    np.minimum(dst[1:], prev[:-1] + 2**.5, out=dst[1:])
                    np.minimum(dst[:-1], prev[1:] + 2**.5, out=dst[:-1])
    return dist


def sample(raster, u, v):
    """Bilinear interpolation at pixel-centre coordinates."""
    u, v = np.clip(u, 0, raster.shape[1]-1.00001), np.clip(v, 0, raster.shape[0]-1.00001)
    i, j = u.astype(int), v.astype(int)
    f, g = u-i, v-j
    return ((1-f)*raster[j,i]+f*raster[j,i+1])*(1-g) + ((1-f)*raster[j+1,i]+f*raster[j+1,i+1])*g


def axis(start, stop, before, after):
    """One narrow cell at the right edge of the 20-foot basin gives an exact seam."""
    return np.r_[start-before*40-320*np.arange(65,0,-1),
                 np.arange(start-before*40,stop,40),
                 np.arange(stop,stop+after*40+1,40),
                 stop+after*40+320*np.arange(1,66)]


def topography(path, expected, x, z, left, top, step):
    if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
        raise ValueError('Unexpected DEM edition')
    with Image.open(path) as im:
        assert im.mode == 'F' and im.tag_v2[33922][3:5] == (left,top)
        assert im.tag_v2[33550][0:2] == (step,step)
        feet = np.asarray(im, dtype=np.float64)/.3048 - 3.45
    return sample(feet, (x-left)/step-.5, (top-z)/step-.5)


def smooth(a):
    t = np.clip(a,0.,1.)
    return t*t*(3-2*t)


def outer_levels(targets, residual, levels):
    """Invert cumulative area without interpolating across a plateau."""
    # Subtracting the local mesh from rounded lake areas can leave fewer
    # acres at the next elevation. Pool adjacent reversals with equal weight
    # per foot. This preserves their total and keeps published inputs intact.
    blocks = []
    for value in residual:
        blocks.append((value, 1))
        while len(blocks) > 1 and blocks[-2][0] > blocks[-1][0]:
            b, n = blocks.pop()
            a, m = blocks.pop()
            blocks.append(((a*m+b*n)/(m+n), m+n))
    values, counts = zip(*blocks)
    area = np.repeat(values, counts)
    assert np.all(np.diff(area) >= 0) and np.isclose(area.sum(), residual.sum())
    # A flat step assigns no cells between the two elevations. At the
    # exact edge take the high side. Clamp outside the tabulated range.
    hi = np.searchsorted(area, targets, side='right')
    lo = np.maximum(0, hi-1)
    hi = np.minimum(len(area)-1, hi)
    span = area[hi]-area[lo]
    f = np.divide(targets-area[lo], span, out=np.zeros_like(span, dtype=float), where=span>0)
    return levels[lo]+f*(levels[hi]-levels[lo])


def background(source):
    # Keep a 40 ft ring around the pin, then 320 ft for the skyline only.
    xs = axis(-2840,2860,256,96)
    zs = axis(-3140,1280,80,70)
    x,z = np.meshgrid(xs,zs)
    u,v = PX+x/PIXEL, PZ+z/PIXEL
    mx,mz = -11644800+2*u,4460576-2*v
    near = topography(source/'elevation.tif',
        'd38c108d3e54661d78783e2dc3858d2851dd70112f570f8e61119c781bb7327f',
        mx,mz,-11646900,4461400,4)
    far = topography(source/'region2.tif',
        '024d6bd932955df136878969bcc29505037273c17384b6eb96066f928548df75',
        mx,mz,-11654000,4472000,40)
    t = smooth(np.minimum.reduce([mx+11646900,-11637300-mx,4461400-mz,mz-4455400])/180.)
    land = far*(1-t)+near*t
    # Only infer water inside the upstream pool. The downstream valley is
    # below the reservoir. Lift the display floor there rather than flooding it.
    low, mid, high = contours()
    hi = high | mid
    low &= hi
    def margin(m):
        d = distance(~m)-distance(m)
        return sample(mean(d),u/4-.5,v/4-.5)*4*PIXEL
    a,b,c = (margin(mask) for mask in (low,mid,hi))
    # Establish an ordering for filling the banks. Where dates agree, vary
    # slope with the width of the exposed margin. Where they do not, the
    # gap is strictly illustrative. Use no water-surface DEM as lake floor.
    edge = (x >= -2840)&(x <= 2860)&(z >= -3140)&(z <= 1280)
    flat = (land<6191.5)&(land>6188.)&(c>-1250)&(u<3200)
    d = distance(~flat)*40
    # Plan view of the old Purgatoire, west of the detailed basin.
    # The 1951 map shows a braided reach. Interpolate through its middle.
    course = np.interp(x, [-10200, -9100, -8250, -7370, -6800, -5900, -5150,
                           -4600, -3870, -3490, -3180, -2960, -2840],
                          [ 1900,  1350,   430,   -80,  -680,  -910,  -850,
                           -965,  -920,  -190,   110,    90,  -400])
    width = abs(z - course)
    drop = np.interp(x, [-9400, -8050, -6900, -5600, -4400, -3550, -2840],
                        [    1,     3,    11,    17,    23,    28,    31])
    west = 6164.29 - drop * (1 - (width/(np.maximum(0,a) + width + .01))**2.5)
    # The narrow end of the pool at the dam carries the deep end of the valley.
    deep = np.where(x < -2840, west, 6164.29 - np.clip(a/210,0,1)**.7 * 46)
    ranking = np.where(c>0,
                       np.where(b>0,
                                np.where(a>0,deep,
                                         6164.29+15.33*(-a)/(np.maximum(1,b-a))),
                                6179.62+3.25*(-b)/(np.maximum(1,c-b))),
                       6182.87+7.13*(-c)/(np.maximum(1, d-c)))
    # Short-scale shadows can cut isolated dry holes in the color masks.
    ranking = .50*ranking+.32*mean(ranking)+.18*mean(ranking,2)
    # Residual *area*, never a sounding. Subtract the fixed local mesh's
    # contribution and use the remaining area to grade the outer slope.
    basin = (ROOT/'src'/'basin.js').read_text(encoding='utf8').split("'")[-2]
    bank = np.frombuffer(base64.b64decode(basin),dtype='<i2').reshape(222,286).astype(float)*.01+6120
    bi,bj = (x+2840)/20,(z+3140)/20
    base = bank[np.clip(bj.astype(int),0,221),np.clip(bi.astype(int),0,285)]
    inset = np.hypot(np.maximum(0,np.maximum(-2840-x,x-2860)),np.maximum(0,np.maximum(-3140-z,z-1280)))
    valid = (c > -1100)&(land<6194)&(u<3195)&(x-z<=5300)&(v>0)&(v<2048)&(u>0)
    lakeside = valid & ~edge
    levels = np.arange(6115,6191)
    approx = (bank[1:,1:]+bank[1:,:-1]+bank[:-1,1:]+bank[:-1,:-1])/4
    local = np.array([(approx < ft).sum()*400/43560 for ft in levels])
    area = (np.array(ACRES)-local)*43560
    order = np.flatnonzero(lakeside.ravel())
    order = order[np.argsort(ranking.ravel()[order],kind='stable')]
    weights = np.outer(np.gradient(zs.astype(float)),np.gradient(xs.astype(float)))
    accum = np.cumsum(weights.ravel()[order])
    estimates = outer_levels(accum-.5*weights.ravel()[order],area,levels)
    assert np.all(np.diff(estimates) >= 0)
    rest = np.maximum(6190.65,land)
    # Terrain lower than the upstream water level beyond the dam is
    # displayed dry. Retain relief without suggesting a second lake.
    east = smooth((u-3130)/200)
    rest = np.maximum(rest,np.minimum(6190.65+east*38,6190.65+np.maximum(0,land-6040.)*.28))
    outside = np.where(valid, np.maximum(6190.2,land), rest)
    outside.ravel()[order] = estimates + np.maximum(0,accum-area[-1])/43560*.13
    # Do not distribute unlocated deep storage up the inlet. This guard
    # leaves an explicit volume residual instead of inventing an upstream pit.
    limit = np.interp(x, [-8400, -7000, -5400, -4200, -3200, -2840],
                         [6162., 6148., 6141., 6136., 6134., 6133.])
    outside = np.where((x < -2840)&(a>0),
                       np.maximum(outside, np.maximum(limit, west - 8)), outside)
    fit = smooth(inset/370.)
    bed = base*(1-fit)+outside*fit
    for lev in (6115,6120,6130,6140,6150,6160,6164.29,6177.53,6179.62,6182.87,6190):
        area = weights[(bed<lev)&~edge].sum()/43560 + (approx<lev).sum()*400/43560
        volume = (np.maximum(lev-bed,0)*weights)[~edge].sum()/43560 + np.maximum(lev-approx,0).sum()*400/43560
        print(lev, 'estimated acres, acre-ft',round(area,1), round(volume,1))
    return xs,zs,bed


def encode(source, output):
    xs,zs,bed = background(source)
    assert np.isfinite(bed).all() and bed.min() >= 6114 and bed.max() < 10215
    # One eighth foot precision for the mesh join, not the data accuracy.
    raw = np.round((bed-6120)*8).astype('<i2').tobytes()
    check = 2166136261
    for b in raw:
        check = ((check^b)*16777619)&0xffffffff
    print(len(xs),len(zs),xs.min(),xs.max(),zs.min(),zs.max(),hex(check),hashlib.sha256(raw).hexdigest())
    output.write_bytes(b"// JB-206. Coarse orientation mesh only. Generated by tools/lake_extent.py.\nglobalThis.TrinidadExtent = '" +base64.b64encode(raw)+b"';\n")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    args = parser.parse_args()
    encode(args.source,args.output)
