#!/usr/bin/env node

import { readFileSync, writeFileSync, cpSync } from 'fs';
import { join, basename, dirname } from 'path';
import { mkdirSync } from 'fs';
import { existsSync } from 'fs';

const DEFAULT_OUTPUT_DIR = 'out';
const GAME_SOURCE_DIR = 'game';
const SCREENSHOT_SOURCE_DIR = 'screenshots';

function validateRequiredFiles(): void {
  const required = [GAME_SOURCE_DIR, SCREENSHOT_SOURCE_DIR, 'shots.json'];
  for (const file of required) {
    if (!existsSync(file)) {
      console.error(`Error: Required file/directory not found: ${file}`);
      process.exit(1);
    }
  }
  console.log('All required files exist.');
}

function main() {
  validateRequiredFiles();

  const args = process.argv.slice(2);
  let outputDir = DEFAULT_OUTPUT_DIR;
  if (args.length > 0 && !args[0].startsWith('-')) {
    outputDir = args[0];
  }

  const gameDest = `${outputDir}/game`;
  const screenshotsDest = `${outputDir}/screenshots`;
  const dossierPath = join(outputDir, 'dossier.json');

  console.log(`Copying game/ and screenshots/ to ${outputDir}/...`);

  cpSync(GAME_SOURCE_DIR, gameDest, { recursive: true });
  cpSync(SCREENSHOT_SOURCE_DIR, screenshotsDest, { recursive: true });

  console.log('Copying dossier.json...');
  const shotsPath = 'shots.json';
  const shots = JSON.parse(readFileSync(shotsPath, 'utf-8'));
  const dossier = {
    name: 'Best Flight Game',
    description: 'A browser-based flight game',
    entryName: 'best-flight-game-20261219-1200',
    shots: shots,
  };
  writeFileSync(dossierPath, JSON.stringify(dossier, null, 2));
  console.log(`Wrote ${dossierPath}`);
}

main();
