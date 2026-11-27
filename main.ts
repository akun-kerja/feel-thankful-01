import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You are up before the ovens are warm.

The town is still dark. You measure the flour by hand and knead the dough until it stops fighting you. No one is awake to watch. The bread rises on its own time. You do not rush it.

By morning there are loaves on the shelves, warm enough to steam the window. People tear them open at their tables and never think of the hands that made them.

Thank you for the early hours. For the flour on your sleeves. For the dough under your nails. For every loaf no one thanked you for.

Leave one loaf on the sill tonight, to cool in the dark. Someone passing will smell it, and for a moment the whole street will feel like a kitchen.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
