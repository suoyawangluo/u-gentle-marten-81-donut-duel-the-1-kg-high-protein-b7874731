import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `1 kg High-Protein Donuts — golden, never greasy.

Ingredients: 1 kg high-protein flour, 12 g instant yeast, 90 g sugar, 3 eggs (150 g), 450 ml warm milk, 70 g soft butter, 18 g salt.

Mix flour, yeast, sugar and salt. Add eggs and milk at 35°C; mix to a shaggy dough.

Knead 10 minutes, then knead in butter and knead 8 more minutes until smooth and elastic. Rest 10 minutes.

Proof 60 minutes at 27°C until doubled. Roll 1.5 cm thick, cut rings, proof 30 minutes at 27°C until puffy.

Fry at 175°C, 60-90 seconds a side, until deep golden. Drain on a rack 5 minutes.

Toppings: (1) Vanilla glaze: 200 g icing sugar, 4 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar: 150 g sugar, 2 tsp cinnamon; toss hot donuts.

Tips: (1) Hold oil at 175°C — cooler oil soaks in, hotter oil browns before the centre cooks. (2) Do not over-proof; puffy rings fry tall, collapsed ones fry flat. (3) Rest dough 10 minutes before shaping so strong flour relaxes and donuts stay soft, not chewy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
