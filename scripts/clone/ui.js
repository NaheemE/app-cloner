import chalk from 'chalk';
import ora from 'ora';

let TOTAL_STEPS = 7;
let currentStep = 0;

function setTotalSteps(count) {
  TOTAL_STEPS = count;
}

function printBanner() {
  console.log('');
  console.log(chalk.cyan('  ╔══════════════════════════════════════════════╗'));
  console.log(
    chalk.cyan('  ║') +
      '   🚀  ' +
      chalk.bold.white('React Native App Cloner') +
      '              ' +
      chalk.cyan('  ║'),
  );
  console.log(chalk.cyan('  ╚══════════════════════════════════════════════╝'));
  console.log('');
}

function styledPrompt(label, hint) {
  const prefix = chalk.green('  ? ');
  const labelStr = chalk.bold(label);
  const hintStr = hint ? chalk.dim(` (${hint})`) : '';
  return prefix + labelStr + hintStr + chalk.dim(': ');
}

function colorSwatch(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
    return '';
  }
  return ' ' + chalk.hex(hex)('██');
}

function printConfigSummary(rows) {
  const rule = chalk.dim('  ' + '─'.repeat(48));
  console.log('');
  console.log(rule);
  console.log('    ' + chalk.bold.cyan('Configuration Summary'));
  console.log(rule);
  for (const { label, value, extra } of rows) {
    console.log('    ' + chalk.dim(label.padEnd(18)) + chalk.bold.white(value) + (extra || ''));
  }
  console.log(rule);
  console.log('');
}

function printCompleteBanner(safeDirName) {
  console.log('');
  console.log(chalk.green('  ╔══════════════════════════════════════════════╗'));
  console.log(
    chalk.green('  ║') +
      '   🎉  ' +
      chalk.bold.white('Clone Complete!') +
      '                      ' +
      chalk.green('  ║'),
  );
  console.log(chalk.green('  ╚══════════════════════════════════════════════╝'));
  console.log('');
  console.log('  ' + chalk.bold('Next steps:'));
  console.log('');
  console.log(chalk.dim('    $ ') + chalk.white(`cd ../${safeDirName}`));
  console.log(chalk.dim('    $ ') + chalk.white('npx pod-install'));
  console.log('');
  console.log('  ' + chalk.yellow.bold('⚠️  Social Login Configuration Reminder:'));
  console.log('     Please update credentials and client config files in the cloned project:');
  console.log('');
}

/**
 * Handles executing a synchronous or asynchronous operation wrapped in an ora spinner
 * with automated step numbering, timer tracking, and custom option support (e.g. lenient error states).
 */
function handleStep(description, fn, isAsync = false, options = {}) {
  currentStep++;
  const prefix = chalk.dim(`[${currentStep}/${TOTAL_STEPS}]`);

  const spinner = ora({
    text: `${prefix} ${description}`,
    color: 'cyan',
    indent: 2,
  }).start();

  const start = Date.now();

  const handleSuccess = () => {
    const time = chalk.dim(` (${((Date.now() - start) / 1000).toFixed(1)}s)`);
    spinner.succeed(`${prefix} ${description}${time}`);
  };

  const handleFailure = (err) => {
    const time = chalk.dim(` (${((Date.now() - start) / 1000).toFixed(1)}s)`);
    if (options.lenient) {
      spinner.warn(`${prefix} ${chalk.yellow(description + ' had warnings')}${time}`);
    } else {
      spinner.fail(`${prefix} ${chalk.red(description + ' — failed')}`);
      throw err;
    }
  };

  if (isAsync) {
    return fn().then(handleSuccess).catch(handleFailure);
  } else {
    try {
      fn();
      handleSuccess();
    } catch (err) {
      handleFailure(err);
    }
  }
}

const runStep = (desc, fn, options) => handleStep(desc, fn, false, options);
const runStepAsync = (desc, fn, options) => handleStep(desc, fn, true, options);

export {
  printBanner,
  styledPrompt,
  colorSwatch,
  printConfigSummary,
  printCompleteBanner,
  runStep,
  runStepAsync,
  setTotalSteps,
};
