"""Lay out the redesigned catalogue as paged HTML (A4), ready to print to PDF with Chrome."""
import json
import math
from html import escape
from pathlib import Path

ROOT = Path(__file__).parent
FONTS = Path("/home/claude/divine/node_modules/@fontsource-variable")
SITE = Path("/home/claude/divine/public")
data = json.load(open(ROOT / "catalogue.json"))
PRODUCTS = data["products"]
RANGES = dict(data["ranges"], **{"veg-tomato": "Vegetables and tomato"})
GROUP = {"veg-tomato": ("vegetables", "tomato-meals")}

RANGE_LINE = {
    "olives-pickles": "Sliced and pitted olives, jalapeños, paprika and gherkins in brine, for pizzas, pastas, nachos and salads.",
    "fruits": "Pineapple, fruit cocktail, cherries and mango pulp in syrup, for shakes, desserts and bakery.",
    "mushrooms": "Whole, extra-large and sliced mushrooms in brine, ready for gravies, pizzas and tikkas.",
    "vegetables": "Baby corn, sweet corn and green peas, cleaned and cooked, with nothing to peel or boil.",
    "tomato-meals": "Tomato bases, baked beans and ready-to-heat North Indian favourites.",
    "veg-tomato": "Baby corn and tomato puree in the new DIVINE pack.",
    "essentials": "Coatings, seasoning, corn meal and lime juice for professional and home kitchens.",
}
BRANDS = {
    "dolce": {
        "name": "DOLCE",
        "logo": "brand/dolce.png",
        "line": "Canned fruits, vegetables, olives, pickles and ready meals, in home packs and 3.1 kg catering tins.",
        "order": ["olives-pickles", "fruits", "mushrooms", "vegetables", "tomato-meals"],
    },
    "divine": {
        "name": "DIVINE",
        "logo": "logo.png",
        "line": "Our Premium Choice range in the new DIVINE pack, plus kitchen essentials.",
        "order": ["mushrooms", "fruits", "veg-tomato", "essentials"],
    },
}

# ------------------------------------------------------------------ layout
# Product pages are paginated in the browser (paginate.js) from measured block heights,
# so every page fills the same way and nothing runs into the footer.


def card(p):
    rows = "".join(
        f"<tr><td>{escape(k['size'])}</td><td>{k['units']}</td><td>{escape(k['drained'] or '–')}</td></tr>"
        for k in p["packs"]
    )
    grade = escape(p["grade"]) if p["grade"] else "&nbsp;"
    return f"""
    <article class="card">
      <div class="tile"><img src="packs_tile/{p['id']}.jpg" alt=""></div>
      <h4>{escape(p['name'])}</h4>
      <p class="grade">{grade}</p>
      <table><thead><tr><th>Pack</th><th>Per carton</th><th>Drained</th></tr></thead><tbody>{rows}</tbody></table>
    </article>"""


def brand_flow(key):
    b = BRANDS[key]
    out = [f"""<header class="banner" data-block="banner">
        <img src="{b['logo']}" alt="{b['name']}">
        <div><h2>{b['name']}</h2><p>{escape(b['line'])}</p></div>
      </header>"""]
    for r in b["order"]:
        items = [p for p in PRODUCTS if p["brand"] == key and p["range"] in GROUP.get(r, (r,))]
        rid = f"{key}-{r}"
        out.append(f'<div class="range-head" data-block="head" data-range="{rid}" data-title="{escape(RANGES[r])}"><h3>{escape(RANGES[r])}</h3><p>{escape(RANGE_LINE[r])}</p></div>')
        for i in range(0, len(items), 3):
            out.append(f'<div class="grid" data-block="row" data-range="{rid}">' + "".join(card(p) for p in items[i:i + 3]) + "</div>")
    return f'<div class="flow" data-label="{b["name"]}">' + "".join(out) + "</div>"


def page(inner, cls="", folio=True, label=""):
    foot = ""
    if folio:
        foot = f'<footer class="folio"><span>{escape(label)}</span><span class="n"></span></footer>'
    return f'<section class="page {cls}">{inner}{foot}</section>'


# ------------------------------------------------------------------ pages
cover_tins = ["divine-pineapple-sliced", "divine-tomato-puree", "divine-button-mushroom-large", "divine-red-cherry-stem", "divine-fruit-cocktail-regular"]
cover = f"""
  <div class="cover-glow"></div>
  <img class="cover-logo" src="logo.png" alt="Divine">
  <div class="cover-text">
    <p class="kicker">Product catalogue 2026</p>
    <h1>Your trusted food partner.</h1>
    <p class="lead">Canned fruits, vegetables, olives, pickles, ready meals and kitchen essentials under the DIVINE and DOLCE brands.</p>
  </div>
  <div class="cover-tins">
    {''.join(f'<img src="packs_png/{t}.webp" alt="" style="--i:{i}">' for i, t in enumerate(cover_tins))}
  </div>
  <div class="cover-foot"><span>Divine Agro Foods, Ambala, Haryana</span><span>www.divineagrofoods.com</span></div>
"""

