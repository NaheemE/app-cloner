import fs from 'fs';
import path from 'path';
import { Jimp } from 'jimp';
import { IGNORE_LIST, TEXT_EXTENSIONS, TEXT_FILENAMES, ASSET_EXTENSIONS } from './constants.js';

function shouldIgnore(name) {
  return IGNORE_LIST.includes(name);
}

// Async version of copyFolderRecursive — yields to the event loop between
// file operations so ora spinners can animate during the copy.
async function copyFolderRecursiveAsync(source, target) {
  const stats = await fs.promises.stat(source);
  const name = path.basename(source);

  if (shouldIgnore(name)) {
    return;
  }

  if (stats.isDirectory()) {
    await fs.promises.mkdir(target, { recursive: true });
    const files = await fs.promises.readdir(source);
    for (const file of files) {
      await copyFolderRecursiveAsync(path.join(source, file), path.join(target, file));
    }
  } else {
    await fs.promises.copyFile(source, target);
  }
}

function removeEmptyDirsUpTo(dirPath, stopPath) {
  if (dirPath === stopPath) return;
  if (!fs.existsSync(dirPath)) return;

  const files = fs.readdirSync(dirPath);
  if (files.length === 0) {
    fs.rmdirSync(dirPath);
    removeEmptyDirsUpTo(path.dirname(dirPath), stopPath);
  }
}

function replaceStringsInFile(filePath, replacements) {
  const ext = path.extname(filePath);
  const basename = path.basename(filePath);

  const isTextFile = TEXT_EXTENSIONS.has(ext) || TEXT_FILENAMES.has(basename);

  if (!isTextFile) {
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let hasChanges = false;

  for (const [search, replace] of Object.entries(replacements)) {
    let finalReplace = replace;
    // Special handling for Xcode project configuration file: if replacing the display name
    // (which may contain spaces), wrap the replacement value in double quotes.
    if (ext === '.pbxproj' && search === 'Prajasakti') {
      finalReplace = `"${replace}"`;
    }

    if (content.includes(search)) {
      content = content.split(search).join(finalReplace);
      hasChanges = true;
    }
  }

  if (hasChanges) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

function processReplacementsInFolder(dirPath, replacements) {
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      processReplacementsInFolder(fullPath, replacements);
    } else {
      replaceStringsInFile(fullPath, replacements);
    }
  }
}

// Recursively renames files and folders matching old casings to new casings.
// renamePairs: array of [oldString, newString] tuples applied in order.
function renameFilesAndFoldersRecursively(dirPath, renamePairs) {
  // Skip android java source folder — handled separately in Milestone 4
  if (dirPath.includes(path.join('android', 'app', 'src')) && dirPath.includes('java')) {
    return;
  }

  if (!fs.existsSync(dirPath)) return;

  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      // Recurse first (depth-first) to rename contents before the directory itself
      renameFilesAndFoldersRecursively(fullPath, renamePairs);
    }

    // Skip renaming asset files
    const ext = path.extname(file).toLowerCase();
    if (ASSET_EXTENSIONS.has(ext)) {
      continue;
    }

    let newName = file;
    for (const [oldStr, newStr] of renamePairs) {
      if (newName.includes(oldStr)) {
        newName = newName.split(oldStr).join(newStr);
      }
    }

    if (newName !== file) {
      const newFullPath = path.join(dirPath, newName);
      fs.renameSync(fullPath, newFullPath);
    }
  }
}

async function generateAppIcons(sourcePath, targetAppPath, newPascalName) {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source image not found at ${sourcePath}`);
  }

  const image = await Jimp.read(sourcePath);

  // ─── 1. Generate Android Mipmaps ───
  const androidResPath = path.join(targetAppPath, 'android', 'app', 'src', 'main', 'res');
  const androidMipmaps = [
    { dir: 'mipmap-mdpi', size: 48, fgSize: 108 },
    { dir: 'mipmap-hdpi', size: 72, fgSize: 162 },
    { dir: 'mipmap-xhdpi', size: 96, fgSize: 216 },
    { dir: 'mipmap-xxhdpi', size: 144, fgSize: 324 },
    { dir: 'mipmap-xxxhdpi', size: 192, fgSize: 432 },
  ];

  for (const { dir, size, fgSize } of androidMipmaps) {
    const destDir = path.join(androidResPath, dir);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }

    // Generate square launcher icon
    const square = image.clone().resize({ w: size, h: size });
    await square.write(path.join(destDir, 'ic_launcher.png'));

    // Generate rounded launcher icon
    const rounded = image.clone().resize({ w: size, h: size });
    await rounded.write(path.join(destDir, 'ic_launcher_round.png'));

    // Generate adaptive launcher foreground icon if the file exists in the template
    if (fs.existsSync(path.join(destDir, 'ic_launcher_foreground.png'))) {
      const foreground = image.clone().resize({ w: fgSize, h: fgSize });
      await foreground.write(path.join(destDir, 'ic_launcher_foreground.png'));
    }
  }

  // ─── 2. Generate iOS AppIconset ───
  const iosAppIconPath = path.join(
    targetAppPath,
    'ios',
    newPascalName,
    'Images.xcassets',
    'AppIcon.appiconset',
  );
  const iosIcons = [
    { file: 'Icon-App-20x20@2x.png', size: 40 },
    { file: 'Icon-App-20x20@3x.png', size: 60 },
    { file: 'Icon-App-29x29@2x.png', size: 58 },
    { file: 'Icon-App-29x29@3x.png', size: 87 },
    { file: 'Icon-App-76x76@1x.png', size: 76 },
    { file: '114.png', size: 114 },
    { file: 'Icon-App-40x40@2x.png', size: 80 },
    { file: 'Icon-App-40x40@3x.png', size: 120 },
    { file: 'Icon-App-60x60@2x.png', size: 120 },
    { file: 'Icon-App-60x60@3x.png', size: 180 },
    { file: '128.png', size: 128 },
    { file: 'icon-ios-64x64@3x.png', size: 192 },
    { file: 'icon-ios-68x68@2x.png', size: 136 },
    { file: '152.png', size: 152 },
    { file: '167.png', size: 167 },
    { file: '1024.png', size: 1024 },
  ];

  if (fs.existsSync(iosAppIconPath)) {
    for (const { file, size } of iosIcons) {
      const destFile = path.join(iosAppIconPath, file);
      const resized = image.clone().resize({ w: size, h: size });
      await resized.write(destFile);
    }
  }
}

export {
  copyFolderRecursiveAsync,
  removeEmptyDirsUpTo,
  replaceStringsInFile,
  processReplacementsInFolder,
  renameFilesAndFoldersRecursively,
  generateAppIcons,
};
