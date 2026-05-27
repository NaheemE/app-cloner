const IGNORE_LIST = [
  '.git',
  'node_modules',
  '.DS_Store',
  'build',
  '.gradle',
  'Pods',
  'Podfile.lock',
  'yarn.lock',
  'package-lock.json',
  '.bundle',
  'apk',
  'aab',
  'prajasakti.keystore',
  'scripts',
];

const TEXT_EXTENSIONS = new Set([
  '.js',
  '.ts',
  '.tsx',
  '.json',
  '.xml',
  '.gradle',
  '.plist',
  '.pbxproj',
  '.java',
  '.kt',
  '.html',
  '.strings',
  '.pro',
  '.cfg',
  '.env',
  '.stringsdict',
  '.svg', // SVG is XML text; content replacements apply, but filename renaming is skipped
  '.swift',
  '.h',
  '.m',
  '.mm',
  '.cpp',
  '.storyboard',
  '.xcscheme',
  '.xcworkspacedata',
  '.entitlements',
  '.patch',
]);

const TEXT_FILENAMES = new Set([
  'Podfile',
  'Gemfile',
  'xcode.env',
  '.xcode.env',
  '.xcode.env.local',
]);

// Extensions whose files should NOT be renamed (filenames are kept as-is)
const ASSET_EXTENSIONS = new Set([
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.ttf',
  '.otf',
]);

export { IGNORE_LIST, TEXT_EXTENSIONS, TEXT_FILENAMES, ASSET_EXTENSIONS };
