import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: tightened under 1000 chars, listed the frying oil, kept exact
// amounts/times/doneness and the lemongrass-stalk hook.
const text = `Sate Lilit Ayam (Bali)
Chicken moulded onto lemongrass, grilled smoky at the edges: citrusy, warmly spiced, juicy - the stalk perfumes every bite.

Serves 4, makes 12
500 g ground chicken thigh; 100 g grated coconut; 3 tbsp coconut milk; 1 tbsp oil
Bumbu: 6 shallots, 4 garlic cloves, 3 bird's-eye chilies, 2 cm each turmeric and galangal, 1 tsp toasted terasi (shrimp paste), 2 kaffir lime leaves, sliced fine, 1 tsp palm sugar, 1.5 tsp salt, 0.5 tsp white pepper
12 lemongrass stalks; 1 lime, wedged

1. Blend bumbu coarse. Fry in the oil over medium heat 4-5 min, until fragrant and darker; cool 5 min.
2. Mix with chicken, coconut and coconut milk by wet hand for 2 min, until sticky; chill 15 min.
3. Divide into 12; mould about 60 g round the top third of each stalk into a firm 8 cm sausage.
4. Grill over medium-high coals or in a hot pan, turning, 8-10 min, until golden, char-flecked, 74°C inside.
Serve hot with lime, steamed rice and sambal matah, tearing smoky bites off the stalk.`;

if (!text.trim()) throw new Error("entry is blank");
if (text.length > 1000) throw new Error(`entry too long: ${text.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`entry.txt written: ${text.length} chars`);
