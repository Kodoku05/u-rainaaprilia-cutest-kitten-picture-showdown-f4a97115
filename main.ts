import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryDirectory = dirname(fileURLToPath(import.meta.url));
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const image = readFileSync(join(repositoryDirectory, 'kitten.jpg'));

// Validate before creating output so an oversized replacement fails clearly.
if (image.length === 0 || image.length > 1_048_576) {
  throw new Error(`kitten.jpg must contain 1–1,048,576 bytes; found ${image.length}.`);
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.png'), image);
