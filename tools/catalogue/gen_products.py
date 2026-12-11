"""Write src/data/products.ts for the website from catalogue.json, reusing the earlier site's copy where the product is the same."""
import json

cat = json.load(open("catalogue.json"))
old = json.load(open("old.json"))

# catalogue product (without brand prefix) -> (old copy id, photo stem)
SAME = {
    "black-olives-sliced": ("black-olive-slices", "editorial_black_olives_pizza_1796625022905"),
    "green-olives-sliced": ("green-olive-slices", "green_olive_slices_1796623361638"),
    "jalapenos-sliced": ("jalapeno-slices", "jalapeno_slices_splash_1796623361297"),
    "red-paprika-sliced": ("red-paprika-slices", "red_paprika_slices_1796623362552"),
    "pineapple-sliced": ("pineapple-slice", "pineapple_slice_rings_1796623381907"),
    "pineapple-tidbits": ("pineapple-tidbits", "pineapple_tidbits_cup_1796623383006"),
    "fruit-cocktail-nata": ("fruit-cocktail", "fruit_cocktail_bowl_1796623384202"),
    "fruit-cocktail-regular": ("fruit-cocktail", "fruit_pineapple_rings_cocktail_1796622801092"),
    "fruit-cocktail-special": ("fruit-cocktail", "fruit_cocktail_bowl_1796623384202"),
    "red-cherry": ("red-cherry", "editorial_red_cherry_slate_1796625452669"),
    "red-cherry-stem": ("stemmed-red-cherry", "stemmed_red_cherry_1796623383590"),
    "alphonso-mango-pulp": ("mango-pulp", "editorial_mango_pulp_pour_1796625022929"),
    "tandoor-mushroom": ("tandoor-mushroom", "editorial_tandoor_mushroom_1796625021465"),
    "button-mushroom-large": ("button-mushroom-whole-gold", "button_mushroom_whole_1796623341192"),
    "button-mushroom-regular": ("button-mushroom-whole-gold", "garlic_butter_mushrooms_1796623719733"),
    "sliced-mushroom": ("slices-mushroom", "slices_mushroom_pan_1796623341645"),
    "baby-corn": ("baby-corn", "baby_corn_spears_1796623342032"),
    "whole-kernel-corn": ("american-corn-kernels", "american_corn_kernels_1796623342215"),
    "cream-style-corn": ("sweet-corn-cream-style", "sweet_corn_cream_1796623343751"),
    "green-peas": ("green-peas", "editorial_green_peas_dew_1796625461562"),
    "whole-peeled-tomato": ("peeled-tomato", "peeled_tomato_bowl_1796638115927"),
    "tomato-puree": ("tomato-puree", "tomato_puree_bowl_1796638116700"),
    "veg-soya-chaap": ("soya-chaap", "soya_chaap_brine_1796623322258"),
    "sarson-da-saag": ("sarson-da-saag", "editorial_sarson_saag_1796625020252"),
}

