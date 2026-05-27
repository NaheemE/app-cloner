import readline from 'readline';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import chalk from 'chalk';
import { Jimp } from 'jimp';

import { ASSET_EXTENSIONS } from './clone/constants.js';
import {
  printBanner,
  styledPrompt,
  colorSwatch,
  printConfigSummary,
  printCompleteBanner,
  runStep,
  runStepAsync,
  setTotalSteps,
} from './clone/ui.js';
import {
  copyFolderRecursiveAsync,
  processReplacementsInFolder,
  renameFilesAndFoldersRecursively,
  removeEmptyDirsUpTo,
  generateAppIcons,
} from './clone/file-ops.js';

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ─── Readline Setup ──────────────────────────────────────────────────────────

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const askQuestion = (query) => {
  return new Promise((resolve) => rl.question(query, resolve));
};

// ─── Path Normalizer ─────────────────────────────────────────────────────────

function normalizePath(inputPath) {
  if (!inputPath) return '';
  let cleaned = inputPath.trim();

  // Remove wrapping single/double quotes added by drag-and-drop
  if (
    (cleaned.startsWith("'") && cleaned.endsWith("'")) ||
    (cleaned.startsWith('"') && cleaned.endsWith('"'))
  ) {
    cleaned = cleaned.slice(1, -1);
  }

  // Resolve escaped spaces (e.g. "my\ folder" -> "my folder")
  cleaned = cleaned.replace(/\\ /g, ' ');

  // Resolve tilde home folder (e.g. "~/Downloads" -> "/Users/username/Downloads")
  if (cleaned.startsWith('~/')) {
    cleaned = path.join(process.env.HOME || process.env.USERPROFILE, cleaned.slice(2));
  }

  return cleaned;
}

// ─── PNG Path Prompt & Validator ─────────────────────────────────────────────

async function promptPngPath(labelText, hintText, validationFn) {
  while (true) {
    const rawInput = await askQuestion(styledPrompt(labelText, hintText));
    if (!rawInput) {
      return '';
    }
    const parsed = normalizePath(rawInput);
    if (!parsed.toLowerCase().endsWith('.png')) {
      console.log('    ' + chalk.red(`✖ Error: ${labelText} must be a PNG file (.png)!`));
      console.log('');
      continue;
    }
    if (!fs.existsSync(parsed)) {
      console.log('    ' + chalk.red('✖ Error: File does not exist at path!'));
      console.log('    ' + chalk.dim(parsed));
      console.log('');
      continue;
    }
    if (validationFn) {
      const isValid = await validationFn(parsed);
      if (!isValid) {
        continue;
      }
    }
    return parsed;
  }
}

// ─── CLI Command Runner ──────────────────────────────────────────────────────

