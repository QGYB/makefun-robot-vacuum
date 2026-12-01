const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const bio = 'Looking for someone to grow old with. I already have a favorite chair: I get stuck under it every night and yell for help.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), bio, 'utf8');
