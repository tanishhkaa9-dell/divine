
export const LOCAL_VIDEOS = {
  mango: '/videos/alphonso-mango-pulp.mp4',
  olives: '/videos/sliced-black-green-olives.mp4',
  jalapeno: '/videos/pickled-jalapeno-rings.mp4',
} as const;

export const IMAGES = {
  heroFlatlay: 'hero_studio_flatlay_1796598094539',
  madeInIndiaHarvest: 'made_in_india_farm_harvest_1796625443214',
  saagBhalla: 'dish_sarson_saag_bhalla_1796622799517',
  babySweetCorn: 'veg_baby_corn_sweet_corn_1796622799876',
  olivesRings: 'olives_green_black_rings_1796622801177',
  olivesVideoHero: 'video_frame_sliced_olives_1796629338677',
  blackOliveSlices: 'black_olive_slices_1796623362289',
  greenOliveSlices: 'green_olive_slices_1796623361638',
  jalapenoVideoHero: 'video_frame_pickled_jalapenos_1796629339368',
  jalapenoSplash: 'jalapeno_slices_splash_1796623361297',
  mangoVideoHero: 'video_frame_alphonso_mango_1796629336883',
  mangoPulpPour: 'editorial_mango_pulp_pour_1796625022929',
  mangoShake: 'fresh_mango_shake_1796623721923',
  mangoLadle: 'alphonso_mango_pulp_1796623363500',
  pineappleCocktail: 'fruit_pineapple_rings_cocktail_1796622801092',
  redCherries: 'fruit_red_cherries_stemmed_1796622801864',
  tomatoPeeled: 'tomato_puree_peeled_whole_1796622802478',
  divineLogo:
    '/brand/logo.webp',
  divineLogoFallback:
    '/brand/logo.webp',
  soyaChaap: 'tandoori_soya_platter_1796623722214',
  farmToTin: 'hygienic_ambala_packing_1796627162476',
  peasCorn: 'editorial_green_peas_dew_1796625461562',
  curriesTomato: 'editorial_sarson_saag_1796625020252',
  olivesPizza: 'loaded_olive_pizza_1796623722163',
  fruitsBakery: 'video_frame_alphonso_mango_1796629336883',
  jalapenoPaprika: 'video_frame_pickled_jalapenos_1796629339368',
  mangoPulp: 'video_frame_alphonso_mango_1796629336883',
  distributorShowcase: 'hygienic_ambala_packing_1796627162476',
  mushrooms: 'garlic_butter_mushrooms_1796623719733',
} as const;

export const VIDEO_CHAPTERS = [
  {
    id: 0,
    label: 'VIDEO 1',
    title: 'Golden Alphonso Mango Pulp & Chilled Mango Shake',
    caption: 'Now Playing: Golden Alphonso Mango Pulp & Chilled Mango Shake',
    poster: IMAGES.mangoVideoHero,
    videoUrl: LOCAL_VIDEOS.mango,
    fallbackVideoUrl: LOCAL_VIDEOS.mango,
    frames: [
      IMAGES.mangoVideoHero,
      IMAGES.mangoPulpPour,
      IMAGES.mangoShake,
      IMAGES.mangoLadle,
    ],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Thick golden Alphonso mango sweetness sealed without artificial colors',
  },
  {
    id: 1,
    label: 'VIDEO 2',
    title: 'Authentic Sliced Black & Green Spanish Olives',
    caption: 'Now Playing: Authentic Sliced Black & Green Spanish Olives',
    poster: IMAGES.olivesVideoHero,
    videoUrl: LOCAL_VIDEOS.olives,
    fallbackVideoUrl: LOCAL_VIDEOS.olives,
    frames: [
      IMAGES.olivesVideoHero,
      IMAGES.olivesRings,
      IMAGES.blackOliveSlices,
      IMAGES.greenOliveSlices,
    ],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Crisp uniform black & green olive rings ready for pizzas, pastas & salads',
  },
  {
    id: 2,
    label: 'VIDEO 3',
    title: 'Pickled Sliced Green Jalapeño Pepper Rings',
    caption: 'Now Playing: Pickled Sliced Green Jalapeño Pepper Rings',
    poster: IMAGES.jalapenoVideoHero,
    videoUrl: LOCAL_VIDEOS.jalapeno,
    fallbackVideoUrl: LOCAL_VIDEOS.jalapeno,
    frames: [IMAGES.jalapenoVideoHero, IMAGES.jalapenoSplash],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Crunchy pickled green jalapeño rings in clear tangy brine—zero slicing',
  },
  {
    id: 3,
    label: 'VIDEO 4',
    title: 'Sizzling Tandoori Soya Tikka & Millet Chaap',
    caption: 'Now Playing: Sizzling Tandoori Soya Tikka & Millet Chaap',
    poster: IMAGES.soyaChaap,
    videoUrl: 'https://assets.mixkit.co/videos/47555/47555-720.mp4',
    fallbackVideoUrl: 'https://assets.mixkit.co/videos/2777/2777-720.mp4',
    frames: [IMAGES.soyaChaap, IMAGES.heroFlatlay, IMAGES.mushrooms, IMAGES.curriesTomato],
    effect: 'steam' as const,
    duration: '0:12',
    highlight: 'Pre-marinated high-protein skewers ready in 6 minutes',
  },
];

