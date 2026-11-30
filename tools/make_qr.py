"""Crea una tarjetita con código QR para regalar el calendario."""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import qrcode

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "compartir" / "qr-para-mony.png"
OUT.parent.mkdir(parents=True, exist_ok=True)
URL = "https://laloaleman18.github.io/adviento-mony/"

W, H = 1000, 1240
S = 2
img = Image.new("RGB", (W * S, H * S), "#fff7fa")
px = img.load()
top, bottom = (255, 217, 230), (255, 111, 145)
for y in range(H * S):
    t = y / (H * S - 1)
    row = tuple(int(a + (b - a) * t) for a, b in zip(top, bottom))
    for x in range(W * S):
        px[x, y] = row

d = ImageDraw.Draw(img)
base = img.convert("RGBA")


def font(size, bold=True):
    name = "arialbd.ttf" if bold else "arial.ttf"
    return ImageFont.truetype(f"C:/Windows/Fonts/{name}", size * S)


def text(txt, y, f, fill, anchor="mm", x=W // 2):
    d.text((x * S, y * S), txt, font=f, fill=fill, anchor=anchor)


def heart(cx, cy, scale, fill):
    pts = []
    for i in range(160):
        t = 2 * math.pi * i / 160
        hx = 16 * math.sin(t) ** 3
        hy = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append(((cx + hx * scale) * S, (cy - hy * scale) * S))
    d.polygon(pts, fill=fill)


# Sombra y tarjeta
pad = 70
card = (pad * S, 190 * S, (W - pad) * S, 1080 * S)
shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
ImageDraw.Draw(shadow).rounded_rectangle(
    (card[0], card[1] + 18 * S, card[2], card[3] + 18 * S), radius=48 * S, fill=(150, 20, 70, 70)
)
shadow = shadow.filter(ImageFilter.GaussianBlur(24 * S))
base.alpha_composite(shadow)
d = ImageDraw.Draw(base)
d.rounded_rectangle(card, radius=48 * S, fill=(255, 255, 255, 255))

text("Para Mony", 285, font(78), "#d81e5b")
heart(500, 372, 1.7, "#ff6f91")
text("Escanea y abre tu calendario", 450, font(30, False), "#936d7f")

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=12, border=2)
qr.add_data(URL)
qr.make(fit=True)
qr_img = qr.make_image(fill_color="#48243a", back_color="white").convert("RGB")
side = 540 * S
qr_img = qr_img.resize((side, side), Image.Resampling.NEAREST)
base.paste(qr_img, ((W * S - side) // 2, 505 * S))

text("24 sorpresas · del 1 al 24 de diciembre", 1155, font(28, False), "#936d7f")
text("Con todo mi amor, Lalo", 1205, font(30), "#d81e5b")

heart(150, 250, 1.2, "#ffb3c8")
heart(850, 250, 1.0, "#ffc0d4")
heart(160, 1150, 0.9, "#ffb3c8")
heart(840, 1150, 1.1, "#ffc0d4")

base.convert("RGB").resize((W, H), Image.Resampling.LANCZOS).save(OUT, optimize=True)
print(f"QR listo: {OUT}")
