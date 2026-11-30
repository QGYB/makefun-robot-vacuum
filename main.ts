const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const bio = 'Swipe right if you’re over your ex. I ate their sock and have been dragging it around the apartment for three days, so one of us should be.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), bio, 'utf8');