export type DishKey = 'pizza' | 'chaap' | 'punjabi' | 'dessert' | 'mexican';

export const DISHES: Record<
  DishKey,
  {
    label: string;
    icon: string;
    iconColorClass: string;
    img: string;
    alt: string;
    badge: string;
    cans: { img: string; title: string; tip: string }[];
  }
> = {
  pizza: {
    label: 'Loaded Cafe Pizza & Pasta',
    icon: 'local_pizza',
    iconColorClass: '',
    img: IMAGES.olivesPizza,
    alt: 'Freshly baked gourmet pizza and creamy pasta surrounded by fresh herbs',
    badge: 'Ready in 10 Minutes • Zero Chopping Needed',
    cans: [
      {
        img: IMAGES.olivesPizza,
        title: 'Sliced Black & Green Olives',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Crisp Sliced Jalapenos',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Bright Red Paprika Slices',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.mushrooms,
        title: 'Sliced Button Mushrooms & Rich Tomato Puree',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
    ],
  },
  chaap: {
    label: 'Tandoori Chaap & Party Starters',
    icon: 'outdoor_grill',
    iconColorClass: 'text-tomato-red-cta',
    img: IMAGES.soyaChaap,
    alt: 'Tandoori soya chaap platter',
    badge: 'Ready in 8 Minutes • Zero Marination Needed',
    cans: [
      {
        img: IMAGES.soyaChaap,
        title: 'Veg Soya Chaap',
        tip: 'Tender chaap in brine, ready to marinate and grill.',
      },
      {
        img: IMAGES.babySweetCorn,
        title: 'Baby Corn',
        tip: 'Whole spears for skewers and starters.',
      },
      {
        img: IMAGES.mushrooms,
        title: 'Tandoor Button Mushrooms',
        tip: 'Whole firm mushrooms ready for smoky skewers!',
      },
      {
        img: IMAGES.curriesTomato,
        title: 'Rich Tomato Puree',
        tip: 'Velvety gravy base for creamy makhani dips!',
      },
    ],
  },
  punjabi: {
    label: 'Authentic Punjabi Dinner',
    icon: 'soup_kitchen',
    iconColorClass: 'text-fresh-leaf',
    img: IMAGES.curriesTomato,
    alt: 'Authentic Punjabi dinner with Sarson Da Saag and rich tomato curry',
    badge: 'Ready in 12 Minutes • Home-Style Taste',
    cans: [
      {
        img: IMAGES.curriesTomato,
        title: 'Traditional Sarson Da Saag',
        tip: 'Slow-cooked winter greens — just add tadka & butter!',
      },
      {
        img: IMAGES.peasCorn,
        title: 'Green Peas',
        tip: 'Tender peas for pulao and matar dishes.',
      },
      {
        img: IMAGES.curriesTomato,
        title: 'Velvety Tomato Puree',
        tip: 'Zero blanching or blending — instant rich gravy base!',
      },
      {
        img: IMAGES.soyaChaap,
        title: 'Veg Soya Chaap',
        tip: 'Soft, juicy chunks that soak up masala effortlessly!',
      },
    ],
  },
  dessert: {
    label: 'Fruit Cream, Cakes & Shakes',
    icon: 'cake',
    iconColorClass: 'text-tomato-red-cta',
    img: IMAGES.fruitsBakery,
    alt: 'Fruit cream, mango cakes, and thick tropical shakes',
    badge: 'Ready in 5 Minutes • Naturally Sweet',
    cans: [
      {
        img: IMAGES.mangoPulp,
        title: 'Alphonso Mango Pulp',
        tip: 'Thick, golden & naturally sweet — pour & blend!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Pineapple Slices & Tidbits',
        tip: 'Juicy golden rings for cakes, tarts & fruit cream!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Bright Red Cherries',
        tip: 'Glossy, whole cherries for instant bakery topping!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Tropical Fruit Cocktail',
        tip: 'Evenly diced fruits in light syrup — chill & serve!',
      },
    ],
  },
  mexican: {
    label: 'Mexican Nachos, Burgers & Wraps',
    icon: 'lunch_dining',
    iconColorClass: 'text-fresh-leaf',
    img: IMAGES.jalapenoPaprika,
    alt: 'Mexican nachos, loaded burgers, and spicy wraps',
    badge: 'Ready in 7 Minutes • Crunch & Tang',
    cans: [
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Crisp Sliced Jalapenos',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.olivesPizza,
        title: 'Sliced Black Olives',
        tip: 'Firm, savory rings for nachos, tacos & wraps!',
      },
      {
        img: IMAGES.peasCorn,
        title: 'Golden Sweet Corn',
        tip: 'Plump, crunchy kernels — zero boiling required!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Red Paprika Slices',
        tip: 'Sweet, mild crunch that brightens every burger!',
      },
    ],
  },
};

