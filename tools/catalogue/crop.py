"""Cut each product's pack shot out of the 300 dpi page renders, with a transparent background."""
import json
from collections import defaultdict

import numpy as np
import pdfplumber
from PIL import Image, ImageFilter
from scipy import ndimage

data = json.load(open("catalogue.json"))
by_page = defaultdict(list)
for p in data["products"]:
    by_page[p["page"]].append(p)

S = 300 / 72
out = {}
with pdfplumber.open("orig.pdf") as pdf:
    for page_no, prods in by_page.items():
        page = pdf.pages[page_no - 1]
        boxes = []
        for im in page.images:
            x0, t, x1, b = im["x0"], im["top"], im["x1"], im["bottom"]
            if x1 - x0 < 25 or b - t < 25 or t < 100 or x1 - x0 > 400:
                continue
            if page_no == 7 and t > 430:
                continue
            boxes.append((x0, t, x1, b))
        ncol = 2 if page_no == 10 else 3
        colw = page.width / ncol
        tops = sorted(set(round(b[1]) for b in boxes))
        rows = []
        for t in tops:
            if not rows or t - rows[-1][-1] > 80:
                rows.append([t])
            else:
                rows[-1].append(t)
        def row_of(t):
            for i, r in enumerate(rows):
                if r[0] - 5 <= t <= r[-1] + 80:
                    return i
            return -1
        cells = defaultdict(list)
        for b in boxes:
            cx = (b[0] + b[2]) / 2
            cells[(row_of(b[1]), int(cx // colw))].append(b)
        keys = sorted(cells)
        assert len(keys) == len(prods), (page_no, len(keys), len(prods), keys)
        render = Image.open(f"hi-{page_no:02d}.png").convert("RGB")
        for key, prod in zip(keys, prods):
            bs = cells[key]
            x0 = min(b[0] for b in bs) - 4; t = min(b[1] for b in bs) - 4
            x1 = max(b[2] for b in bs) + 4; bt = max(b[3] for b in bs) - 1
            crop = render.crop((int(x0 * S), int(t * S), int(x1 * S), int(bt * S)))
            a = np.asarray(crop).astype(int)
            white = (a.min(2) > 238)
            # background = near-white pixels connected to the border
            lab, _ = ndimage.label(white)
            border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
            bg = np.isin(lab, list(border))
            fg = ~bg
            lab2, n2 = ndimage.label(fg)
            if n2 > 1:
                sizes = ndimage.sum(fg, lab2, range(1, n2 + 1))
                keep = [i + 1 for i, sz in enumerate(sizes) if sz >= 0.02 * sizes.max()]
                fg = np.isin(lab2, keep)
            alpha = np.where(fg, 255, 0).astype(np.uint8)
            am = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
            rgba = crop.convert("RGBA"); rgba.putalpha(am)
            bbox = rgba.getbbox()
            rgba = rgba.crop(bbox)
            h = 900
            if rgba.height > h:
                rgba = rgba.resize((round(rgba.width * h / rgba.height), h), Image.LANCZOS)
            rgba.save(f"packs/{prod['id']}.webp", "WEBP", quality=86, method=6)
            rgba.save(f"packs_png/{prod['id']}.png")
            out[prod["id"]] = [rgba.width, rgba.height]
json.dump(out, open("packs/sizes.json", "w"))
print(len(out), "packs")
