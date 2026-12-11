"""Build optimised web assets for the Divine Agro Foods site.

Usage: python3 -I build_assets.py <images_dir> <tins_dir> <out_public_dir>
- photos  -> <out>/img/<stem>-600.webp and -1200.webp
- tins    -> <out>/tins/label/<key>.webp (2048x1024 cylinder label texture)
             <out>/tins/pack/<key>.webp   (cut-out pack shot, transparent, 640px tall)
- logo    -> <out>/brand/logo.webp, logo.png, favicon-*.png
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

IMG_DIR, TIN_DIR, OUT = (Path(p) for p in sys.argv[1:4])
FONT_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

TINS = {
    "tomato-puree": ("Tomato-Puree-1-800x800.jpg", "Tomato Puree"),
    "mango-pulp": ("Mango-Pulp-800x800.jpg", "Totapuri Mango Pulp"),
    "black-olives": ("Black-Olive-Slices-1-800x800.jpg", "Sliced Black Olives"),
    "button-mushroom": ("Button-Mushroom-1.jpg", "Button Mushroom"),
    "soya-tikka-achari": ("Soya-Tikka-achari.jpg", "Soya Tikka Achari"),
    "dahi-bhalla": ("Dahi-Bhalla.jpg", "Dahi Bhalla"),
    "red-cherry": ("Red-Cherry-1-800x800.jpg", "Red Cherry"),
    "tandoor-mushroom": ("Tandoor-Mushroom-1.jpg", "Tandoor Mushroom"),
    "red-paprika": ("Red-Paprika-Slices-1-800x800.jpg", "Sliced Red Paprika"),
}


def photos():
    out = OUT / "img"
    out.mkdir(parents=True, exist_ok=True)
    meta = {}
    for f in sorted(IMG_DIR.glob("*.jpg")):
        im = Image.open(f).convert("RGB")
        meta[f.stem] = [im.width, im.height]
        for w in (600, 1200):
            r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            r.save(out / f"{f.stem}-{w}.webp", "WEBP", quality=74, method=6)
    (OUT / "img" / "meta.json").write_text(json.dumps(meta))


def tin_box(arr):
    bg = arr[5, 5].astype(int)
    d = np.abs(arr.astype(int) - bg).sum(2) > 40
    ys = np.where(d.any(1))[0]
    xs = np.where(d.any(0))[0]
    return xs[0], ys[0], xs[-1], ys[-1]


def label_texture(key, fname, title):
    src = Image.open(TIN_DIR / fname).convert("RGB")
    arr = np.asarray(src)
    x0, y0, x1, y1 = tin_box(arr)
    w, h = x1 - x0, y1 - y0
    # cut-out pack shot (for cards): key out the flat background
    rgba = src.crop((x0 - 4, y0 - 4, x1 + 4, y1 + 4)).convert("RGBA")
    a = np.asarray(rgba).copy()
    bgc = arr[5, 5].astype(int)
    dist = np.abs(a[..., :3].astype(int) - bgc).sum(2)
    a[..., 3] = np.clip((dist - 18) * 8, 0, 255).astype(np.uint8)
    pack = Image.fromarray(a)
    pack = pack.resize((round(pack.width * 640 / pack.height), 640), Image.LANCZOS)
    (OUT / "tins" / "pack").mkdir(parents=True, exist_ok=True)
    pack.save(OUT / "tins" / "pack" / f"{key}.webp", "WEBP", quality=82, method=6)

    # front panel = label between the gold rims, trimmed of edge shading
    panel = src.crop((x0 + round(w * 0.025), y0 + round(h * 0.072), x1 - round(w * 0.025), y1 - round(h * 0.068)))
    TW, TH = 2048, 1024
    arc_deg = 150
    pw = round(TW * arc_deg / 360)
    panel = panel.resize((pw, TH), Image.LANCZOS)
    p = np.asarray(panel).astype(float)
    # per-row colour continued round the back, from both edges
    edge = np.concatenate([p[:, 4:18], p[:, -18:-4]], axis=1).mean(1)
    edge = np.asarray(Image.fromarray(edge.astype(np.uint8)[:, None, :].repeat(8, 1)).filter(ImageFilter.GaussianBlur(14)))[:, 0, :].astype(float)
    back = np.repeat(edge[:, None, :], TW, axis=1)
    # subtle darker band behind the back text
    tex = back.copy()
    start = TW // 2 - pw // 2
    fade = 48
    for i in range(pw):
        t = 1.0
        if i < fade:
            t = i / fade
        elif i > pw - fade:
            t = (pw - i) / fade
        t = t * t * (3 - 2 * t)
        tex[:, start + i] = p[:, i] * t + back[:, start + i] * (1 - t)
    img = Image.fromarray(np.clip(tex, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    # back panel information, centred on u=0 (the back of the tin)
    cx = 0  # wraps: draw twice so it spans the seam
    lum = edge[TH // 2].mean()
    ink = (255, 255, 255) if lum < 150 else (20, 36, 24)
    f1 = ImageFont.truetype(FONT_B, 40)
    f2 = ImageFont.truetype(FONT_B, 58)
    f3 = ImageFont.truetype(FONT_R, 28)
    lines = [
        (f1, "DIVINE AGRO FOODS"),
        (f2, title),
        (f3, "Packed at Ambala Cantt, Haryana"),
        (f3, "Made in India  ·  Pure vegetarian"),
    ]
    y = TH * 0.36
    panel_box_h = sum(f.size * 1.5 for f, _ in lines) + 60
    for ox in (cx, TW):
        bx0, bx1 = ox - 300, ox + 300
        overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
        od = ImageDraw.Draw(overlay)
        od.rounded_rectangle((bx0, y - 40, bx1, y + panel_box_h - 20), 28, fill=(255, 255, 255, 46) if ink[0] > 100 else (255, 255, 255, 120))
        img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
        d = ImageDraw.Draw(img)
        yy = y
        for f, s in lines:
            tw = d.textlength(s, font=f)
            d.text((ox - tw / 2, yy), s, font=f, fill=ink)
            yy += f.size * 1.5
        # Indian vegetarian mark
        vx, vy, vs = ox - 22, yy + 6, 44
        d.rectangle((vx, vy, vx + vs, vy + vs), outline=(18, 128, 56), width=5, fill=(255, 255, 255))
        d.ellipse((vx + 11, vy + 11, vx + vs - 11, vy + vs - 11), fill=(18, 128, 56))
    (OUT / "tins" / "label").mkdir(parents=True, exist_ok=True)
    img.save(OUT / "tins" / "label" / f"{key}.webp", "WEBP", quality=86, method=6)
    return {"aspect": round(w / h, 3)}


def logo():
    out = OUT / "brand"
    out.mkdir(parents=True, exist_ok=True)
    lg = Image.open(TIN_DIR / "logo.png").convert("RGBA")
    lg.save(out / "logo.png", optimize=True)
    lg.save(out / "logo.webp", "WEBP", quality=90, lossless=False)
    # favicon from the leaf crown on green
    for s in (32, 180, 512):
        fav = Image.new("RGBA", (s, s), (15, 89, 47, 255))
        crown = lg.crop((90, 0, 410, 300))
        crown.thumbnail((int(s * 0.86), int(s * 0.86)), Image.LANCZOS)
        fav.alpha_composite(crown, ((s - crown.width) // 2, (s - crown.height) // 2 + s // 20))
        fav.save(out / f"favicon-{s}.png", optimize=True)


if __name__ == "__main__":
    photos()
    meta = {k: label_texture(k, f, t) for k, (f, t) in TINS.items()}
    (OUT / "tins" / "meta.json").write_text(json.dumps(meta, indent=1))
    logo()
    print("ok", meta)
