// SPDX-License-Identifier: MIT
// Fridge Raid Breakfast entry.
// Writes one 10-minute, high-protein student breakfast recipe
// to /output/entry.txt for the house judge to compare.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `The 10-Minute Sunrise Scramble
Serves 1 · Ready in 10 minutes · ~30 g protein

You need:
- 2 eggs
- 1 slice of bread
- 100 g Greek yogurt
- 40 g frozen spinach (a small handful)
- 20 g grated cheese
- 1 tsp butter or oil
- Salt, black pepper and a pinch of chilli flakes

1. Melt the butter in a pan over medium heat and put the bread in the toaster.
2. Tip in the spinach and cook for 1 minute until wilted and the water has gone.
3. Beat the eggs with a pinch of salt and pepper, pour into the pan and stir gently for about 2 minutes until almost set.
4. Stir in the cheese, take the pan off the heat and let the egg finish in the pan's warmth.
5. Pile the scramble onto the toast, spoon the yogurt alongside and scatter chilli flakes over the top.
6. Eat straight away, while the toast is still crisp.

No toaster? Fry the bread in the same pan before step 1.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
