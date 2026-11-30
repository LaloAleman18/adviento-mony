"""Genera los iconos PNG de la PWA. Requiere Pillow."""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "icons"
OUT.mkdir(parents=True, exist_ok=True)


def gradient(size):
    img = Image.new("RGB", (size, size))
    px = img.load()
    top = (255, 217, 230)
    bottom = (255, 111, 145)
    for y in range(size):
        t = y / (size - 1)
        row = tuple(int(a + (b - a) * t) for a, b in zip(top, bottom))
        for x in range(size):
            px[x, y] = row
    return img


def heart_points(cx, cy, scale):
    pts = []
    for i in range(240):
        t = 2 * math.pi * i / 240
        x = 16 * math.sin(t) ** 3
        y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((cx + x * scale, cy - y * scale))
    return pts


def star(draw, cx, cy, r, fill):
    pts = []
    for i in range(8):
        a = 2 * math.pi * i / 8 - math.pi / 2
        rad = r if i % 2 == 0 else r * 0.28
        pts.append((cx + math.cos(a) * rad, cy + math.sin(a) * rad))
    draw.polygon(pts, fill=fill)


def make(size):
    s = size * 4  # supersampling
    img = gradient(s).convert("RGBA")
    shadow = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(shadow)
    d.polygon(heart_points(s / 2, s / 2 + s * 0.045, s * 0.0175), fill=(150, 20, 70, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(s * 0.012))
    img.alpha_composite(shadow)

    d = ImageDraw.Draw(img)
    d.polygon(heart_points(s / 2, s / 2, s * 0.0175), fill=(255, 255, 255, 255))
    # Corazón interior rosado
    d.polygon(heart_points(s / 2, s / 2 + s * 0.02, s * 0.0065), fill=(216, 30, 91, 255))

    star(d, s * 0.20, s * 0.24, s * 0.028, (255, 210, 63, 255))
    star(d, s * 0.81, s * 0.30, s * 0.020, (255, 255, 255, 235))
    star(d, s * 0.77, s * 0.75, s * 0.026, (255, 210, 63, 255))
    star(d, s * 0.24, s * 0.78, s * 0.017, (255, 255, 255, 220))

    img = img.resize((size, size), Image.LANCZOS)
    img.convert("RGB").save(OUT / f"icon-{size}.png", optimize=True)
    print(f"icon-{size}.png listo")


make(192)
make(512)