NEW = {
    "pitted-olives": dict(
        photo="olives_green_black_rings_1796622801177",
        description="Whole black and green olives with the stones removed, packed in brine. Serve on a platter or slice them yourself.",
        bestFor="Antipasti, salads, pasta and cocktail platters",
        uses=["Serve whole on mezze and cheese platters", "Halve into Greek salads and pasta", "Chop into tapenade, dips and focaccia"],
        taste="Firm whole olives with a clean, briny bite and no stones to pick out.",
    ),
    "gherkins": dict(
        photo="pickled_gherkins_bowl_1796638621311",
        description="Small cucumbers pickled in brine, crisp and sharp. Ready for burgers, sandwiches and salads.",
        bestFor="Burgers, sandwiches, salads and platters",
        uses=["Slice into burgers, wraps and club sandwiches", "Chop into tartare sauce and potato salad", "Serve whole on snack and cheese platters"],
        taste="Crunchy, tangy pickled gherkins with a clean vinegar note.",
    ),
    "totapuri-mango-pulp": dict(
        photo="alphonso_mango_pulp_1796623363500",
        old="mango-pulp",
        description="Smooth Totapuri mango pulp in a 3.1 kg catering tin, for shakes, lassi, ice cream and desserts made in volume.",
        bestFor="Shakes, lassi, ice cream and bakery in volume",
        taste="Bright, tangy-sweet Totapuri mango with a smooth, pourable body.",
    ),
    "baked-beans": dict(
        photo="baked_beans_tomato_1796638625537",
        description="Haricot beans cooked in a mild tomato sauce. Heat and serve.",
        bestFor="Breakfasts, toast, jacket potatoes and wraps",
        uses=["Heat and serve on buttered toast", "Spoon over jacket potatoes with cheese", "Add to breakfast platters and wraps"],
        taste="Soft beans in a sweet, mild tomato sauce.",
    ),
    "panko": dict(
        photo="panko_bread_crumbs_1796638656516",
        description="Japanese-style bread crumbs: large, light flakes that fry crisp and stay crunchy.",
        bestFor="Crumb coating for frying and baking",
        uses=["Coat cutlets, tikkis and nuggets before frying", "Top baked pasta and gratins for a crisp crust", "Use as a crunchy coating for paneer and vegetables"],
        taste="Light, airy flakes that fry golden and crisp.",
    ),
    "msg": dict(
        photo="msg_culinary_seasoning_1796638625366",
        description="Monosodium glutamate, a seasoning used to deepen savoury flavour in Indo-Chinese and other cooking.",
        bestFor="Indo-Chinese cooking, soups and sauces",
        uses=["Add a pinch to Indo-Chinese gravies and fried rice", "Season soups and stocks", "Use in marinades and spice blends"],
        taste="Adds a rounded, savoury depth to dishes.",
    ),
    "corn-meal": dict(
        photo="corn_meal_dusting_1796638622714",
        description="Ground yellow maize for dusting pizza bases and baking trays, in a 5 kg pack.",
        bestFor="Pizza base dusting and baking",
        uses=["Dust pizza peels and trays so bases slide easily", "Add crunch under breads and focaccia", "Use in cornbread and coatings"],
        taste="Fine, dry yellow corn meal with a light crunch.",
    ),
    "lime-juice": dict(
        photo="fresh_lime_juice_1796638623509",
        description="Lime juice in a 250 ml bottle, for drinks, dressings and cooking.",
        bestFor="Drinks, dressings, chaat and marinades",
        uses=["Mix into nimbu pani, mocktails and iced tea", "Finish chaats, salads and dressings", "Add to marinades and curries"],
        taste="Sharp, fresh lime sourness.",
    ),
}
NEW["pitted-olives"]["storage"] = NEW["gherkins"]["storage"] = "After opening, keep the contents covered in their brine in a clean glass container in the fridge."
for k in ("baked-beans",):
    NEW[k]["storage"] = "After opening, move what is left to a clean covered container, refrigerate and use within 2 to 3 days."
for k in ("panko", "msg", "corn-meal"):
    NEW[k]["storage"] = "Store in a cool, dry place. Close the pack tightly after opening."
NEW["lime-juice"]["storage"] = "Refrigerate after opening and close the cap tightly."
NEW["totapuri-mango-pulp"]["storage"] = None

out = []
for p in cat["products"]:
    base = p["id"].split("-", 1)[1]
    if base in SAME:
        oid, photo = SAME[base]
        o = old[oid]
        desc, best, uses, taste, store, prep = o["description"], o["bestFor"], o["kitchenUses"], o["tasteAndTexture"], o["storageTip"], o["prepTime"]
        if base == "alphonso-mango-pulp":
            pass
        if base == "fruit-cocktail-nata":
            desc = "Diced tropical fruits with nata de coco (coconut gel cubes) in syrup. Chill and mix with cream or custard for quick desserts."
    else:
        n = NEW[base]
        photo = n["photo"]
        o = old.get(n.get("old", ""), {})
        desc, best, taste = n["description"], n["bestFor"], n["taste"]
        uses = n.get("uses") or o.get("kitchenUses", [])
        if base == "totapuri-mango-pulp":
            uses = ["Blend with chilled milk or yogurt for mango shakes and lassi", "Fold into ice cream, kulfi and mousse bases", "Use in mango cakes, puddings and bakery fillings"]
        store = n.get("storage") or o.get("storageTip") or ""
        prep = "Ready to use"
    out.append(dict(
        id=p["id"], brand=p["brand"], range=p["range"], name=p["name"], grade=p["grade"], packs=p["packs"],
        pack=f"/catalogue/packs/{p['id']}.webp", photo=photo,
        description=desc, bestFor=best, uses=uses, taste=taste, storage=store, prep=prep,
    ))

ts = """// Generated from the Feb 2026 product catalogue (tools/catalogue). Edit catalogue.json and re-run, or edit here.
export type BrandKey = 'divine' | 'dolce';
export type RangeKey = 'olives-pickles' | 'fruits' | 'mushrooms' | 'vegetables' | 'tomato-meals' | 'essentials';
export interface Pack { size: string; units: number; drained: string | null }
export interface Product {
  id: string; brand: BrandKey; range: RangeKey; name: string; grade: string | null; packs: Pack[];
  pack: string; photo: string; description: string; bestFor: string; uses: string[]; taste: string; storage: string; prep: string;
}

export const RANGE_NAMES: Record<RangeKey, string> = %s;

export const PRODUCTS: Product[] = %s;

export const CATALOGUE_PDF = '/downloads/Divine-Agro-Foods-Catalogue-2026.pdf';
""" % (json.dumps(cat["ranges"], ensure_ascii=False, indent=1), json.dumps(out, ensure_ascii=False, indent=1))
open("/home/claude/divine/src/data/products.ts", "w").write(ts)
print(len(out))