export interface RecipeItem {
  id: string;
  duration: string;
  title: string;
  summary: string;
  image: string;
  videoUrl: string;
  fallbackVideoUrl: string;
  frames: string[];
  effect: 'steam' | 'shimmer';
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipeItem[] = [
  {
    id: 'loaded-pizza',
    duration: '10 Min Recipe',
    title: 'Home-Style Loaded Olive & Jalapeño Pizza',
    summary: 'Topped with Sliced Black & Green Olives and Crisp Pickled Jalapeños.',
    image: IMAGES.olivesVideoHero,
    videoUrl: LOCAL_VIDEOS.olives,
    fallbackVideoUrl: LOCAL_VIDEOS.jalapeno,
    frames: [
      IMAGES.olivesVideoHero,
      IMAGES.olivesRings,
      IMAGES.jalapenoVideoHero,
      IMAGES.jalapenoSplash,
    ],
    effect: 'shimmer',
    ingredients: [
      'Sliced Black & Green Olives (drained & patted dry for 5 seconds)',
      'Crisp Pickled Sliced Jalapeños & Red Paprika',
      'Rich Tomato Puree seasoned with oregano & garlic',
      'Artisan pizza crust & shredded mozzarella cheese',
    ],
    steps: [
      'Spread seasoned Tomato Puree evenly over the pizza base and layer with mozzarella.',
      'Scatter drained Black & Green Olive slices, Pickled Jalapeño rings, and sliced Button Mushrooms.',
      'Bake at 230°C for 8–10 minutes until golden and bubbling; slice and serve hot.',
    ],
  },
  {
    id: 'spicy-jalapeno-nachos',
    duration: '7 Min Snack',
    title: 'Crisp Pickled Jalapeño & Olive Nachos',
    summary: 'Crunchy pickled green jalapeño rings layered over cheesy tortilla chips.',
    image: IMAGES.jalapenoVideoHero,
    videoUrl: LOCAL_VIDEOS.jalapeno,
    fallbackVideoUrl: LOCAL_VIDEOS.olives,
    frames: [IMAGES.jalapenoVideoHero, IMAGES.jalapenoSplash, IMAGES.olivesVideoHero],
    effect: 'shimmer',
    ingredients: [
      'Pickled Sliced Green Jalapeño Rings (drained)',
      'Sliced Black Olives & Sweet Corn Kernels',
      'Crispy salted tortilla chips & warm melted cheddar sauce',
      'Diced fresh tomatoes & coriander leaves',
    ],
    steps: [
      'Arrange crispy tortilla chips on a warm platter and drizzle generously with melted cheese sauce.',
      'Pile high with Pickled Sliced Jalapeño Rings, Sliced Black Olives, and sweet corn.',
      'Garnish with fresh coriander and serve immediately while warm and crunchy.',
    ],
  },
  {
    id: 'mango-fruit-cream',
    duration: '5 Min Dessert',
    title: 'Golden Alphonso Mango Shake & Fruit Cream',
    summary: 'Thick velvety Alphonso Mango Pulp poured into chilled shakes & fruit cream.',
    image: IMAGES.mangoVideoHero,
    videoUrl: LOCAL_VIDEOS.mango,
    fallbackVideoUrl: LOCAL_VIDEOS.mango,
    frames: [
      IMAGES.mangoVideoHero,
      IMAGES.mangoPulpPour,
      IMAGES.mangoShake,
      IMAGES.mangoLadle,
    ],
    effect: 'shimmer',
    ingredients: [
      'Alphonso Mango Pulp (chilled)',
      'Chilled milk or whipped cream + diced ripe mango cubes',
      'Pineapple Tidbits & Stemmed Ruby Red Cherries (optional)',
      'Crushed pistachios & fresh mint sprigs for garnish',
    ],
    steps: [
      'Pour thick chilled Alphonso Mango Pulp into a blender with chilled milk or folded into whipped cream.',
      'Blend briefly for a velvety mango shake or swirl softly for rich fruit cream.',
      'Pour into chilled glasses, crown with golden mango cubes, pistachios, and mint leaves.',
    ],
  },
];

