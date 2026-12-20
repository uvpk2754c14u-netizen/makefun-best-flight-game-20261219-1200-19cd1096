#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const DEFAULT_OUTPUT_DIR = 'out';
const GAME_SOURCE_DIR = 'game';
const SCREENSHOT_SOURCE_DIR = 'screenshots';
const SHOTS_PATH = 'shots.json';

function validateRequiredFiles() {
  const required = [GAME_SOURCE_DIR, SCREENSHOT_SOURCE_DIR, SHOTS_PATH];
  for (const file of required) {
    if (!fs.existsSync(file)) {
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

  const gameDest = path.join(outputDir, 'game');
  const screenshotsDest = path.join(outputDir, 'screenshots');
  const dossierPath = path.join(outputDir, 'dossier.json');

  console.log(`Copying game/ and screenshots/ to ${outputDir}/...`);

  fs.cpSync(GAME_SOURCE_DIR, gameDest, { recursive: true });
  fs.cpSync(SCREENSHOT_SOURCE_DIR, screenshotsDest, { recursive: true });

  console.log('Generating dossier.json...');
  const shots = JSON.parse(fs.readFileSync(SHOTS_PATH, 'utf-8'));
  const dossier = {
    name: 'Best Flight Game',
    description: 'A browser-based flight game',
    entryName: 'best-flight-game-20261219-1200',
    shots: shots,
  };
  fs.writeFileSync(dossierPath, JSON.stringify(dossier, null, 2));
  console.log(`Wrote ${dossierPath}`);
}

main();