function executeCommand(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const proc = spawn(command, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(' ')} exited with code ${code}`));
    });
    proc.on('error', reject);
  });
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  printBanner();

  // ── Collect user inputs ──
  const appName = await askQuestion(styledPrompt('App Name', 'e.g. Alpha News'));
  const androidPackageName = await askQuestion(
    styledPrompt('Android Package', 'e.g. com.alphanews.app'),
  );

  let iosBundleId = await askQuestion(
    styledPrompt('iOS Bundle ID', 'Enter to use Android package'),
  );
  if (!iosBundleId) {
    iosBundleId = androidPackageName;
  }

  const primaryColor = await askQuestion(styledPrompt('Primary Color', 'hex e.g. #E50914'));

  // ── Collect optional custom App Icon ──
  const logoPath = await promptPngPath(
    'Custom App Icon',
    'Drag & drop a 1024x1024 PNG, or press Enter to skip',
    async (parsed) => {
      try {
        const testImg = await Jimp.read(parsed);
        const width = testImg.bitmap.width;
        const height = testImg.bitmap.height;
        if (width !== 1024 || height !== 1024) {
          console.log(
            '    ' +
              chalk.red(
                `✖ Error: App Icon must be exactly 1024x1024 pixels! Received: ${width}x${height}`,
              ),
          );
          console.log('');
          return false;
        }
        return true;
      } catch (err) {
        console.log('    ' + chalk.red('✖ Error: Failed to read or parse the PNG file!'));
        console.log('    ' + chalk.dim(err.message));
        console.log('');
        return false;
      }
    },
  );

  // ── Collect optional custom Splash Screen ──
  const splashPath = await promptPngPath(
    'Custom Splash Logo',
    'Drag & drop PNG, or press Enter to skip',
  );
  let splashColor = '';

  if (splashPath) {
    while (true) {
      const rawColor = await askQuestion(
        styledPrompt('Splash Background Color', 'hex e.g. #FFFFFF, or Enter to use Primary Color'),
      );
      if (!rawColor) {
        console.log('    ' + chalk.blue('ℹ Info: Using Primary Color for splash background.'));
        console.log('');
        splashColor = primaryColor || '#0087CD';
        break;
      }
      const cleaned = rawColor.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(cleaned)) {
        console.log(
          '    ' +
            chalk.red(
              '✖ Error: Splash Background Color must be a valid 6-character hex (e.g. #E50914)!',
            ),
        );
        console.log('');
        continue;
      }
      splashColor = cleaned;
      break;
    }
  }

  // ── Validate required fields ──
  if (!appName || !androidPackageName) {
    console.log('');
    console.log(chalk.red('  ✖ Error: App Name and Android Package Name are required!'));
    console.log('');
    rl.close();
    return;
  }

  // ── Derive name casings ──
  const oldPascal = 'PrajaSakti';
  const oldCamel = 'prajaSakti';
  const oldLower = 'prajasakti';

  const newPascal = appName.replace(/[^a-zA-Z0-9]/g, '');
  const newCamel = newPascal.charAt(0).toLowerCase() + newPascal.slice(1);
  const newLower = newPascal.toLowerCase();

  const masterAppPath = path.join(__dirname, '..');
  const safeDirName = appName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .concat('-app');
  const targetAppPath = path.join(masterAppPath, '..', safeDirName);

  // ── Check if target folder already exists ──
  const folderExists = fs.existsSync(targetAppPath);

  // ── Display configuration summary ──
  printConfigSummary([
    { label: 'App Name', value: appName },
    { label: 'Android Pkg', value: androidPackageName },
    { label: 'iOS Bundle', value: iosBundleId },
    {
      label: 'Primary Color',
      value: primaryColor || chalk.dim('default (#0087CD)'),
      extra: colorSwatch(primaryColor),
    },
    {
      label: 'Custom Icon',
      value: logoPath ? path.basename(logoPath) : chalk.dim('skipped (default)'),
      extra: logoPath ? chalk.dim(` (${logoPath})`) : '',
    },
    {
      label: 'Splash Logo',
      value: splashPath ? path.basename(splashPath) : chalk.dim('skipped (default)'),
      extra: splashPath ? chalk.dim(` (${splashPath})`) : '',
    },
    {
      label: 'Splash Color',
      value: splashColor || chalk.dim('default (Primary Color)'),
      extra: splashColor ? colorSwatch(splashColor) : '',
    },
    { label: 'Output Folder', value: `../${safeDirName}` },
  ]);

  if (folderExists) {
    console.log(
      chalk.yellow(`  ⚠  Folder "${safeDirName}" already exists and will be overwritten.`),
    );
    console.log('');
  }

  // ── Ask for confirmation ──
  const confirmPrompt = folderExists
    ? chalk.yellow('  ? ') + chalk.bold('Overwrite and proceed?') + chalk.dim(' (y/N): ')
    : chalk.green('  ? ') + chalk.bold('Proceed with cloning?') + chalk.dim(' (Y/n): ');

  const confirm = await askQuestion(confirmPrompt);

  if (folderExists && confirm.toLowerCase() !== 'y') {
    console.log('');
    console.log(chalk.red('  ✖ Cancelled.'));
    console.log('');
    rl.close();
    return;
  }
  if (!folderExists && confirm.toLowerCase() === 'n') {
    console.log('');
    console.log(chalk.red('  ✖ Cancelled.'));
    console.log('');
    rl.close();
    return;
  }

  // Done with user input — close readline before running spinners
  rl.close();
  console.log('');

  let totalSteps = 7;
  if (logoPath) totalSteps++;
  if (splashPath) totalSteps++;
  setTotalSteps(totalSteps);

  // ── Step 1: Copy project files ──
  try {
    await runStepAsync('Copying project files', async () => {
      if (folderExists) {
        await fs.promises.rm(targetAppPath, { recursive: true, force: true });
      }
      await copyFolderRecursiveAsync(masterAppPath, targetAppPath);
    });
  } catch (err) {
    console.error(chalk.red('\n  Error details:'), err.message);
    return;
  }

  // ── Build replacement dictionary ──
  const replacements = {
    // 1. Package identifiers (must be replaced first because they contain substring 'prajasakti')
    'com.prajasakti_mobile': androidPackageName,
    'com.prajasakti.mobile': iosBundleId,

    // 2. Project folder name (for absolute paths in patch files, build configs, etc.)
    'prajasakti-mobile-app': safeDirName,

    // 3. App Name casing replacements
    [oldPascal]: newPascal,
    [oldCamel]: newCamel,
    [oldLower]: newLower,
    Prajasakti: appName, // Match strings.xml and Display names
  };

  if (primaryColor) {
    replacements['#0087CD'] = primaryColor;
  }

  try {
    // ── Step 2: Replace identifiers in all files ──
    runStep('Replacing identifiers in files', () => {
      processReplacementsInFolder(targetAppPath, replacements);
    });

    // ── Step 3: Restore asset references ──
    runStep('Restoring asset references', () => {
      const assetRestores = {};
      const restoreSuffixes = [...ASSET_EXTENSIONS, 'Icon'];
      for (const suffix of restoreSuffixes) {
        assetRestores[newPascal + suffix] = oldPascal + suffix;
        assetRestores[newCamel + suffix] = oldCamel + suffix;
        assetRestores[newLower + suffix] = oldLower + suffix;
      }
      processReplacementsInFolder(targetAppPath, assetRestores);
    });

    // ── Step 4: Rename files & folders ──
    runStep('Renaming files and folders', () => {
      renameFilesAndFoldersRecursively(targetAppPath, [
        [oldPascal, newPascal],
        [oldCamel, newCamel],
        [oldLower, newLower],
      ]);
    });

    // ── Step 5: Restructure Android packages ──
    runStep('Restructuring Android packages', () => {
      const srcDir = path.join(targetAppPath, 'android', 'app', 'src');
      if (!fs.existsSync(srcDir)) {
        return;
      }

      const oldPackageParts = 'com.prajasakti_mobile'.split('.');
      const newPackageParts = androidPackageName.split('.');

      const subdirs = fs.readdirSync(srcDir);
      for (const subdir of subdirs) {
        const javaDir = path.join(srcDir, subdir, 'java');
        if (!fs.existsSync(javaDir)) {
          continue;
        }

        const oldPackageDir = path.join(javaDir, ...oldPackageParts);
        const newPackageDir = path.join(javaDir, ...newPackageParts);

        if (oldPackageDir !== newPackageDir && fs.existsSync(oldPackageDir)) {
          fs.mkdirSync(newPackageDir, { recursive: true });

          const files = fs.readdirSync(oldPackageDir);
          for (const file of files) {
            fs.renameSync(path.join(oldPackageDir, file), path.join(newPackageDir, file));
          }

          fs.rmdirSync(oldPackageDir);
          removeEmptyDirsUpTo(path.dirname(oldPackageDir), javaDir);
        }
      }
    });

    // ── Step 6: Reset version numbers ──
    runStep('Resetting version numbers', () => {
      // Reset package.json version
      const pkgJsonPath = path.join(targetAppPath, 'package.json');
      if (fs.existsSync(pkgJsonPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
        pkg.version = '1.0.0';
        fs.writeFileSync(pkgJsonPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
      }

      // Reset build.gradle versionCode and versionName
      const buildGradlePath = path.join(targetAppPath, 'android', 'app', 'build.gradle');
      if (fs.existsSync(buildGradlePath)) {
        let content = fs.readFileSync(buildGradlePath, 'utf8');
        content = content.replace(/versionCode\s+\d+/, 'versionCode 1');
        content = content.replace(/versionName\s+"[^"]+"/, 'versionName "1.0.0"');
        fs.writeFileSync(buildGradlePath, content, 'utf8');
      }
    });
  } catch (err) {
    console.error(chalk.red('\n  Error details:'), err.message);
    return;
  }

  // ── Step 7: Generate custom app icons (optional) ──
  if (logoPath) {
    try {
      await runStepAsync('Generating custom app icons', async () => {
        await generateAppIcons(logoPath, targetAppPath, newPascal);
      });
    } catch (err) {
      console.error(chalk.red('\n  Error details:'), err.message);
      return;
    }
  }

  // ── Step 7/8: Install dependencies ──
  await runStepAsync(
    'Installing dependencies (yarn install)',
    () => executeCommand('yarn', ['install'], targetAppPath),
    { lenient: true },
  );

  // ── Step 8/9: Generate splash screen assets (optional) ──
  if (splashPath) {
    try {
      await runStepAsync('Generating splash screen assets', () =>
        executeCommand(
          'npx',
          [
            'react-native-bootsplash',
            'generate',
            splashPath,
            '--platforms=android,ios',
            `--background=${splashColor}`,
            '--logo-width=150',
          ],
          targetAppPath,
        ),
      );
    } catch (err) {
      console.error(chalk.red('\n  Error details:'), err.message);
      return;
    }
  }

  // ── All done! ──
  printCompleteBanner(safeDirName);
}

main();
