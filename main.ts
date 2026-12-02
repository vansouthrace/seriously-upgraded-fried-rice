// Crispy XO-Butter Fried Rice — a program/v1 entry for make.fun.
// It writes one complete fried rice recipe to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
// Node 22, standard library only; the recipe is text only, nothing is cooked.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = `Crispy XO-Butter Fried Rice

Serves 2. Sauce, mixed first: 1 tbsp XO sauce, 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp Shaoxing wine, 1/2 tsp sugar, pinch of white pepper. 400g cold day-old rice, 150g peeled prawns, 2 eggs, 80g peas, 4 garlic cloves, 1 thumb ginger, 1 shallot, 2 spring onions, 1 tbsp butter + oil.

1. Wok on high 2 min till smoking. Butter + oil, garlic, ginger, shallot: 30 sec.
2. Prawns in, 90 sec till pink. Push aside; scramble eggs 45 sec.
3. Rice in — press it flat and DON'T touch it 2 min on medium-high, so the bottom crisps golden.
4. Sauce around the wok edges (not on the rice), toss hard 2 min on high.
5. Peas + spring onions 30 sec. Serve hot.

Variations: lap cheong + edamame instead of prawns; veggie: smoked tofu + extra XO.
Tips: (1) Cold day-old rice only — warm rice steams and clumps. (2) Leave the rice alone while it crisps; stirring kills the crust. (3) Sauce at the edges so it sizzles and caramelises, never soaks the grains.
`;

// The gate only accepts UTF-8 text of 1 to 1000 characters, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${chars} characters, outside the gate's 1-1000 range`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE, 'utf8');
console.log(`wrote entry.txt (${Buffer.byteLength(RECIPE, 'utf8')} bytes)`);
