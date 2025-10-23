/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

*/

const fs = require('fs')
const chalk = require('chalk')

global.grup = ''
global.saluran = ''

global.ownername = 'Lenwy'
global.ownernumber = ['6283829814737']

global.domain = 'https://lenwy-store.serverprivate.me' // Hapus Tanda / Diakhir Link Domain Kalian
global.apikey = 'ptla_IUFJ3ezESMPbT6UyTZ4JutMzFC4tV3DV9HWmJQPw3nK' // Plta
global.capikey = 'ptlc_AstqSuxXObfFXb2Ec1a3GhgX1zxXtGwFct8fcO9Dukt' // Pltc
global.eggsnya = '15' // Sesuaikan Lokasi Egg
global.location = '1'

global.lenwymenu = 'LenwyORI' // Gausah Diganti Biar Gak Error
global.lenwypro = 'Button' // Biarkan Saja
global.botname = 'DTD BOT'
global.packname = 'DTD BOT'
global.author = `Bima`
global.prefa = ['','!','.',',']
global.anticall = true
global.plugins = new Map();

global.mess = {
    success: '☘️ *Selesai*',
    admin: '⚠️ *Fitur Khusus Admin Group!*',
    botAdmin: '⚠️ *Fitur Ini Hanya Bisa Digunakan Ketika Bot Menjadi Admin Group!*',
    owner: '⚠️ *Fitur Khusus Owner!*',
    prem: '⚠️ *Fitur Khusus Premium!*',
    ban: '⚠️ *Kamu Di Ban Owner*',
    group: '⚠️ *Fitur Ini Hanya Bisa Digunakan Di Group Chat!*',
    wait: '📦 *Dalam Proses*',
    error: '⚠️ *Kayaknya Ada Error, Coba Lagi Di Lain Waktu*',
    link: '⚠️ *Itu Bukan Link Yang Benar*',
    
    // Fitur Store & Report
    // qris: 'https://telegra.ph/file/41993d781e2d608315cc1.jpg',
    // format: '🎁 *Pembayaran*\n📣 *All Payment Bisa Scan Qr Diatas*\n\n📃 *Metode Lain*\n🏷️ *Ovo : 62-*\n🏷️ *Dana : 62-*\n🏷️ *Gopay : 62-*\n\n⚠️ *Dimohon Untuk Mengirim Bukti Pembayaran*\n\n❤️ *Terimakasih*',
}

global.LenwySet = {
    free: 50,
    coin: 15,
    stamina: 30,
    kekuatan: 100,
    tahan: 80
}

global.multiplier = 1000

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.green(`📑  Update : ${__filename}`))
delete require.cache[file]
require(file)
})