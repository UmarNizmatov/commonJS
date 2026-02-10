const chalk = require('chalk');
console.log(chalk.blue('Hello world!'));
console.log(chalk.red('This is a red message.'));
console.log(chalk.green('This is a green message.'));
console.log(chalk.green.bgGray('This is a green message.'));
console.log(chalk.green.bgGray.bold('This is a green message.'));
console.log(chalk.green.bgGray.bold.italic('This is a green message.'));
console.log(chalk.green.bold.italic.underline('This is a green message.'));