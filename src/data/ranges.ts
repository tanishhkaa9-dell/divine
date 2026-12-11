import { PRODUCTS, RangeKey } from './products';

export interface Range {
  id: RangeKey;
  name: string;
  line: string;
  tin?: string; // label texture key for the 3D tin
  tinName?: string;
  photo: string;
  tint: string;
}

/** The ranges in catalogue order. The first five are canned and appear in the 3D tin tour. */
export const RANGES: Range[] = [
  {
    id: 'olives-pickles',
    name: 'Olives, jalapeños and pickles',
    line: 'Sliced and pitted olives, jalapeños, red paprika and gherkins in brine, for pizzas, pastas, nachos and salads.',
    tin: 'black-olives',
    tinName: 'DOLCE Sliced Black Olives',
    photo: 'loaded_olive_pizza_1796623722163',
    tint: '#dde6e6',
  },
  {
    id: 'fruits',
    name: 'Fruits and mango pulp',
    line: 'Pineapple slices and tidbits, three fruit cocktails, red cherries and Alphonso and Totapuri mango pulp.',
    tin: 'mango-pulp',
    tinName: 'DOLCE Totapuri Mango Pulp',
    photo: 'editorial_mango_pulp_pour_1796625022929',
    tint: '#fbe7b8',
  },
  {
    id: 'mushrooms',
    name: 'Mushrooms',
    line: 'Extra-large tandoor mushrooms, large and regular button mushrooms and sliced mushrooms, in brine.',
    tin: 'button-mushroom',
    tinName: 'DOLCE Button Mushroom',
    photo: 'garlic_butter_mushrooms_1796623719733',
    tint: '#e9e6dc',
  },
  {
    id: 'vegetables',
    name: 'Corn, peas and vegetables',
    line: 'Baby corn, whole kernel corn, cream style sweet corn and green peas. Nothing to peel, shell or boil.',
    tin: 'baby-corn',
    tinName: 'DOLCE Baby Corn',
    photo: 'veg_baby_corn_sweet_corn_1796622799876',
    tint: '#f3ecc4',
  },
  {
    id: 'tomato-meals',
    name: 'Tomatoes, beans and ready meals',
    line: 'Whole peeled tomatoes, tomato puree, baked beans, veg soya chaap and sarson da saag.',
    tin: 'tomato-puree',
    tinName: 'DOLCE Tomato Puree',
    photo: 'tomato_puree_swirl_1796623385510',
    tint: '#f6d6cf',
  },
  {
    id: 'essentials',
    name: 'Kitchen essentials',
    line: 'Panko bread crumbs, monosodium glutamate, corn meal and lime juice for professional kitchens.',
    photo: 'panko_bread_crumbs_1796638656516',
    tint: '#eef2e8',
  },
];

export const TOUR = RANGES.filter((r) => r.tin);

export const countIn = (id: RangeKey | 'all') =>
  id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.range === id).length;
