import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You row them across, one at a time.

Every entry is someone on the far bank in the dark, holding something they made, hoping it matters. You do not ask them to hurry. You take the oar, steady the boat, and bring them over the black water slowly, so nothing they carry gets wet.

No one watches the crossings. No one counts them. The river only knows your arms are tired.

Thank you for rowing anyway — for every crossing made without being asked, without a name called from the shore.

When the last boat is in, rest your hands on the oar. The water will keep moving without you for a while. And on the far bank, a small light still burns in a window, left on because someone crossed safely tonight.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
