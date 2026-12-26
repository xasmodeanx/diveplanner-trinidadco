"""Read shoreline checks from the shipped NAIP photos, independently of the bed.

    python3 tools/shore_checks.py > /tmp/shore-checks.json

Compare the result with tests/shore-checks.json. Requires Pillow with WebP.
See docs/TERRAIN.md for the photo and gauge alignment and limitations.
"""
from math import cos, floor, pi
from pathlib import Path
import json
import sys

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PIN_X, PIN_Z = 2531.672674, 1233.174405
FT = 2 * cos(37.1362093 * pi / 180) / .3048
STATIONS = [
    -2695, -2480, -2240, -1960, -1840, -1710, -1590, -1410, -1260, -1150, -890,
    -765, -585, -375, -215, -125, 50, 155, 235, 385, 570, 665, 850, 1045, 1150,
    1375, 1515, 1685, 1865, 2075, 2210, 2415, 2590, 2685,
]


def wet(year, r, g, b):
    # Color ranges for the three different flights, including the tan 2013
    # water. Turbidity, shoreline shadow and narrow inlets can fool this.
    if year == 2013:
        return abs(r - 157) <= 5 and abs(g - 158) <= 5 and abs(b - 131) <= 7 and abs(g - r) <= 4
    if year == 2019:
        return r < 85 and g - r >= 10 and b > 23
    return r < 106 and g - r >= -4 and g > 70 and b >= 29


def interval(pixels, year, x):
    col = floor(PIN_X + x / FT)
    rows = range(floor(PIN_Z - 3490 / FT), floor(PIN_Z + 1520 / FT))
    votes = [sum(wet(year, *pixels[col + i, row]) for i in (-1, 0, 1)) for row in rows]
    # Majority vote in a 3x3 neighborhood with double weight on this row.
    padded = [0, *votes, 0]
    start = None
    spans = []
    for row, a, b, c in zip(rows, padded, padded[1:], padded[2:]):
        if a + 2 * b + c >= 6:
            if start is None:
                start = row
        elif start is not None:
            spans.append((start, row))
            start = None
    left, right = max(spans, key=lambda pair: pair[1] - pair[0])
    return [round((row - PIN_Z) * FT) for row in (left, right)]


def main():
    sys.stdout.reconfigure(newline="\n")
    samples = [[x] for x in STATIONS]
    for year in (2013, 2023, 2019):
        with Image.open(ROOT / 'assets' / f'trinidad-{year}.webp') as photo:
            if photo.size != (3840, 2048) or photo.mode != 'RGB':
                raise ValueError('Check the NAIP edition')
            pixels = photo.load()
            for line in samples:
                line.extend(interval(pixels, year, line[0]))
    print('[\n' + ',\n'.join('  ' + json.dumps(line) for line in samples) + '\n]')


if __name__ == '__main__':
    main()
