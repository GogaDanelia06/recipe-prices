export type Shape = "rounds" | "dots" | "leaves" | "strips" | "halves" | "chunks";

interface Look {
  shape: Shape;
  color: string;
  inner: string;
}

const look = (shape: Shape, color: string, inner: string): Look => ({ shape, color, inner });

/** How each food is drawn. Foods that would not be seen in a dish are left out. */
export const LOOKS: Record<string, Look> = {
  egg: look("halves", "#fbf7ee", "#f09a1c"),
  chicken: look("strips", "#d9a066", "#8a4d1f"),
  "chicken-legs": look("strips", "#c98343", "#8a4d1f"),
  beef: look("chunks", "#8b4a31", "#6d3521"),
  "minced-beef": look("chunks", "#7b3f28", "#5e2d1b"),
  sausage: look("strips", "#c9573c", "#9e3c26"),
  trout: look("strips", "#e8a58c", "#c77a5f"),
  tuna: look("chunks", "#dcb096", "#bd8a6d"),
  chickpeas: look("dots", "#d9a85c", "#b98439"),
  "red-beans": look("dots", "#7e2a24", "#5c1c18"),
  "white-beans": look("dots", "#f1e6cf", "#d5c39c"),
  "red-lentils": look("dots", "#e2803c", "#bf6426"),
  olives: look("rounds", "#4a4a2c", "#7a7b4a"),
  tomato: look("rounds", "#c8210f", "#ee6a4c"),
  "cherry-tomato": look("rounds", "#c8210f", "#ee6a4c"),
  "canned-tomato": look("chunks", "#d0361f", "#a92814"),
  cucumber: look("rounds", "#3c7a2a", "#d3e9ae"),
  "bell-pepper": look("strips", "#d43a22", "#a82813"),
  eggplant: look("rounds", "#4b2a55", "#e9dfc0"),
  mushrooms: look("halves", "#e8dcc8", "#b79c7c"),
  onion: look("rounds", "#b98ab0", "#f7eef5"),
  carrot: look("rounds", "#e07a1f", "#f4a052"),
  potato: look("chunks", "#ecc56c", "#d3a443"),
  pumpkin: look("chunks", "#ec8a22", "#cb6d10"),
  spinach: look("leaves", "#3a7426", "#8fbf6a"),
  lettuce: look("leaves", "#7fb344", "#cfe6a0"),
  basil: look("leaves", "#4b9329", "#a9d272"),
  coriander: look("leaves", "#4f9a35", "#a9d272"),
  parsley: look("leaves", "#3f8a2c", "#9acb6a"),
  dill: look("leaves", "#5f9d3f", "#b4d88a"),
  lemon: look("rounds", "#f2c21c", "#fdf0a8"),
  apple: look("halves", "#c9382b", "#f8efcf"),
  banana: look("rounds", "#f0d267", "#fbf0bd"),
  walnuts: look("chunks", "#b27d45", "#8a5a2b"),
  feta: look("chunks", "#fdfbf5", "#e4dcc9"),
  "imeretian-cheese": look("chunks", "#fbf3d8", "#e6d6a4"),
  parmesan: look("chunks", "#f3dc98", "#dbbb63"),
  butter: look("chunks", "#f7dd7d", "#e5c14c"),
  bread: look("chunks", "#d79d58", "#f4e0ba"),
  "burger-bun": look("halves", "#cf8d44", "#f3ddb0"),
  "hot-dog-bun": look("strips", "#d79d58", "#b8783a"),
  "dark-chocolate": look("chunks", "#4a2817", "#2f170b"),
  bacon: look("strips", "#c4503f", "#f3d3c0"),
  raisins: look("dots", "#4a2a2e", "#6b4046"),
  "green-peas": look("dots", "#7fae3c", "#5f8c28"),
  corn: look("dots", "#f2c53a", "#dba61f"),
  mozzarella: look("halves", "#fdfcf7", "#efe9da"),
  sulguni: look("chunks", "#fbf4dc", "#e6d9b0"),
  salmon: look("strips", "#ef8a62", "#fbd0ba"),
  broccoli: look("dots", "#4f8f3a", "#39702a"),
  zucchini: look("rounds", "#4f8a35", "#e6efc2"),
  beetroot: look("rounds", "#7c1f3f", "#a8335a"),
  avocado: look("halves", "#5c7f33", "#7a4b28"),
};

/** What is inside the jar or carton, for food that has no shape of its own. */
export const JARS: Record<string, string> = {
  yogurt: "#fbf8f0", honey: "#e9a21f", "tomato-paste": "#c23a22", milk: "#fdfdfb", "sour-cream": "#fbf8f0", cream: "#fdf8ea",
  "grape-juice": "#6b2448", mayonnaise: "#f7edc4", ketchup: "#c4281a", mustard: "#d9a520", tahini: "#d8bd8a", "soy-sauce": "#3a1f14",
  "olive-oil": "#b7b13a", "sunflower-oil": "#f0cc4a", cocoa: "#5a3320", "cottage-cheese": "#fdfbf3",
};

/** The colour that fills the bowl: the first match wins. */
export const BASES: [ingredientId: string, color: string][] = [
  ["dark-chocolate", "#7a4a2d"],
  ["tomato-paste", "#c85a38"],
  ["rice", "#f3e9cf"],
  ["pasta", "#efcf86"],
  ["buckwheat", "#a87a4c"],
  ["oats", "#ead9b4"],
  ["grape-juice", "#6b2448"],
  ["pumpkin", "#f0a24a"],
  ["red-lentils", "#e59a55"],
  ["yogurt", "#fbf8f0"],
  ["red-beans", "#8f4a38"],
  ["flour", "#efdfbb"],
  ["lettuce", "#dbe8b8"],
  ["spinach", "#cfdcb0"],
  ["tomato", "#e9c9a0"],
];
