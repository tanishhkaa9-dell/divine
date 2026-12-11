// Generated from the Feb 2026 product catalogue (tools/catalogue). Edit catalogue.json and re-run, or edit here.
export type BrandKey = 'divine' | 'dolce';
export type RangeKey = 'olives-pickles' | 'fruits' | 'mushrooms' | 'vegetables' | 'tomato-meals' | 'essentials';
export interface Pack { size: string; units: number; drained: string | null }
export interface Product {
  id: string; brand: BrandKey; range: RangeKey; name: string; grade: string | null; packs: Pack[];
  pack: string; photo: string; description: string; bestFor: string; uses: string[]; taste: string; storage: string; prep: string;
}

export const RANGE_NAMES: Record<RangeKey, string> = {
 "olives-pickles": "Olives, jalapeños and pickles",
 "fruits": "Fruits and mango pulp",
 "mushrooms": "Mushrooms",
 "vegetables": "Corn, peas and vegetables",
 "tomato-meals": "Tomatoes, beans and ready meals",
 "essentials": "Kitchen essentials"
};

export const PRODUCTS: Product[] = [
 {
  "id": "dolce-black-olives-sliced",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Black Olives, Sliced",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "440 g",
    "units": 12,
    "drained": "235 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-black-olives-sliced.webp",
  "photo": "editorial_black_olives_pizza_1796625022905",
  "description": "Glossy, Spanish-style uniform black olive rings preserved in balanced brine—the essential topping for pizzas, pastas, sub sandwiches, and Greek salads.",
  "bestFor": "Pizzas, Pastas, Sub Sandwiches & Greek Salads",
  "uses": [
   "Dab on a kitchen towel for 5 seconds and scatter over pizzas for crisp café toppings",
   "Toss into Greek feta salads, pesto pasta, and Mediterranean wraps",
   "Layer generously inside toasted sub sandwiches and garlic focaccia"
  ],
  "taste": "Rich, smooth, mildly savory Spanish black olive rings with firm, even slicing and zero pit fragments.",
  "storage": "Keep unused olive slices covered in their original brine in a clean glass jar inside the refrigerator and enjoy within 2–3 days.",
  "prep": "0 Mins Slicing"
 },
 {
  "id": "dolce-green-olives-sliced",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Green Olives, Sliced",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "440 g",
    "units": 12,
    "drained": "235 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-green-olives-sliced.webp",
  "photo": "green_olive_slices_1796623361638",
  "description": "Tangy, savory Mediterranean sliced green olives that bring zesty café flavor to pizzas, focaccia, pasta salads, and mezze platters.",
  "bestFor": "Focaccia, Pizzas, Pasta Salads & Mezze",
  "uses": [
   "Press into rosemary focaccia dough before baking for artisan bakery flavor",
   "Pair with cherry tomatoes and basil in cold Mediterranean pasta salads",
   "Serve on hummus & mezze platters or fold into loaded café sandwiches"
  ],
  "taste": "Bright, crisp-textured Spanish green olive rings with a lively tangy-briny punch that cuts beautifully through rich cheese.",
  "storage": "Store remaining green olive slices submerged in their original brine inside a clean covered glass bowl in the fridge for 2–3 days.",
  "prep": "0 Mins Slicing"
 },
 {
  "id": "dolce-pitted-olives",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Black & Green Pitted Olives",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "440 g",
    "units": 12,
    "drained": "235 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-pitted-olives.webp",
  "photo": "olives_green_black_rings_1796622801177",
  "description": "Whole black and green olives with the stones removed, packed in brine. Serve on a platter or slice them yourself.",
  "bestFor": "Antipasti, salads, pasta and cocktail platters",
  "uses": [
   "Serve whole on mezze and cheese platters",
   "Halve into Greek salads and pasta",
   "Chop into tapenade, dips and focaccia"
  ],
  "taste": "Firm whole olives with a clean, briny bite and no stones to pick out.",
  "storage": "After opening, keep the contents covered in their brine in a clean glass container in the fridge.",
  "prep": "Ready to use"
 },
 {
  "id": "dolce-jalapenos-sliced",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Jalapeños, Sliced",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "670 g",
    "units": 12,
    "drained": "360 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-jalapenos-sliced.webp",
  "photo": "jalapeno_slices_splash_1796623361297",
  "description": "Crisp, fiery green jalapeno rings with a bold crunch and balanced tang—perfect for loaded nachos, burgers, tacos, pizzas, and wraps.",
  "bestFor": "Loaded Nachos, Burgers, Tacos & Pizzas",
  "uses": [
   "Pile high over warm tortilla chips with melted cheese sauce for Loaded Nachos",
   "Tuck inside gourmet veggie burgers, quesadillas, and Mexican burritos",
   "Combine with sliced black olives and sweet corn on spicy farmhouse pizzas"
  ],
  "taste": "Snappy, crunchy bright-green jalapeno slices pickled in zesty vinegar brine for balanced heat without mushiness.",
  "storage": "Keep leftover jalapenos immersed in their tangy brine in a clean glass jar in the fridge; stays crunchy for 2–3 days.",
  "prep": "0 Mins Slicing"
 },
 {
  "id": "dolce-red-paprika-sliced",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Red Paprika, Sliced",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "670 g",
    "units": 12,
    "drained": "360 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-red-paprika-sliced.webp",
  "photo": "red_paprika_slices_1796623362552",
  "description": "Bright ruby-red sliced paprika peppers that deliver a sweet-spicy kick and vibrant color to gourmet pizzas, sandwiches, and Mexican bowls.",
  "bestFor": "Gourmet Pizzas, Sandwiches & Mexican Bowls",
  "uses": [
   "Pair with paneer tikka and mozzarella for signature Peppy Paneer Pizza",
   "Brighten toasted café paninis, club sandwiches, and burrito bowls",
   "Garnish creamy pastas and cheesy garlic bread straight from the tin"
  ],
  "taste": "Jewel-bright crimson pepper rings offering crisp bite, gentle fruity sweetness, and a warm, family-friendly chili tingle.",
  "storage": "Transfer unused red paprika slices with their brine to a clean sealed glass container in the refrigerator and use within 2–3 days.",
  "prep": "0 Mins Slicing"
 },
 {
  "id": "dolce-gherkins",
  "brand": "dolce",
  "range": "olives-pickles",
  "name": "Gherkins",
  "grade": null,
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "670 g",
    "units": 12,
    "drained": "360 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-gherkins.webp",
  "photo": "pickled_gherkins_bowl_1796638621311",
  "description": "Small cucumbers pickled in brine, crisp and sharp. Ready for burgers, sandwiches and salads.",
  "bestFor": "Burgers, sandwiches, salads and platters",
  "uses": [
   "Slice into burgers, wraps and club sandwiches",
   "Chop into tartare sauce and potato salad",
   "Serve whole on snack and cheese platters"
  ],
  "taste": "Crunchy, tangy pickled gherkins with a clean vinegar note.",
  "storage": "After opening, keep the contents covered in their brine in a clean glass container in the fridge.",
  "prep": "Ready to use"
 },
 {
  "id": "dolce-pineapple-sliced",
  "brand": "dolce",
  "range": "fruits",
  "name": "Pineapple, Sliced",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-pineapple-sliced.webp",
  "photo": "pineapple_slice_rings_1796623381907",
  "description": "Juicy, sun-ripened tropical pineapple rings in light sugar syrup—ideal for upside-down cakes, grilled BBQ pineapple, pastries, and desserts.",
  "bestFor": "Upside-Down Cakes, BBQ Grill & Bakery Pastries",
  "uses": [
   "Arrange rings in caramelized butter for classic Pineapple Upside-Down Cake",
   "Char lightly on a barbecue grill with cinnamon or chaat masala for smoky skewers",
   "Drizzle the sweet tin syrup over sponge layers or mix with soda & mint for mocktails"
  ],
  "taste": "Uniform, tender golden pineapple rings bursting with sweet-tart tropical juice—completely cored, peeled, and sliced.",
  "storage": "Transfer leftover pineapple rings and their light syrup into a clean glass container, refrigerate, and consume within 2–3 days.",
  "prep": "0 Mins Peeling"
 },
 {
  "id": "dolce-pineapple-tidbits",
  "brand": "dolce",
  "range": "fruits",
  "name": "Pineapple Tidbits",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-pineapple-tidbits.webp",
  "photo": "pineapple_tidbits_cup_1796623383006",
  "description": "Bite-sized, sweet pineapple cubes ready to toss straight into fruit cream, raita, fruit salads, muffins, pizzas, and mocktails.",
  "bestFor": "Fruit Cream, Pineapple Raita, Muffins & Pizzas",
  "uses": [
   "Fold into whisked curd with roasted cumin for refreshing Pineapple Raita",
   "Layer inside classic Indian bakery pineapple pastry and chilled fruit cream",
   "Bake into Hawaiian-style pizzas, muffins, or muddle into tropical mocktails"
  ],
  "taste": "Evenly cut, juicy golden pineapple chunks in light syrup that add refreshing tropical bursts to both sweet and savory dishes.",
  "storage": "Keep unused tidbits submerged in their light syrup inside a clean covered glass bowl in the fridge for 2–3 days.",
  "prep": "0 Mins Dicing"
 },
 {
  "id": "dolce-fruit-cocktail-nata",
  "brand": "dolce",
  "range": "fruits",
  "name": "Fruit Cocktail with Nata de Coco",
  "grade": "Premium quality, regular cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-fruit-cocktail-nata.webp",
  "photo": "fruit_cocktail_bowl_1796623384202",
  "description": "Diced tropical fruits with nata de coco (coconut gel cubes) in syrup. Chill and mix with cream or custard for quick desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "dolce-fruit-cocktail-regular",
  "brand": "dolce",
  "range": "fruits",
  "name": "Fruit Cocktail",
  "grade": "Premium quality, regular cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-fruit-cocktail-regular.webp",
  "photo": "fruit_pineapple_rings_cocktail_1796622801092",
  "description": "A colorful medley of diced pineapple, papaya, cherries, and tropical fruits in light syrup—just chill and mix with cream or custard for instant party desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "dolce-fruit-cocktail-special",
  "brand": "dolce",
  "range": "fruits",
  "name": "Fruit Cocktail",
  "grade": "Premium quality, special cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-fruit-cocktail-special.webp",
  "photo": "fruit_cocktail_bowl_1796623384202",
  "description": "A colorful medley of diced pineapple, papaya, cherries, and tropical fruits in light syrup—just chill and mix with cream or custard for instant party desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "dolce-red-cherry",
  "brand": "dolce",
  "range": "fruits",
  "name": "Red Cherry, without Stem",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-red-cherry.webp",
  "photo": "editorial_red_cherry_slate_1796625452669",
  "description": "Bright, sweet-juicy pitted red cherries preserved in light syrup for bakery cakes, Black Forest pastries, ice cream sundaes, and festive fruit creams.",
  "bestFor": "Black Forest Cakes, Sundaes & Fruit Creams",
  "uses": [
   "Layer generously inside classic Black Forest cakes and chocolate pastries",
   "Scatter over chilled fruit cream, custard bowls, and ice cream sundaes",
   "Simmer with a splash of syrup for quick cherry compote over waffles and pancakes"
  ],
  "taste": "Plump, ruby-bright pitted whole cherries with a tender snap and sweet bakery glaze—ready to fold or top with zero pitting mess.",
  "storage": "Move remaining cherries along with their syrup into a clean sealed glass jar, refrigerate, and enjoy within 2–3 days.",
  "prep": "0 Mins Pitting"
 },
 {
  "id": "dolce-red-cherry-stem",
  "brand": "dolce",
  "range": "fruits",
  "name": "Red Cherry, with Stem",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-red-cherry-stem.webp",
  "photo": "stemmed_red_cherry_1796623383590",
  "description": "Classic whole cocktail cherries with stems attached—the signature garnish for mocktails, milkshakes, cupcakes, and gourmet dessert plating.",
  "bestFor": "Mocktails, Milkshakes, Cupcakes & Plating",
  "uses": [
   "Crown thick milkshakes, ice cream floats, and whipped-cream sundaes",
   "Perch atop cupcakes, celebration cakes, and bakery pastry showcases",
   "Garnish Shirley Temples, virgin mojitos, and signature party mocktails"
  ],
  "taste": "Glossy, jewel-red whole cherries with intact stems and sweet-crisp flesh crafted specifically for picture-perfect café and bar presentation.",
  "storage": "Transfer unused stemmed cherries and syrup to a clean airtight glass jar in the refrigerator and use within 2–3 days.",
  "prep": "Ready to Garnish"
 },
 {
  "id": "dolce-alphonso-mango-pulp",
  "brand": "dolce",
  "range": "fruits",
  "name": "Alphonso Mango Pulp",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 24,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-alphonso-mango-pulp.webp",
  "photo": "editorial_mango_pulp_pour_1796625022929",
  "description": "Thick, golden, naturally sweet Alphonso mango puree—enjoy real summer mango shakes, ice creams, cheesecakes, lassi, and desserts 365 days a year.",
  "bestFor": "Mango Shakes, Cheesecakes, Lassi & Ice Creams",
  "uses": [
   "Blend with chilled milk or yogurt for thick café-style Mango Shakes and Mango Lassi",
   "Swirl into whipped cream cheesecakes, panna cotta, and no-churn ice cream",
   "Serve chilled as festive Aamras alongside warm puris any season of the year"
  ],
  "taste": "Lush, sun-ripened Alphonso aroma and silky, spoon-coating richness with zero artificial colors—pure orchard sweetness in every pour.",
  "storage": "Pour leftover mango pulp into a clean airtight glass jar or food-grade bowl, refrigerate, and enjoy within 2–3 days.",
  "prep": "Ready to Pour"
 },
 {
  "id": "dolce-totapuri-mango-pulp",
  "brand": "dolce",
  "range": "fruits",
  "name": "Totapuri Mango Pulp",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-totapuri-mango-pulp.webp",
  "photo": "alphonso_mango_pulp_1796623363500",
  "description": "Smooth Totapuri mango pulp in a 3.1 kg catering tin, for shakes, lassi, ice cream and desserts made in volume.",
  "bestFor": "Shakes, lassi, ice cream and bakery in volume",
  "uses": [
   "Blend with chilled milk or yogurt for mango shakes and lassi",
   "Fold into ice cream, kulfi and mousse bases",
   "Use in mango cakes, puddings and bakery fillings"
  ],
  "taste": "Bright, tangy-sweet Totapuri mango with a smooth, pourable body.",
  "storage": "Pour leftover mango pulp into a clean airtight glass jar or food-grade bowl, refrigerate, and enjoy within 2–3 days.",
  "prep": "Ready to use"
 },
 {
  "id": "dolce-tandoor-mushroom",
  "brand": "dolce",
  "range": "mushrooms",
  "name": "Tandoor Mushroom, Extra Large",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "800 g",
    "units": 24,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-tandoor-mushroom.webp",
  "photo": "editorial_tandoor_mushroom_1796625021465",
  "description": "Whole, meaty button mushrooms specially graded for skewering, marinating, and roasting in tandoors, ovens, or air-fryers.",
  "bestFor": "Tandoori Mushroom Tikka, Skewers & Kadhai",
  "uses": [
   "Coat in spiced yogurt-besan marinade and grill for smoky Mushroom Tikka",
   "Stuff caps with spiced paneer and cheese for gourmet party appetizers",
   "Simmer whole in rich Matar Mushroom and Kadhai Mushroom gravies"
  ],
  "taste": "Firm, plump, uniform whole caps that hold tightly onto metal skewers without cracking, delivering a juicy bite after high-heat roasting.",
  "storage": "Transfer unused mushrooms along with their crystal-clear brine into a clean glass container, refrigerate, and use within 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "dolce-button-mushroom-large",
  "brand": "dolce",
  "range": "mushrooms",
  "name": "Button Mushroom, Large",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "800 g",
    "units": 24,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-button-mushroom-large.webp",
  "photo": "button_mushroom_whole_1796623341192",
  "description": "Plump, farm-fresh whole button mushrooms packed in crystal-clear sterilized brine for curries, pulao, and stir-fries.",
  "bestFor": "Curries, Pulao, Stir-Fries & Soups",
  "uses": [
   "Drain and toss straight into Matar Mushroom, Garlic Butter Mushrooms, or Pulao",
   "Halve or quarter effortlessly for Indo-Chinese Chilli Mushroom",
   "Simmer into creamy café-style Cream of Mushroom soup"
  ],
  "taste": "Clean, earthy, delicately sweet farm-fresh button mushrooms with uniform ivory-gold color and firm, unbroken caps.",
  "storage": "Keep leftover mushrooms covered in their original brine inside a clean covered glass bowl in the fridge for up to 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "dolce-sliced-mushroom",
  "brand": "dolce",
  "range": "mushrooms",
  "name": "Sliced Mushroom",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "800 g",
    "units": 24,
    "drained": "400 g"
   },
   {
    "size": "3 kg",
    "units": 6,
    "drained": "1.55 kg"
   }
  ],
  "pack": "/catalogue/packs/dolce-sliced-mushroom.webp",
  "photo": "slices_mushroom_pan_1796623341645",
  "description": "Evenly pre-sliced fresh button mushrooms that save 100% chopping time for pizzas, pastas, soups, noodles, and omelettes.",
  "bestFor": "Pizzas, Creamy Pastas, Noodles & Omelettes",
  "uses": [
   "Scatter straight onto pizzas with sliced black olives and mozzarella",
   "Fold into white-sauce penne pasta, risotto, and hakka noodles",
   "Sauté with butter, garlic, and herbs for 3-minute breakfast omelettes"
  ],
  "taste": "Consistent, café-grade sliced mushroom pieces that stay tender and juicy even under high-temperature pizza ovens.",
  "storage": "Store remaining slices submerged in their original brine in a clean sealed glass container in the refrigerator for 2–3 days.",
  "prep": "0 Mins Chopping"
 },
 {
  "id": "dolce-baby-corn",
  "brand": "dolce",
  "range": "vegetables",
  "name": "Baby Corn",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "440 g",
    "units": 48,
    "drained": "220 g"
   },
   {
    "size": "850 g",
    "units": 24,
    "drained": "410 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-baby-corn.webp",
  "photo": "baby_corn_spears_1796623342032",
  "description": "Crisp, tender, naturally sweet whole baby corn fingers—ideal for Indo-Chinese chilli baby corn, Thai curries, salads, and crispy snacks.",
  "bestFor": "Chilli Baby Corn, Thai Curries & Crispy Snacks",
  "uses": [
   "Batter-fry and toss in garlic-chilli sauce for Crispy Chilli Baby Corn",
   "Simmer whole or halved in fragrant Thai Green and Red Coconut Curries",
   "Toss into sizzling Indo-Chinese Manchurian, stir-fries, and warm salads"
  ],
  "taste": "Delicately sweet, snappy-crisp whole golden baby corn spears with zero woody stems—100% edible from tip to base.",
  "storage": "Move leftover baby corn fingers with their clear brine into a clean glass jar, refrigerate, and enjoy within 2–3 days.",
  "prep": "0 Mins Peeling"
 },
 {
  "id": "dolce-whole-peeled-tomato",
  "brand": "dolce",
  "range": "tomato-meals",
  "name": "Whole Peeled Tomato",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "2.65 kg",
    "units": 6,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-whole-peeled-tomato.webp",
  "photo": "peeled_tomato_bowl_1796638115927",
  "description": "Whole, plump sun-ripened tomatoes already peeled and packed in rich tomato juice—ideal for authentic Italian pasta sauces, pizza bases, and slow-cooked curries.",
  "bestFor": "Italian Pasta Sauces, Neapolitan Pizza & Curries",
  "uses": [
   "Hand-crush with sea salt and fresh basil for authentic Neapolitan pizza sauce",
   "Slow-simmer with garlic and olive oil for chunky Marinara and Arrabbiata pasta",
   "Use as a rich, skin-free base for shakshuka, stews, and restaurant curries"
  ],
  "taste": "Tender, juicy whole red tomatoes steeped in natural tomato juice that crush effortlessly by hand or spoon for rustic artisan sauces.",
  "storage": "Move leftover peeled tomatoes and juice into a clean covered glass bowl in the refrigerator and consume within 2–3 days.",
  "prep": "0 Mins Peeling"
 },
 {
  "id": "dolce-tomato-puree",
  "brand": "dolce",
  "range": "tomato-meals",
  "name": "Tomato Puree",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "825 g",
    "units": 24,
    "drained": null
   },
   {
    "size": "3 kg",
    "units": 6,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-tomato-puree.webp",
  "photo": "tomato_puree_bowl_1796638116700",
  "description": "Rich, velvety, double-concentrated puree made from vine-ripened red tomatoes—gives instant thickness, bright color, and tang to makhani gravies, curries, and soups.",
  "bestFor": "Makhani Gravies, Curries, Soups & Pizza Sauce",
  "uses": [
   "Simmer with butter, cream, and kasuri methi for rich Paneer Butter Masala or Dal Makhani",
   "Season with garlic, olive oil, and oregano for an instant 2-minute pizza base sauce",
   "Whisk into comforting velvety Tomato Basil Soup and everyday Indian sabzis"
  ],
  "taste": "Deep ruby-red, silky smooth, naturally sweet-tangy tomato concentration with zero skins or seeds—eliminates blanching and blending.",
  "storage": "Transfer unused tomato puree into a clean airtight glass jar, refrigerate promptly, and use within 2–3 days.",
  "prep": "0 Mins Blending"
 },
 {
  "id": "dolce-whole-kernel-corn",
  "brand": "dolce",
  "range": "vegetables",
  "name": "Whole Kernel Corn",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "440 g",
    "units": 48,
    "drained": "220 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-whole-kernel-corn.webp",
  "photo": "american_corn_kernels_1796623342215",
  "description": "Plump, juicy golden sweet corn kernels harvested at peak sweetness for soups, pizzas, sandwiches, chaat, and salads.",
  "bestFor": "Pizzas, Corn Chaat, Sandwiches & Salads",
  "uses": [
   "Toss with butter, lime, and chaat masala for 2-minute mall-style Masala Corn",
   "Mix with mayo and cheese for café-style grilled Corn & Cheese Sandwiches",
   "Top gourmet pizzas, Mexican salsa bowls, and vegetable fried rice"
  ],
  "taste": "Bright golden, crisp-popping kernels bursting with natural garden sweetness—zero shucking, steaming, or boiling required.",
  "storage": "Transfer unused corn kernels and packing brine into a clean covered bowl in the fridge and consume within 2–3 days.",
  "prep": "0 Mins Boiling"
 },
 {
  "id": "dolce-cream-style-corn",
  "brand": "dolce",
  "range": "vegetables",
  "name": "Cream Style Sweet Corn",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "440 g",
    "units": 48,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-cream-style-corn.webp",
  "photo": "sweet_corn_cream_1796623343751",
  "description": "Velvety, creamy crushed sweet corn base that makes restaurant-style sweet corn soup, baked corn, and creamy fillings in 3 minutes.",
  "bestFor": "Sweet Corn Soup, Baked Corn & Creamy Fillings",
  "uses": [
   "Whisk with vegetable stock and diced carrots for authentic Indo-Chinese Sweet Corn Soup in 3 minutes",
   "Layer with cheese and herbs for bubbling Baked Corn Florentine",
   "Use as a rich creamy filling for crispy corn-cheese croquettes and vol-au-vents"
  ],
  "taste": "Naturally luscious, rich crushed sweet corn combined with tender whole kernels for authentic restaurant body and silky sweetness.",
  "storage": "Scoop any unused cream-style corn into a clean airtight glass container, refrigerate immediately, and use within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "dolce-baked-beans",
  "brand": "dolce",
  "range": "tomato-meals",
  "name": "Baked Beans in Tomato Sauce",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "450 g",
    "units": 48,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-baked-beans.webp",
  "photo": "baked_beans_tomato_1796638625537",
  "description": "Haricot beans cooked in a mild tomato sauce. Heat and serve.",
  "bestFor": "Breakfasts, toast, jacket potatoes and wraps",
  "uses": [
   "Heat and serve on buttered toast",
   "Spoon over jacket potatoes with cheese",
   "Add to breakfast platters and wraps"
  ],
  "taste": "Soft beans in a sweet, mild tomato sauce.",
  "storage": "After opening, move what is left to a clean covered container, refrigerate and use within 2 to 3 days.",
  "prep": "Ready to use"
 },
 {
  "id": "dolce-veg-soya-chaap",
  "brand": "dolce",
  "range": "tomato-meals",
  "name": "Veg Soya Chaap",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 24,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-veg-soya-chaap.webp",
  "photo": "soya_chaap_brine_1796623322258",
  "description": "Classic tender, unflavored raw-style soya chaap in brine—ready to absorb your favorite homemade marinades, malai tikka, or kadhai gravy.",
  "bestFor": "Custom Marinades, Malai Tikka & Kadhai Gravy",
  "uses": [
   "Drain, slice, and crisp lightly before tossing into homemade Kadhai Chaap",
   "Marinate in your restaurant’s signature tandoori or hariyali masala",
   "Use in North Indian wedding buffet gravies and dum chaap biryani"
  ],
  "taste": "Clean, neutral, pillowy-layered soy protein sticks in light sterilized brine—zero soaking or boiling needed before cooking.",
  "storage": "Store unused chaap sticks submerged in their original brine inside a clean glass or food-grade plastic container in the refrigerator for 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "dolce-green-peas",
  "brand": "dolce",
  "range": "vegetables",
  "name": "Green Peas in Brine",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "800 g",
    "units": 24,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/dolce-green-peas.webp",
  "photo": "editorial_green_peas_dew_1796625461562",
  "description": "Bright emerald-green, tender garden peas packed fresh from the harvest for matar paneer, aloo matar, pulao, and cutlets all year round.",
  "bestFor": "Matar Paneer, Veg Pulao, Aloo Matar & Cutlets",
  "uses": [
   "Fold straight into simmering Matar Paneer, Methi Matar Malai, and Aloo Matar",
   "Toss into fragrant Jeera Matar Pulao, veg biryani, and poha",
   "Mash gently for crispy Hara Bhara Kabab, samosa stuffing, and veg cutlets"
  ],
  "taste": "Plump, vibrant emerald peas with natural sweet tenderness—zero pod shelling or freezer burn, ready straight from the tin.",
  "storage": "Transfer unused green peas with their brine into a clean glass or food-grade container in the fridge and use within 2–3 days.",
  "prep": "0 Mins Shelling"
 },
 {
  "id": "dolce-sarson-da-saag",
  "brand": "dolce",
  "range": "tomato-meals",
  "name": "Sarson da Saag",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "800 g",
    "units": 12,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/dolce-sarson-da-saag.webp",
  "photo": "editorial_sarson_saag_1796625020252",
  "description": "Authentic, slow-cooked Punjabi mustard greens puree with traditional spices—just heat, top with white butter, and serve with makki ki roti.",
  "bestFor": "Makki Ki Roti Dinners, Thalis & Winter Buffets",
  "uses": [
   "Temper with ghee, sliced garlic, and whole red chillies for a 5-minute dhaba tadka",
   "Crown generously with homemade white makkhan and serve with makki ki roti",
   "Serve on festive North Indian thalis and banquet catering counters year-round"
  ],
  "taste": "Velvety yet rustic hand-churned texture of tender winter mustard greens, spinach, ginger, and green chilli—authentic Punjabi home taste all 365 days.",
  "storage": "Move remaining saag into a clean airtight glass bowl after opening, refrigerate promptly, and consume within 2–3 days.",
  "prep": "Heat & Serve (5 Mins)"
 },
 {
  "id": "divine-tandoor-mushroom",
  "brand": "divine",
  "range": "mushrooms",
  "name": "Tandoor Mushroom, Extra Large",
  "grade": null,
  "packs": [
   {
    "size": "800 g",
    "units": 12,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/divine-tandoor-mushroom.webp",
  "photo": "editorial_tandoor_mushroom_1796625021465",
  "description": "Whole, meaty button mushrooms specially graded for skewering, marinating, and roasting in tandoors, ovens, or air-fryers.",
  "bestFor": "Tandoori Mushroom Tikka, Skewers & Kadhai",
  "uses": [
   "Coat in spiced yogurt-besan marinade and grill for smoky Mushroom Tikka",
   "Stuff caps with spiced paneer and cheese for gourmet party appetizers",
   "Simmer whole in rich Matar Mushroom and Kadhai Mushroom gravies"
  ],
  "taste": "Firm, plump, uniform whole caps that hold tightly onto metal skewers without cracking, delivering a juicy bite after high-heat roasting.",
  "storage": "Transfer unused mushrooms along with their crystal-clear brine into a clean glass container, refrigerate, and use within 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "divine-button-mushroom-large",
  "brand": "divine",
  "range": "mushrooms",
  "name": "Button Mushroom, Large",
  "grade": null,
  "packs": [
   {
    "size": "800 g",
    "units": 12,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/divine-button-mushroom-large.webp",
  "photo": "button_mushroom_whole_1796623341192",
  "description": "Plump, farm-fresh whole button mushrooms packed in crystal-clear sterilized brine for curries, pulao, and stir-fries.",
  "bestFor": "Curries, Pulao, Stir-Fries & Soups",
  "uses": [
   "Drain and toss straight into Matar Mushroom, Garlic Butter Mushrooms, or Pulao",
   "Halve or quarter effortlessly for Indo-Chinese Chilli Mushroom",
   "Simmer into creamy café-style Cream of Mushroom soup"
  ],
  "taste": "Clean, earthy, delicately sweet farm-fresh button mushrooms with uniform ivory-gold color and firm, unbroken caps.",
  "storage": "Keep leftover mushrooms covered in their original brine inside a clean covered glass bowl in the fridge for up to 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "divine-button-mushroom-regular",
  "brand": "divine",
  "range": "mushrooms",
  "name": "Button Mushroom, Regular",
  "grade": null,
  "packs": [
   {
    "size": "800 g",
    "units": 12,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/divine-button-mushroom-regular.webp",
  "photo": "garlic_butter_mushrooms_1796623719733",
  "description": "Plump, farm-fresh whole button mushrooms packed in crystal-clear sterilized brine for curries, pulao, and stir-fries.",
  "bestFor": "Curries, Pulao, Stir-Fries & Soups",
  "uses": [
   "Drain and toss straight into Matar Mushroom, Garlic Butter Mushrooms, or Pulao",
   "Halve or quarter effortlessly for Indo-Chinese Chilli Mushroom",
   "Simmer into creamy café-style Cream of Mushroom soup"
  ],
  "taste": "Clean, earthy, delicately sweet farm-fresh button mushrooms with uniform ivory-gold color and firm, unbroken caps.",
  "storage": "Keep leftover mushrooms covered in their original brine inside a clean covered glass bowl in the fridge for up to 2–3 days.",
  "prep": "0 Mins Prep"
 },
 {
  "id": "divine-sliced-mushroom",
  "brand": "divine",
  "range": "mushrooms",
  "name": "Sliced Mushroom",
  "grade": null,
  "packs": [
   {
    "size": "800 g",
    "units": 12,
    "drained": "400 g"
   }
  ],
  "pack": "/catalogue/packs/divine-sliced-mushroom.webp",
  "photo": "slices_mushroom_pan_1796623341645",
  "description": "Evenly pre-sliced fresh button mushrooms that save 100% chopping time for pizzas, pastas, soups, noodles, and omelettes.",
  "bestFor": "Pizzas, Creamy Pastas, Noodles & Omelettes",
  "uses": [
   "Scatter straight onto pizzas with sliced black olives and mozzarella",
   "Fold into white-sauce penne pasta, risotto, and hakka noodles",
   "Sauté with butter, garlic, and herbs for 3-minute breakfast omelettes"
  ],
  "taste": "Consistent, café-grade sliced mushroom pieces that stay tender and juicy even under high-temperature pizza ovens.",
  "storage": "Store remaining slices submerged in their original brine in a clean sealed glass container in the refrigerator for 2–3 days.",
  "prep": "0 Mins Chopping"
 },
 {
  "id": "divine-baby-corn",
  "brand": "divine",
  "range": "vegetables",
  "name": "Baby Corn",
  "grade": null,
  "packs": [
   {
    "size": "850 g",
    "units": 12,
    "drained": "410 g"
   }
  ],
  "pack": "/catalogue/packs/divine-baby-corn.webp",
  "photo": "baby_corn_spears_1796623342032",
  "description": "Crisp, tender, naturally sweet whole baby corn fingers—ideal for Indo-Chinese chilli baby corn, Thai curries, salads, and crispy snacks.",
  "bestFor": "Chilli Baby Corn, Thai Curries & Crispy Snacks",
  "uses": [
   "Batter-fry and toss in garlic-chilli sauce for Crispy Chilli Baby Corn",
   "Simmer whole or halved in fragrant Thai Green and Red Coconut Curries",
   "Toss into sizzling Indo-Chinese Manchurian, stir-fries, and warm salads"
  ],
  "taste": "Delicately sweet, snappy-crisp whole golden baby corn spears with zero woody stems—100% edible from tip to base.",
  "storage": "Move leftover baby corn fingers with their clear brine into a clean glass jar, refrigerate, and enjoy within 2–3 days.",
  "prep": "0 Mins Peeling"
 },
 {
  "id": "divine-tomato-puree",
  "brand": "divine",
  "range": "tomato-meals",
  "name": "Tomato Puree",
  "grade": null,
  "packs": [
   {
    "size": "825 g",
    "units": 12,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/divine-tomato-puree.webp",
  "photo": "tomato_puree_bowl_1796638116700",
  "description": "Rich, velvety, double-concentrated puree made from vine-ripened red tomatoes—gives instant thickness, bright color, and tang to makhani gravies, curries, and soups.",
  "bestFor": "Makhani Gravies, Curries, Soups & Pizza Sauce",
  "uses": [
   "Simmer with butter, cream, and kasuri methi for rich Paneer Butter Masala or Dal Makhani",
   "Season with garlic, olive oil, and oregano for an instant 2-minute pizza base sauce",
   "Whisk into comforting velvety Tomato Basil Soup and everyday Indian sabzis"
  ],
  "taste": "Deep ruby-red, silky smooth, naturally sweet-tangy tomato concentration with zero skins or seeds—eliminates blanching and blending.",
  "storage": "Transfer unused tomato puree into a clean airtight glass jar, refrigerate promptly, and use within 2–3 days.",
  "prep": "0 Mins Blending"
 },
 {
  "id": "divine-pineapple-sliced",
  "brand": "divine",
  "range": "fruits",
  "name": "Pineapple, Sliced",
  "grade": null,
  "packs": [
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-pineapple-sliced.webp",
  "photo": "pineapple_slice_rings_1796623381907",
  "description": "Juicy, sun-ripened tropical pineapple rings in light sugar syrup—ideal for upside-down cakes, grilled BBQ pineapple, pastries, and desserts.",
  "bestFor": "Upside-Down Cakes, BBQ Grill & Bakery Pastries",
  "uses": [
   "Arrange rings in caramelized butter for classic Pineapple Upside-Down Cake",
   "Char lightly on a barbecue grill with cinnamon or chaat masala for smoky skewers",
   "Drizzle the sweet tin syrup over sponge layers or mix with soda & mint for mocktails"
  ],
  "taste": "Uniform, tender golden pineapple rings bursting with sweet-tart tropical juice—completely cored, peeled, and sliced.",
  "storage": "Transfer leftover pineapple rings and their light syrup into a clean glass container, refrigerate, and consume within 2–3 days.",
  "prep": "0 Mins Peeling"
 },
 {
  "id": "divine-fruit-cocktail-nata",
  "brand": "divine",
  "range": "fruits",
  "name": "Fruit Cocktail with Nata de Coco",
  "grade": "Regular cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-fruit-cocktail-nata.webp",
  "photo": "fruit_cocktail_bowl_1796623384202",
  "description": "Diced tropical fruits with nata de coco (coconut gel cubes) in syrup. Chill and mix with cream or custard for quick desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "divine-fruit-cocktail-regular",
  "brand": "divine",
  "range": "fruits",
  "name": "Fruit Cocktail",
  "grade": "Regular cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-fruit-cocktail-regular.webp",
  "photo": "fruit_pineapple_rings_cocktail_1796622801092",
  "description": "A colorful medley of diced pineapple, papaya, cherries, and tropical fruits in light syrup—just chill and mix with cream or custard for instant party desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "divine-fruit-cocktail-special",
  "brand": "divine",
  "range": "fruits",
  "name": "Fruit Cocktail",
  "grade": "Special cut",
  "packs": [
   {
    "size": "3.1 kg",
    "units": 6,
    "drained": "1.55 kg"
   },
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-fruit-cocktail-special.webp",
  "photo": "fruit_cocktail_bowl_1796623384202",
  "description": "A colorful medley of diced pineapple, papaya, cherries, and tropical fruits in light syrup—just chill and mix with cream or custard for instant party desserts.",
  "bestFor": "Fruit Custard, Trifle Pudding & Party Desserts",
  "uses": [
   "Drain and fold into chilled vanilla custard or whipped cream in 3 minutes",
   "Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding",
   "Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base"
  ],
  "taste": "Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.",
  "storage": "Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.",
  "prep": "Ready in 3 Mins"
 },
 {
  "id": "divine-red-cherry",
  "brand": "divine",
  "range": "fruits",
  "name": "Red Cherry, without Stem",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-red-cherry.webp",
  "photo": "editorial_red_cherry_slate_1796625452669",
  "description": "Bright, sweet-juicy pitted red cherries preserved in light syrup for bakery cakes, Black Forest pastries, ice cream sundaes, and festive fruit creams.",
  "bestFor": "Black Forest Cakes, Sundaes & Fruit Creams",
  "uses": [
   "Layer generously inside classic Black Forest cakes and chocolate pastries",
   "Scatter over chilled fruit cream, custard bowls, and ice cream sundaes",
   "Simmer with a splash of syrup for quick cherry compote over waffles and pancakes"
  ],
  "taste": "Plump, ruby-bright pitted whole cherries with a tender snap and sweet bakery glaze—ready to fold or top with zero pitting mess.",
  "storage": "Move remaining cherries along with their syrup into a clean sealed glass jar, refrigerate, and enjoy within 2–3 days.",
  "prep": "0 Mins Pitting"
 },
 {
  "id": "divine-red-cherry-stem",
  "brand": "divine",
  "range": "fruits",
  "name": "Red Cherry, with Stem",
  "grade": "Premium quality",
  "packs": [
   {
    "size": "850 g",
    "units": 12,
    "drained": "425 g"
   }
  ],
  "pack": "/catalogue/packs/divine-red-cherry-stem.webp",
  "photo": "stemmed_red_cherry_1796623383590",
  "description": "Classic whole cocktail cherries with stems attached—the signature garnish for mocktails, milkshakes, cupcakes, and gourmet dessert plating.",
  "bestFor": "Mocktails, Milkshakes, Cupcakes & Plating",
  "uses": [
   "Crown thick milkshakes, ice cream floats, and whipped-cream sundaes",
   "Perch atop cupcakes, celebration cakes, and bakery pastry showcases",
   "Garnish Shirley Temples, virgin mojitos, and signature party mocktails"
  ],
  "taste": "Glossy, jewel-red whole cherries with intact stems and sweet-crisp flesh crafted specifically for picture-perfect café and bar presentation.",
  "storage": "Transfer unused stemmed cherries and syrup to a clean airtight glass jar in the refrigerator and use within 2–3 days.",
  "prep": "Ready to Garnish"
 },
 {
  "id": "divine-panko",
  "brand": "divine",
  "range": "essentials",
  "name": "Panko Bread Crumbs",
  "grade": null,
  "packs": [
   {
    "size": "1 kg",
    "units": 12,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/divine-panko.webp",
  "photo": "panko_bread_crumbs_1796638656516",
  "description": "Japanese-style bread crumbs: large, light flakes that fry crisp and stay crunchy.",
  "bestFor": "Crumb coating for frying and baking",
  "uses": [
   "Coat cutlets, tikkis and nuggets before frying",
   "Top baked pasta and gratins for a crisp crust",
   "Use as a crunchy coating for paneer and vegetables"
  ],
  "taste": "Light, airy flakes that fry golden and crisp.",
  "storage": "Store in a cool, dry place. Close the pack tightly after opening.",
  "prep": "Ready to use"
 },
 {
  "id": "divine-msg",
  "brand": "divine",
  "range": "essentials",
  "name": "Monosodium Glutamate",
  "grade": null,
  "packs": [
   {
    "size": "500 g",
    "units": 50,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/divine-msg.webp",
  "photo": "msg_culinary_seasoning_1796638625366",
  "description": "Monosodium glutamate, a seasoning used to deepen savoury flavour in Indo-Chinese and other cooking.",
  "bestFor": "Indo-Chinese cooking, soups and sauces",
  "uses": [
   "Add a pinch to Indo-Chinese gravies and fried rice",
   "Season soups and stocks",
   "Use in marinades and spice blends"
  ],
  "taste": "Adds a rounded, savoury depth to dishes.",
  "storage": "Store in a cool, dry place. Close the pack tightly after opening.",
  "prep": "Ready to use"
 },
 {
  "id": "divine-corn-meal",
  "brand": "divine",
  "range": "essentials",
  "name": "Corn Meal",
  "grade": null,
  "packs": [
   {
    "size": "5 kg",
    "units": 5,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/divine-corn-meal.webp",
  "photo": "corn_meal_dusting_1796638622714",
  "description": "Ground yellow maize for dusting pizza bases and baking trays, in a 5 kg pack.",
  "bestFor": "Pizza base dusting and baking",
  "uses": [
   "Dust pizza peels and trays so bases slide easily",
   "Add crunch under breads and focaccia",
   "Use in cornbread and coatings"
  ],
  "taste": "Fine, dry yellow corn meal with a light crunch.",
  "storage": "Store in a cool, dry place. Close the pack tightly after opening.",
  "prep": "Ready to use"
 },
 {
  "id": "divine-lime-juice",
  "brand": "divine",
  "range": "essentials",
  "name": "Lime Juice",
  "grade": null,
  "packs": [
   {
    "size": "250 ml",
    "units": 48,
    "drained": null
   }
  ],
  "pack": "/catalogue/packs/divine-lime-juice.webp",
  "photo": "fresh_lime_juice_1796638623509",
  "description": "Lime juice in a 250 ml bottle, for drinks, dressings and cooking.",
  "bestFor": "Drinks, dressings, chaat and marinades",
  "uses": [
   "Mix into nimbu pani, mocktails and iced tea",
   "Finish chaats, salads and dressings",
   "Add to marinades and curries"
  ],
  "taste": "Sharp, fresh lime sourness.",
  "storage": "Refrigerate after opening and close the cap tightly.",
  "prep": "Ready to use"
 }
];

export const CATALOGUE_PDF = '/downloads/Divine-Agro-Foods-Catalogue-2026.pdf';