about = f"""
  <div class="about">
    <h2>About us</h2>
    <p class="big">DOLCE canned food is presented by Divine Agro Foods. We are committed to serving the best quality food, made from fresh fruits and vegetables procured directly from farmers.</p>
    <p>Our products are processed under strict hygiene conditions by some of India’s renowned and certified manufacturers.</p>
  </div>
  <div class="brands">
    <h3>Our brands</h3>
    <div class="brand-row">
      <div class="brand"><div class="logo-box"><img src="logo.png" alt="DIVINE"></div><p>Premium Choice canned fruits and vegetables in the new DIVINE pack, plus kitchen essentials.</p></div>
      <div class="brand"><div class="logo-box"><img src="brand/dolce.png" alt="DOLCE"></div><p>Olives, pickles, fruits, mushrooms, corn, tomatoes and ready meals for homes and catering.</p></div>
      <div class="brand"><div class="logo-box"><img src="brand/foodkart.png" alt="Foodkart"></div><p>Value staples for foodservice and catering kitchens.</p></div>
    </div>
  </div>
  <div class="howto">
    <h3>How to read the product pages</h3>
    <table class="key">
      <tr><th>Pack</th><td>Net weight of one tin, jar, bottle or bag</td></tr>
      <tr><th>Per carton</th><td>Number of packs in one shipping carton</td></tr>
      <tr><th>Drained</th><td>Weight of the food once the brine or syrup is drained off, where stated</td></tr>
    </table>
  </div>
"""


def contents():
    rows = []
    for key in ("dolce", "divine"):
        rows.append(f'<li class="c-brand"><span>{BRANDS[key]["name"]}</span></li>')
        for r in BRANDS[key]["order"]:
            rows.append(f'<li><span>{escape(RANGES[r])}</span><i></i><b data-goto="{key}-{r}"></b></li>')
    return f"""
    <h2 class="page-title">Contents</h2>
    <ol class="contents">{''.join(rows)}
      <li class="c-brand"><span>Reference</span></li>
      <li><span>Packing list, all products</span><i></i><b data-goto="ref"></b></li>
      <li><span>Contact</span><i></i><b data-goto="back"></b></li>
    </ol>
    <div class="count"><b>{len(PRODUCTS)}</b><span>products across six ranges and two brands</span></div>"""


def ref_flow():
    out = ['<div class="ref-intro" data-block="banner" data-range="ref"><h2 class="page-title">Packing list</h2><p class="sub">Every pack size in this catalogue, by brand.</p></div>']
    for key in ("dolce", "divine"):
        for r in BRANDS[key]["order"]:
            for p in [x for x in PRODUCTS if x["brand"] == key and x["range"] in GROUP.get(r, (r,))]:
                packs = "".join(
                    f"<span>{escape(k['size'])}</span><span>{k['units']}</span><span>{escape(k['drained'] or '–')}</span>" for k in p["packs"]
                )
                grade = f'<em>{escape(p["grade"])}</em>' if p["grade"] else ""
                out.append(f'<div class="ref-row" data-block="row"><b>{BRANDS[key]["name"]}</b><div class="pn">{escape(p["name"])}{grade}</div><div class="pk">{packs}</div></div>')
    return '<div class="flow" data-label="Packing list" data-repeat="ref-head">' + "".join(out) + "</div>"


back = """
  <div class="back-glow"></div>
  <img class="back-logo" src="logo.png" alt="Divine">
  <p class="tagline">The power of purity in every spoon.</p>
  <h2>Divine Agro Foods</h2>
  <div class="back-grid">
    <div><h4>Address</h4><p>Ratan Nagar Complex, Dukheri Road<br>Village Mohra, District Ambala<br>Haryana 133004</p></div>
    <div><h4>Customer feedback and complaints</h4><p class="phone">+91 98961 08953</p></div>
    <div><h4>Email</h4><p>info@divineagrofoods.com</p></div>
    <div><h4>Website</h4><p>www.divineagrofoods.com</p></div>
    <div><h4>Follow us</h4><p>Instagram and Facebook: divine agro foods</p></div>
  </div>
  <div class="back-brands"><img src="logo.png" alt="DIVINE"><img src="brand/dolce.png" alt="DOLCE"><img src="brand/foodkart.png" alt="Foodkart"></div>
"""

body = (
    page(cover, "cover", folio=False)
    + page(about, "plain", label="About us")
    + page(contents(), "plain", label="Contents")
    + brand_flow("dolce")
    + brand_flow("divine")
    + ref_flow()
    + page(back, "back", folio=False).replace('class="page back"', 'class="page back" data-anchor="back"')
)
css = (ROOT / "catalogue.css").read_text().replace("{FONTS}", FONTS.as_uri())
js = (ROOT / "paginate.js").read_text()
html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Divine Agro Foods product catalogue 2026</title>
<style>{css}</style></head><body>{body}<script>{js}</script></body></html>"""
(ROOT / "catalogue.html").write_text(html)
print("ok")
