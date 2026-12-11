"""Product data transcribed from 'New Catalouge Feb 2026' (12 pages), in page and grid order.

Each pack is (net size, units per carton, drained weight or None).
Corrections from the source are listed in NOTES.
"""
import json

P = lambda size, units, drained=None: {"size": size, "units": units, "drained": drained}

OLIVE = [P("3.1 kg", 6, "1.55 kg")]
FRUIT_DOLCE = [P("3.1 kg", 6, "1.55 kg"), P("850 g", 24, "425 g")]
FRUIT_DIVINE = [P("3.1 kg", 6, "1.55 kg"), P("850 g", 12, "425 g")]

# (page, id, brand, range, name, grade, packs)
ROWS = [
    # page 4: DOLCE olives, peppers and pickles
    (4, "dolce-black-olives-sliced", "dolce", "olives-pickles", "Black Olives, Sliced", None, OLIVE + [P("440 g", 12, "235 g")]),
    (4, "dolce-green-olives-sliced", "dolce", "olives-pickles", "Green Olives, Sliced", None, OLIVE + [P("440 g", 12, "235 g")]),
    (4, "dolce-pitted-olives", "dolce", "olives-pickles", "Black & Green Pitted Olives", None, OLIVE + [P("440 g", 12, "235 g")]),
    (4, "dolce-jalapenos-sliced", "dolce", "olives-pickles", "Jalapeños, Sliced", None, OLIVE + [P("670 g", 12, "360 g")]),
    (4, "dolce-red-paprika-sliced", "dolce", "olives-pickles", "Red Paprika, Sliced", None, OLIVE + [P("670 g", 12, "360 g")]),
    (4, "dolce-gherkins", "dolce", "olives-pickles", "Gherkins", None, OLIVE + [P("670 g", 12, "360 g")]),
    # page 5: DOLCE fruits and pulp
    (5, "dolce-pineapple-sliced", "dolce", "fruits", "Pineapple, Sliced", "Premium quality", [P("850 g", 24, "425 g")]),
    (5, "dolce-pineapple-tidbits", "dolce", "fruits", "Pineapple Tidbits", "Premium quality", FRUIT_DOLCE),
    (5, "dolce-fruit-cocktail-nata", "dolce", "fruits", "Fruit Cocktail with Nata de Coco", "Premium quality, regular cut", FRUIT_DOLCE),
    (5, "dolce-fruit-cocktail-regular", "dolce", "fruits", "Fruit Cocktail", "Premium quality, regular cut", FRUIT_DOLCE),
    (5, "dolce-fruit-cocktail-special", "dolce", "fruits", "Fruit Cocktail", "Premium quality, special cut", FRUIT_DOLCE),
    (5, "dolce-red-cherry", "dolce", "fruits", "Red Cherry, without Stem", "Premium quality", [P("850 g", 24, "425 g")]),
    (5, "dolce-red-cherry-stem", "dolce", "fruits", "Red Cherry, with Stem", "Premium quality", [P("850 g", 24, "425 g")]),
    (5, "dolce-alphonso-mango-pulp", "dolce", "fruits", "Alphonso Mango Pulp", "Premium quality", [P("850 g", 24)]),
    (5, "dolce-totapuri-mango-pulp", "dolce", "fruits", "Totapuri Mango Pulp", "Premium quality", [P("3.1 kg", 6)]),
    # page 6: DOLCE mushrooms, vegetables, tomato, beans
    (6, "dolce-tandoor-mushroom", "dolce", "mushrooms", "Tandoor Mushroom, Extra Large", "Premium quality", [P("800 g", 24, "400 g")]),
    (6, "dolce-button-mushroom-large", "dolce", "mushrooms", "Button Mushroom, Large", "Premium quality", [P("800 g", 24, "400 g")]),
    (6, "dolce-sliced-mushroom", "dolce", "mushrooms", "Sliced Mushroom", "Premium quality", [P("800 g", 24, "400 g"), P("3 kg", 6, "1.55 kg")]),
    (6, "dolce-baby-corn", "dolce", "vegetables", "Baby Corn", "Premium quality", [P("440 g", 48, "220 g"), P("850 g", 24, "410 g")]),
    (6, "dolce-whole-peeled-tomato", "dolce", "tomato-meals", "Whole Peeled Tomato", "Premium quality", [P("2.65 kg", 6)]),
    (6, "dolce-tomato-puree", "dolce", "tomato-meals", "Tomato Puree", "Premium quality", [P("825 g", 24), P("3 kg", 6)]),
    (6, "dolce-whole-kernel-corn", "dolce", "vegetables", "Whole Kernel Corn", "Premium quality", [P("440 g", 48, "220 g")]),
    (6, "dolce-cream-style-corn", "dolce", "vegetables", "Cream Style Sweet Corn", "Premium quality", [P("440 g", 48)]),
    (6, "dolce-baked-beans", "dolce", "tomato-meals", "Baked Beans in Tomato Sauce", "Premium quality", [P("450 g", 48)]),
    # page 7: DOLCE ready to eat
    (7, "dolce-veg-soya-chaap", "dolce", "tomato-meals", "Veg Soya Chaap", "Premium quality", [P("850 g", 24, "425 g")]),
    (7, "dolce-green-peas", "dolce", "vegetables", "Green Peas in Brine", "Premium quality", [P("800 g", 24, "400 g")]),
    (7, "dolce-sarson-da-saag", "dolce", "tomato-meals", "Sarson da Saag", "Premium quality", [P("800 g", 12)]),
    # page 8: DIVINE (new pack)
    (8, "divine-tandoor-mushroom", "divine", "mushrooms", "Tandoor Mushroom, Extra Large", None, [P("800 g", 12, "400 g")]),
    (8, "divine-button-mushroom-large", "divine", "mushrooms", "Button Mushroom, Large", None, [P("800 g", 12, "400 g")]),
    (8, "divine-button-mushroom-regular", "divine", "mushrooms", "Button Mushroom, Regular", None, [P("800 g", 12, "400 g")]),
    (8, "divine-sliced-mushroom", "divine", "mushrooms", "Sliced Mushroom", None, [P("800 g", 12, "400 g")]),
    (8, "divine-baby-corn", "divine", "vegetables", "Baby Corn", None, [P("850 g", 12, "410 g")]),
    (8, "divine-tomato-puree", "divine", "tomato-meals", "Tomato Puree", None, [P("825 g", 12)]),
    # page 9: DIVINE fruits
    (9, "divine-pineapple-sliced", "divine", "fruits", "Pineapple, Sliced", None, [P("850 g", 12, "425 g")]),
    (9, "divine-fruit-cocktail-nata", "divine", "fruits", "Fruit Cocktail with Nata de Coco", "Regular cut", FRUIT_DIVINE),
    (9, "divine-fruit-cocktail-regular", "divine", "fruits", "Fruit Cocktail", "Regular cut", FRUIT_DIVINE),
    (9, "divine-fruit-cocktail-special", "divine", "fruits", "Fruit Cocktail", "Special cut", FRUIT_DIVINE),
    (9, "divine-red-cherry", "divine", "fruits", "Red Cherry, without Stem", "Premium quality", [P("850 g", 12, "425 g")]),
    (9, "divine-red-cherry-stem", "divine", "fruits", "Red Cherry, with Stem", "Premium quality", [P("850 g", 12, "425 g")]),
    # page 10: DIVINE kitchen essentials
    (10, "divine-panko", "divine", "essentials", "Panko Bread Crumbs", None, [P("1 kg", 12)]),
    (10, "divine-msg", "divine", "essentials", "Monosodium Glutamate", None, [P("500 g", 50)]),
    (10, "divine-corn-meal", "divine", "essentials", "Corn Meal", None, [P("5 kg", 5)]),
    (10, "divine-lime-juice", "divine", "essentials", "Lime Juice", None, [P("250 ml", 48)]),
]

NOTES = [
    "Sliced Mushroom 3 kg: source says 'Drained Wt. 1.55 g'; shown as 1.55 kg.",
    "Tomato Puree bulk: source says '3 kg X 3kg 6 Units'; shown as 3 kg x 6.",
    "Spelling fixed: 'Toamto' to Tomato, 'Peprika' to Paprika, 'certi ied' to certified.",
]

RANGES = {
    "olives-pickles": "Olives, jalapeños and pickles",
    "fruits": "Fruits and mango pulp",
    "mushrooms": "Mushrooms",
    "vegetables": "Corn, peas and vegetables",
    "tomato-meals": "Tomatoes, beans and ready meals",
    "essentials": "Kitchen essentials",
}

if __name__ == "__main__":
    items = [dict(page=p, id=i, brand=b, range=r, name=n, grade=g, packs=k) for p, i, b, r, n, g, k in ROWS]
    json.dump({"products": items, "ranges": RANGES, "notes": NOTES}, open("catalogue.json", "w"), indent=1, ensure_ascii=False)
    print(len(items), "products")
