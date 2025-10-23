/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

  Mohon Untuk Tidak Menghapus Watermark Di Dalam Kode Ini

*/

const chalk = require("chalk");
const figlet = require("figlet");

const terminalWidth = process.stdout.columns;
const maxWidth = Math.min(terminalWidth, 50);

// Tipe Bot Lenwy
global.whatsapp = true; // Ubah Menjadi True Untuk Mengaktifkan Tipe Bot
global.telegram = false; // Ubah Menjadi False Untuk Menonaktifkan Tipe Bot

(async () => {
    try {
        if (global.whatsapp) {
            console.log(chalk.green.bold("\n🎁  Menjalankan DTD Bot WhatsApp"));
            require('./WhatsApp/index.js');
        } else {
            console.log(chalk.red.bold("\n❌  Bot WhatsApp Dinonaktifkan "));
        }

        if (global.telegram) {
            console.log(chalk.green.bold("\n🎁  Menjalankan Lenwy Bot Telegram"));
            require('./Telegram/lenwy.js');
        } else {
            console.log(chalk.red.bold("\n❌  Bot Telegram Dinonaktifkan Di LenwySet.js\n"));
        }

console.log(chalk.blue.bold(figlet.textSync("...", {
    font: 'ANSI Shadow',
    horizontalLayout: 'default',
    verticalLayout: 'default',
    width: maxWidth,
    whitespaceBreak: false
})));

console.log(chalk.white.bold(`${chalk.green.bold("📃  Informasi :")}         

${chalk.green.bold("....")}\n`));

    } catch (err) {
        console.error(chalk.red.bold("\n⚠️  Terjadi Kesalahan : " + err.message + "\n"));
    }
})();