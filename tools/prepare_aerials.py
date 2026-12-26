"""JB-206. Reprojected USGS/USDA inputs -> fixed north-up aerials and dry-land relief.

See docs/TERRAIN.md for source requests. No network, live data, depth inference
or private inputs. Run against reviewed downloads in a separate directory.
"""
import argparse
import base64
import hashlib
import math
from pathlib import Path

from PIL import Image

# West and north edges in EPSG:3857. Pixels are two projected metres wide.
WEST, NORTH = -11644800, 4460576
FRAME = (3840, 2048)
SOURCES = {
    "2013-0.tif": "a0fdb21808762257dc6f0a1cd85e6f0612f2e9b399268914b34440ca97e8e4b7",
    "2013-1.tif": "43bcfa3f5a6d5dd8fac292d8e1f0e6d0d09d8a116ae105b0234b5155c38d784e",
    "2013-2.tif": "561d882e35a7c66cadc1b84324a0afd5f7db1de6b2a7603befa526b973b37ca4",
    "frame.jpg": "90bd9b5d94f6225939154a852fc8107fd58c47afd7e664be16ae15fdf936ef2c",
    "2023-0.tif": "879817c295f27644a281f7e27e6c9e8439f68a2145dc2bf753b1494031fa5254",
    "2023-1.tif": "29e633133bf81ea962e80b5e79d7616517e630816cf4e3ab719be6a0520ff76c",
    "2023-2.tif": "719290416bacfcb9a79af5b42fbe5cd6af9f64078aa5fe18950de8d8abe5e833",
    "surface.tif": "dfc41fd36ba7799ed0d8d8c847f5cfff5f69bd6c1d6df30e77907c40cf2f3668",
}


def check_grid(image, west, north, step):
    for tag, values in ((33550, (step, step, 0)), (33922, (0, 0, 0, west, north, 0))):
        if any(abs(a - b) > 0.00001 for a, b in zip(image.tag_v2[tag], values, strict=True)):
            raise ValueError("Unexpected GeoTIFF transform")


def photo(source, year):
    """Join exact adjacent RGB footprints. Drop container metadata and alpha."""
    frame = Image.new("RGB", FRAME)
    if year == 2019:
        with Image.open(source / "frame.jpg") as image:
            if image.size != FRAME:
                raise ValueError("Unexpected National Map export")
            frame.paste(image)
    else:
        offset = 0
        for index, width in enumerate((1240, 1240, 1360)):
            with Image.open(source / f"{year}-{index}.tif") as image:
                check_grid(image, WEST + 2 * offset, NORTH, 2)
                if image.size != (width, FRAME[1]) or image.getchannel("A").getextrema() != (255, 255):
                    raise ValueError("Missing coverage")
                frame.paste(image.convert("RGB"), (offset, 0))
                offset += width
    return frame


def relief(source):
    """Topographic backdrop. Each elevation pixel is centred on an 8-pixel mesh vertex.

    Store integer metres NAVD 88 minus 1840. Water is hydro-flattened and
    contains no floor. Bound every sample before converting to unsigned bytes.
    """
    heights = bytearray()
    with Image.open(source / "surface.tif") as image:
        check_grid(image, WEST - 8, NORTH + 8, 16)
        if image.size != (481, 257) or image.mode != "F":
            raise ValueError("Unexpected terrain grid")
        for sample in image.get_flattened_data():
            if not math.isfinite(sample) or not 1840 <= sample < 2095:
                raise ValueError("Outside elevation encoding")
            heights.append(round(sample) - 1840)
    checksum = 2166136261
    for value in heights:
        checksum = ((checksum ^ value) * 16777619) & 0xffffffff
    print("Relief FNV-1a", hex(checksum))
    encoded = base64.b64encode(heights).decode("ascii")
    return ("// JB-206. USGS 3DEP land surface. See tools/prepare_aerials.py.\n"
            f"globalThis.TrinidadRelief = '{encoded}';\n").encode("ascii")


def build(source, destination):
    for name, expected in SOURCES.items():
        if hashlib.sha256((source / name).read_bytes()).hexdigest() != expected:
            raise ValueError(f"Changed source. Verify before importing {name}")
    destination.mkdir()
    for year in (2013, 2019, 2023):
        photo(source, year).save(destination / f"trinidad-{year}.webp", quality=83, method=5)
    (destination / "relief.js").write_bytes(relief(source))
    for path in sorted(destination.iterdir()):
        print(path.name, path.stat().st_size, hashlib.sha256(path.read_bytes()).hexdigest())


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    cli.add_argument("output", type=Path, help="new directory outside the checkout")
    args = cli.parse_args()
    build(args.source, args.output)
