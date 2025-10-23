/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6288225464285
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

*/

require('./len.js')
require('../database/WhatsApp/LenwyMenu.js')
const { WA_DEFAULT_EPHEMERAL, getAggregateVotesInPollMessage, downloadMediaMessage, getBusinessProfile, generateWAMessageFromContent, proto, generateWAMessageContent, generateWAMessage, prepareWAMessageMedia, interactiveMessage, downloadContentFromMessage, areJidsSameUser, getContentType } = require("baileys")
const fs = require('fs')
const path = require('path');
const util = require('util')
const chalk = require('chalk')
const os = require('os')
const schedule = require('node-schedule');
const axios = require('axios')
const fsx = require('fs-extra')
const crypto = require('crypto')
const ffmpeg = require('fluent-ffmpeg')
const moment = require('moment-timezone')
const { JSDOM } = require('jsdom')
const { color, bgcolor } = require('../lib/color.js')
const { ssweb } = require('../lib/ssweb.js')
const { quote } = require('../lib/quote.js')
const { Document, Paragraph, TextRun, Packer } = require("docx");
const pdf = require("pdf-parse");
const { createWorker } = require("tesseract.js");
const { uptotelegra } = require('../lib/upload.js')
const { Primbon } = require('scrape-primbon')
const { remini } = require('../lib/remini.js')
const LanguageDetect = require('language-detect');
const { TelegraPh } = require('../lib/uploader.js')
const uploadImage = require('../lib/uploadImage.js')
const primbon = new Primbon()
const hxz = require('hxz-api')
const cheerio = require('cheerio')
const ytdl = require("ytdl-core")
const WebP = require('node-webpmux');
const speed = require('performance-now')
const types = [ 'photo', 'video' ];
const PDFDocument = require('pdfkit')
const getStream = require('get-stream')
const { performance } = require('perf_hooks')
const { exec, spawn, execSync } = require("child_process")
const { mediafireDl } = require('../database/WhatsApp/mediafire.js')
const { smsg, tanggal, getTime, formatp, isUrl, sleep, clockString, runtime, fetchJson, getBuffer, jsonformat, format, parseMention, getRandom, getGroupAdmins } = require('../lib/myfunc.js')
const { FajarNews, BBCNews, metroNews, CNNNews, iNews, KumparanNews, TribunNews, DailyNews, DetikNews, OkezoneNews, CNBCNews, KompasNews, SindoNews, TempoNews, IndozoneNews, AntaraNews, RepublikaNews, VivaNews, KontanNews, MerdekaNews, KomikuSearch, AniPlanetSearch, KomikFoxSearch, KomikStationSearch, MangakuSearch, KiryuuSearch, KissMangaSearch, KlikMangaSearch, PalingMurah, LayarKaca21, AminoApps, Mangatoon, WAModsSearch, Emojis, CoronaInfo, JalanTikusMeme,Cerpen, Quotes, Couples, Darkjokes } = require("dhn-api");
const { addResponList, delResponList, isAlreadyResponList, isAlreadyResponListGroup, sendResponList, updateResponList, getDataResponList } = require('../lib/respon-list.js');
const { addRespons, checkRespons, deleteRespons } = require('../lib/respon.js')
const isToxic = /(ewe|bangsad|mmk|koncol|kontol|k0ntl|k0ntol|kont0l|k0nt0l|kontoI|puki|kojtol|kintil|momok|nigga|ajg|ewean|yatim|anjing|kontol|memek|bangsat|babi|gblk|goblok|goblog|kntl|pepek|ppk|ngentod|ngentd|ngntd|kentod|kntd|bgst|anjg|anj|fuck|hitam|ireng|jawir|gay|asw|ktl|ngentot|ngewe|bokep|bkp|lonte|lont|bh|perawan|prawan|tolol|tlol|itil|tobrut|tobrud|tbrut|tbrud|Telanjang|telanjang|tljang|sexy|sex|Sexy)/i;

// Scrape
const CatboxMoe = require('../scrape/lenwy/CatBox.js')
const traceMoe = require('../scrape/lenwy/trace.js')
const Ai4Chat = require('../scrape/lenwy/Ai4Chat.js')
const AiLenwy = require('../scrape/lenwy/iLenwy.js')
const LenLiga = require('../scrape/lenwy/LenLiga.js')
const LenwySurah = require('../scrape/lenwy/LenSurah.js')
const JadwalSholat = require('../scrape/lenwy/LenJadwal.js')
const LenMP3 = require('../scrape/lenwy/Mp3.js')
const LenGSM = require('../scrape/lenwy/Gsmarena.js')
const Zeroch = require('../scrape/lenwy/Zerochan.js')
const convertToMorse = require('../scrape/lenwy/Morse.js')
const LenIp = require('../scrape/lenwy/Ip.js')
const Obat = require('../scrape/lenwy/Obat.js')
const FFW = require('../scrape/lenwy/FFW.js')
const An1 = require('../scrape/lenwy/An1.js')
const Lenread = require('../scrape/lenwy/caribuku.js')
const RuangMovie = require('../scrape/lenwy/film.js')
const PlayStore = require('../scrape/lenwy/playstore.js')
const Webtoons = require('../scrape/lenwy/webtoons.js')
const Steam = require('../scrape/lenwy/steam.js')
const Guardian = require('../scrape/lenwy/GuardianTales.js')
const WikiMedia = require('../scrape/lenwy/wikimedia.js')
const LirikLagu = require('../scrape/lenwy/lirik.js')
const IMDB = require('../scrape/lenwy/imdb.js')
const LenwyCH = require('../scrape/lenwy/LenCH.js')
const Yimg = require('../scrape/lenwy/yahooimg.js')
const samehadaku = require('../scrape/lenwy/samehada.js')
const cinema = require('../scrape/lenwy/cineplex.js')
const moewalls = require('../scrape/lenwy/moewall.js')
const wManga = require('../scrape/lenwy/westmanga.js')
const { tiktokStalk } = require('../scrape/lenwy/TTStalk.js');
const { Felo } = require('../scrape/lenwy/Felo.js');
const Python = require('../scrape/lenwy/Python.js')
const JavaScript = require('../scrape/lenwy/Javascript.js')
const Lua = require('../scrape/lenwy/Lua.js')
const Html = require('../scrape/lenwy/Html.js')
const Lenphp = require('../scrape/lenwy/Lenphp.js')
const LenwyOchi = require('../scrape/lenwy/Ochinpo.js')
const BratVid = require('../scrape/lenwy/BratVid.js');
const { muslimai } = require('../scrape/lenwy/MuslimAI.js')
const { downloadGram } = require('../scrape/lenwy/Igdl2.js')
const { PinDL } = require('../scrape/lenwy/Pinterest.js')
const ChatRoleplay = require('../scrape/lenwy/Role.js');

// Load Plugins
const loadPlugins = () => {
  console.log(chalk.yellow.bold('Credit : Bima'), chalk.green.bold(`[ Plugin ]`), chalk.white.bold(`🎁  Plugin Loaded`));
  const pluginPath = path.join(__dirname, "Plugins");
  const categories = fs.readdirSync(pluginPath).filter(folder => fs.statSync(path.join(pluginPath, folder)).isDirectory());

  categories.forEach(category => {
      const categoryPath = path.join(pluginPath, category);
      const pluginFiles = fs.readdirSync(categoryPath).filter(file => file.endsWith(".js"));

      pluginFiles.forEach(file => {
          try {
              const plugin = require(`./Plugins/${category}/${file}`);
              if (plugin.command) {
                  global.plugins.set(plugin.command, plugin);
              }
          } catch (error) {
              console.error(`❌ Error loading plugin ${file}:`, error);
          }
      });
  });
};

loadPlugins();

// Membaca Seluruh Database
global.db.data = JSON.parse(fs.readFileSync('./src/WhatsApp/database.json'))
if (global.db.data) global.db.data = {
users: {},
chats: {},
game: {},
database: {},
settings: {},
setting: {},
others: {},
sticker: {},
...(global.db.data || {})
}

let kuismath = db.data.game.math = []
let tebakgambar = db.data.game.tebakgambar = []
let tebakkata = db.data.game.tebakkata = []
let caklontong = db.data.game.lontong = []
let tebakemoji = db.data.game.emoji = []
let caklontong_desk = db.data.game.lontong_desk = []
let tebakkalimat = db.data.game.kalimat = []
let tebaklirik = db.data.game.lirik = []
let tebaktebakan = db.data.game.tebakan = []
let db_respon_list = JSON.parse(fs.readFileSync('./database/WhatsApp/list-message.json'));
let reminders = {};

const yts = require('../scrape/yt-search/dist/yt-search.js')
const { ytSearch } = require('../scrape/yt.js')
const thumb = fs.readFileSync ('./data/WhatsApp/image/Lenwy.jpeg')
const thumbmenu = fs.readFileSync ('./data/WhatsApp/image/ThumbMenu/ThumbMenu.jpg')
const thumball = fs.readFileSync ('./data/WhatsApp/image/ThumbAll/ThumbAll.jpg')
const { antispam } = require('../lib/antispam.js');
const pengguna = JSON.parse(fs.readFileSync('./database/WhatsApp/user.json'))
const owner = JSON.parse(fs.readFileSync('./WhatsApp/premium.json'))
const author = JSON.parse(fs.readFileSync('./WhatsApp/author.json'))
const ntilink = JSON.parse(fs.readFileSync("./lib/antilink.json"))
const chatbot = JSON.parse(fs.readFileSync("./lib/chatbot.json"))
const antidel = JSON.parse(fs.readFileSync("./lib/antidel.json"))
const banned = JSON.parse(fs.readFileSync('./data/WhatsApp/ban/banned.json'))
const imagenya = JSON.parse(fs.readFileSync('./database/WhatsApp/Lenwytesti.json'))

module.exports = lenwy = async (lenwy, m, chatUpdate, store) => {
 try {
var body = ( m.mtype === 'conversation' ? m.message.conversation : m.mtype === 'imageMessage' ? m.message.imageMessage.caption : m.mtype === 'videoMessage' ? m.message.videoMessage.caption : m.mtype === 'extendedTextMessage' ? m.message.extendedTextMessage.text : m.mtype === 'buttonsResponseMessage' ? m.message.buttonsResponseMessage.selectedButtonId : m.mtype === 'listResponseMessage' ? m.message.listResponseMessage.singleSelectReply.selectedRowId : m.mtype === 'InteractiveResponseMessage' ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson)?.id : m.mtype === 'templateButtonReplyMessage' ? m.message.templateButtonReplyMessage.selectedId : m.mtype === 'messageContextInfo' ? m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || m.message.InteractiveResponseMessage.NativeFlowResponseMessage || m.text : '');
var budy = (typeof m.text == 'string' ? m.text : '')
var prefix = prefa ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] : "" : prefa ?? global.prefix


const isCmd = body.startsWith(prefix)
const command = body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase()
//Kalau Mau Single Prefix Kamu Ganti Command Diatas Pakai Ini : const command = body.slice(1).trim().split(/ +/).shift().toLowerCase()

// Command Plugins
const args = body.trim().split(/ +/).slice(1)
const text = q = args.join(" ")

if (isCmd) {
  if (global.plugins.has(command)) {
      await global.plugins.get(command).run(m, { lenwy, text })}
}

const full_args = body.replace(command, '').slice(1).trim()
const spychat = body.replace().slice().trim()
const pushname = m.pushName || "No Name"
const { type, quotedMsg, mentioned, now, fromMe } = m
const quoted = m.quoted ? m.quoted : m
const mime = (quoted.msg || quoted).mimetype || ''
const isMedia = /image|video|sticker|audio/.test(mime)
const from = mek.key.remoteJid
const botNumber = await lenwy.decodeJid(lenwy.user.id)
const isCreator = [botNumber, ...author].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const isPrem = [...owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const sender = m.isGroup ? (m.key.participant ? m.key.participant : m.participant) : m.key.remoteJid
const groupMetadata = m.isGroup ? await lenwy.groupMetadata(from).catch(e => {}) : ''
const groupName = m.isGroup ? groupMetadata.subject : ''
const participants = m.isGroup ? await groupMetadata.participants : ''
const groupAdmins = m.isGroup ? await getGroupAdmins(participants) : ''
const isBotAdmins = m.isGroup ? groupAdmins.includes(botNumber) : false
const isAdmins = m.isGroup ? groupAdmins.includes(m.sender) : false
const AntiLink = m.isGroup ? ntilink.includes(from) : false 
const ChatBot = m.isGroup ? chatbot.includes(from) : false 
const autodelete = from && isCmd ? antidel.includes(from) : false 
const isBan = banned.includes(m.sender)
const isUser = pengguna.includes(m.sender)
const content = JSON.stringify(m.message)
const numberQuery = text.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net"
const mentionByTag = m.mtype == "extendedTextMessage" && m.message.extendedTextMessage.contextInfo != null ? m.message.extendedTextMessage.contextInfo.mentionedJid : []
const time = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('HH:mm:ss z')
const salam = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('a')
const qtod = m.quoted? "true":"false"
const more = String.fromCharCode(0)
const readmore = more.repeat(4281)

const hariini = moment.tz('Asia/Jakarta').format('dddd, DD MMMM YYYY')
const wib = moment.tz('Asia/Jakarta').format('HH : mm : ss')
const wit = moment.tz('Asia/Jayapura').format('HH : mm : ss')
const wita = moment.tz('Asia/Makassar').format('HH : mm : ss')

const time2 = moment().tz('Asia/Jakarta').format('HH:mm:ss')
if (time2 < "23:59:00") {
  var ucapanWaktu = '🌒 Selamat Malam'
}
if (time2 < "19:00:00") {
  var ucapanWaktu = '🌓 Selamat Petang'
}
if (time2 < "18:00:00") {
  var ucapanWaktu = '🌔 Selamat Sore'
}
if (time2 < "15:00:00") {
  var ucapanWaktu = '🌕 Selamat Siang'
}
if (time2 < "10:00:00") {
  var ucapanWaktu = '🌖 Selamat Pagi'
}
if (time2 < "05:00:00") {
  var ucapanWaktu = '🌘 Selamat Subuh'
}
if (time2 < "03:00:00") {
  var ucapanWaktu = '🌑 Selamat Tengah Malam'
}

if (!lenwy.public) {
  if (!m.key.fromMe && !isPrem) return
}

const cap = 'LEN'
try {
  pplu = await lenwy.profilePictureUrl(anu.id, 'image')
} catch {
  pplu = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60'
}
const len = {
  key: {
    participant: `0@s.whatsapp.net`,
    ...(m.chat ? {
      remoteJid: `status@broadcast`
    } : {})
  },
  message: {
    "contactMessage": {
      'displayName': `${pushname}`,
      'vcard': `BEGIN:VCARD\nVERSION:3.0\nN:XL;Lenwy,;;;\nFN: Lenwy V2.2\nitem1.TEL;waid=${m.sender.split("@")[0]}:+${m.sender.split("@")[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
      'jpegThumbnail': pplu,
      thumbnail: pplu,
      sendEphemeral: true
    }
  }
}

const len2 = {
  key: {
    fromMe: false,
    participant: `0@s.whatsapp.net`,
    ...(m.chat ? {
      remoteJid: "status@broadcast"
    } : {})
  },
  message: {
    "extendedTextMessage": {
      "text": ucapanWaktu,
      "title": ``,
      "thumbnailUrl": pplu
    }
  }
}

// File Status OnlyGc
const onlygcPath = path.join(__dirname, 'onlygc.json');

// Cek File
if (!fs.existsSync(onlygcPath)) {
    fs.writeFileSync(onlygcPath, JSON.stringify({ global: "on" }, null, 2), 'utf8');
}

// Fungsi Membaca Status Onlygc
const getOnlyGcStatus = () => {
    try {
        const data = fs.readFileSync(onlygcPath, 'utf8');
        return JSON.parse(data).global || "on";
    } catch (error) {
        console.error("Error membaca onlygc.json:", error);
        return "on"; // Default Ke "On"
    }
};

// Fungsi Mengubah Status OnlyGc
const setOnlyGcStatus = (status) => {
    try {
        const data = { global: status };
        fs.writeFileSync(onlygcPath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        console.error("Error menyimpan onlygc.json:", error);
    }
};

const lenwyreply = (teks) => {
lenwy.sendMessage(from, { text: teks, contextInfo:{"externalAdReply": {"title": `☕ DTD BOT`,"body": `Halo, Bagaimana Kabarmu`, "previewType": "PHOTO","thumbnail": thumb,"sourceUrl": `${saluran}`}}}, { quoted: len })}
// Tanpa ContextInfo : lenwy.sendMessage(from, { text: teks, }, { quoted: len })}

const onlygc = () => {
  const status = getOnlyGcStatus();
  
  if (status === "on") {
      lenwy.sendMessage(m.chat, {
          text: `*Maaf, Kamu Tidak Bisa Menggunakan Fitur Bot Dalam Chat Pribadi.*\n\n*Bergabunglah Kedalam Group Untuk Mencoba Fitur Yang Disediakan.*\n\n*Creator Bot : DTD BOT*.`,
          contextInfo: {
              externalAdReply: {
                  showAdAttribution: true,
                  title: `${ucapanWaktu}`,
                  body: `${ownername}`,
                  sourceUrl: `${grup}`,
                  mediaType: 1,
                  renderLargerThumbnail: true
              }
          }
      });
  } 
  // Status Silent Tanpa Pesan
};

try {
  let isNumber = x => typeof x === 'number' && !isNaN(x)
  let limitUser = global.LenwySet.free
  let coinUser = global.LenwySet.coin
  let staminaUser = global.LenwySet.stamina
  let kekuatanUser = global.LenwySet.kekuatan
  let tahanUser = global.LenwySet.tahan
  let user = global.db.data.users[m.sender]
  if (typeof user !== 'object') global.db.data.users[m.sender] = {}
  if (user) {
    if (!isNumber(user.afkTime)) user.afkTime = -1
    if (!('afkReason' in user)) user.afkReason = ''
    if (!isNumber(user.limit)) user.limit = limitUser
    if (!isNumber(user.coin)) user.coin = coinUser
    if (!isNumber(user.stamina)) user.stamina = staminaUser
    if (!isNumber(user.kekuatan)) user.kekuatan = kekuatanUser
    if (!isNumber(user.tahan)) user.tahan = tahanUser
    if (!isNumber(user.level)) user.level = 0
    if (!('autolevelup' in user)) user.autolevelup = true
  } else global.db.data.users[m.sender] = {
    afkTime: -1,
    afkReason: '',
    limit: limitUser,
    coin: coinUser,
    stamina: staminaUser,
    kekuatan: kekuatanUser,
    tahan: tahanUser,
    level: 0,
    autolevelup: true
  }
  let chats = global.db.data.chats[m.chat]
  if (typeof chats !== 'object') global.db.data.chats[m.chat] = {}
  if (chats) {
    if (!('mute' in chats)) chats.mute = false
    if (!('wlcm' in chats)) chats.wlcm = true
    if (!('antitoxic' in chats)) chats.antitoxic = false
    if (!('antilink' in chats)) chats.antilink = false
    if (!('antilinkyt' in chats)) chats.antilinkyt = false
    if (!('antilinktt' in chats)) chats.antilinktt = false
    if (!('antivirtex' in chats)) chats.antivirtex = true
    if (!('antipanel' in chats)) chats.antipanel = false
    if (!('antilinkv2' in chats)) chats.antilinkv2 = false
    if (!('antiwame' in chats)) chats.antiwame = false
    if (!('notification' in chats)) chats.notification = {}
  } else global.db.data.chats[m.chat] = {
    mute: false,
    wlcm: true,
    antitoxic: false,
    antilink: false,
    antilinkyt: false,
    antilinktt: false,
    antivirtex: true,
    antipanel: false,
    antiwame: false,
    antilinkv2: false,
    notification: {
      status: false,
      text_left: '',
      text_welcome: ''
    }
  }
  let setting = global.db.data.settings[botNumber]
  if (typeof setting !== 'object') global.db.data.settings[botNumber] = {}
  if (setting) {
    if (!isNumber(setting.status)) setting.status = 0
    if (!('autobio' in setting)) setting.autobio = false
    if (!('autoread' in setting)) setting.autoread = false
  } else global.db.data.settings[botNumber] = {
    status: 0,
    autobio: false,
    autoread: false
  }

} catch (err) {
  console.error(err)
}

let cron = require('node-cron')
cron.schedule('02 12 * * *', () => {
  let user = Object.keys(global.db.data.users)
  let limitUser = global.LenwySet.free
  for (let jid of user) global.db.data.users[jid].limit = limitUser
  console.log('Reseted Limit')
}, {
  scheduled: true,
  timezone: "Asia/Jakarta"
})

// Lokasi Data Auto Shalat Group
const autoshalat = './database/WhatsApp/autoshalat.json';

// Load database AutoSholat
if (!fs.existsSync(autoshalat)) fs.writeFileSync(autoshalat, JSON.stringify({}));
let autoshalatDB = JSON.parse(fs.readFileSync(autoshalat));

// Simpan Data Group
const saveAutoShalat = () => {
    fs.writeFileSync(autoshalat, JSON.stringify(autoshalatDB, null, 2));
};

// Cek AutoSholat Setiap 1 Menit
setInterval(() => {
  let waktuSekarang = moment.tz('Asia/Jakarta').format('HH:mm');
  for (let id in autoshalatDB) {
      cekSholat(id, waktuSekarang);
  }
}, 60000); // 1 Menit

// Auto Shalat
if (!global.lenwy) global.lenwy = {};
if (!global.lenwy.autoshalat) global.lenwy.autoshalat = {};

const jadwalSholat = {
    Shubuh: '04:35',
    Terbit: '05:54',
    Dhuha: '06:17',
    Dzuhur: '12:04',
    Ashar: '15:08',
    Magrib: '18:11',
    Isya: '19:20',
};

const cekSholat = async (chatId, timeNow) => {
  if (!autoshalatDB[chatId]) return; // Grup Ini Tidak Mengaktifkan Jadwal Sholat

  for (let [sholat, waktu] of Object.entries(jadwalSholat)) {
    if (timeNow === waktu && !global.lenwy.autoshalat[chatId]) {
      global.lenwy.autoshalat[chatId] = true; // Tandai Sudah Dikirim Biar Gak Spam

      await lenwy.sendMessage(chatId, {
        audio: {
          url: 'https://media.vocaroo.com/mp3/1ofLT2YUJAjQ'
        },
        mimetype: 'audio/mp4',
        ptt: true,
        contextInfo: {
          externalAdReply: {
            showAdAttribution: true,
            mediaType: 1,
            mediaUrl: '',
            title: `Selamat Menunaikan Ibadah Sholat ${sholat}`,
            body: `Waktu Indonesia Barat : 🕑 ${waktu}`,
            sourceUrl: '',
            thumbnail: thumball,
            renderLargerThumbnail: true
          }
        }
      });

      // Reset Setelah 1 Menit
      setTimeout(() => {
        delete global.lenwy.autoshalat[chatId];
      }, 60000);
    }
  }
};

// Lokasi Data Command
const topcmd = './database/WhatsApp/Lencmd.json';
// Cek Dan Load Database
if (!fs.existsSync(topcmd)) {
    fs.writeFileSync(topcmd, JSON.stringify({})); // Buat File Kalau Belum Ada
}
try {
    global.topcmd = JSON.parse(fs.readFileSync(topcmd));
} catch (err) {
    console.log("⚠️ Database Lencmd Rusak Atau Kosong! Reset Ulang");
    global.topcmd = {};
    fs.writeFileSync(topcmd, JSON.stringify(global.topcmd, null, 2));
}

// Fungsi Ambil Case Dari lenwy.js
const getAllCases = () => {
  var mytext = fs.readFileSync("./WhatsApp/lenwy.js").toString();
  var regex = /case\s+'(.*?)'/g;
  var cases = [];
  var match;
  while ((match = regex.exec(mytext)) !== null) {
      cases.push(match[1]);
  }
  return cases;
};

// Total Fitur Lenwy
const totalfitur = () => getAllCases().length;

// SImpan Data Cmd
const saveTopCmd = () => {
  fs.writeFileSync(topcmd, JSON.stringify(global.topcmd, null, 2));
}; 

// Lokasi Database Timeout
const LenwyTImeout = './data/WhatsApp/ban/timeout.json';

// Memuat Database Timeout
const loadTimeoutDB = () => {
  if (!fs.existsSync(LenwyTImeout)) return {};
  return JSON.parse(fs.readFileSync(LenwyTImeout));
};
        
// Menyimpan Database Timeout
const saveTimeoutDB = (db) => {
    fs.writeFileSync(LenwyTImeout, JSON.stringify(db, null, 2));
};

// Fungsi Format Waktu ( Hari, Jam, Menit, Detik )
global.startTime = Date.now();

const formatTime = (milliseconds) => {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  let timeString = '';
  if (days > 0) timeString += `${days} Hari `;
  if (hours > 0) timeString += `${hours} Jam `;
  if (minutes > 0) timeString += `${minutes} Menit `;
  if (seconds > 0 || timeString === '') timeString += `${seconds} Detik`;

  return timeString.trim();
};

// Cek Timeout
const checkTimeout = (sender) => {
  const timeoutDB = loadTimeoutDB();
  const currentTime = new Date().getTime();

  if (timeoutDB[sender]) {
      if (currentTime < timeoutDB[sender]) {
          const remainingTime = timeoutDB[sender] - currentTime;
          return `⚠️ *Kamu Sedang Dalam Masa Timeout!*\n🕒 *Masa Timeout : ${formatTime(remainingTime)}.*`;
      } else {
          // Timeout selesai
          delete timeoutDB[sender];
          saveTimeoutDB(timeoutDB);
      }
  }

  return null;
};

// Fungsi TImeout
const timeoutMessage = checkTimeout(m.sender);

// Top Command
const allCases = getAllCases();
if (allCases.includes(command)) {
    if (!global.topcmd[command]) {
        global.topcmd[command] = 1;
    } else {
        global.topcmd[command] += 1;
    }
    saveTopCmd(); // Simpan data setiap kali ada perubahan
}

// Persona Maid
const personaFile = path.join('database', 'WhatsApp', 'personaMaid.json');

const getMaidPersona = () => {
  if (!fs.existsSync(personaFile)) return "Lenwy adalah maid default...";
  const data = fs.readFileSync(personaFile, 'utf-8');
  return JSON.parse(data).persona;
};

const setMaidPersona = (newPersona) => {
  fs.writeFileSync(personaFile, JSON.stringify({ persona: newPersona }, null, 2), 'utf-8');
};

// Fungsi Extraks Gambar/Pdf
async function extractText(fileBuffer, mimeType) {
  if (mimeType.includes('pdf')) {
    const data = await pdf(fileBuffer);
    return data.text;
  } else {
    const worker = await createWorker();
    await worker.loadLanguage('eng+ind');
    await worker.initialize('eng+ind');
    const { data: { text } } = await worker.recognize(fileBuffer);
    await worker.terminate();
    return text;
  }
}

async function createDocx(soal, jawaban) {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          children: [new TextRun({ text: "JAWABAN TUGAS DARI DTD BOT", bold: true, size: 28 })],
          spacing: { after: 500 }
        }),
        new Paragraph({
          children: [new TextRun({ text: soal, size: 22 })]
        }),
        new Paragraph({
          children: [new TextRun({ text: "Jawaban :", bold: true, size: 24 })]
        }),
        new Paragraph({
          children: [new TextRun({ text: jawaban, size: 22 })]
        })
      ]
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  return buffer;
}

async function createPdf(teks) {
  const doc = new PDFDocument({ margin: 40 });
  doc.font('Times-Roman').fontSize(14).text(teks);
  doc.end();
  return await getStream.buffer(doc);
}

function createTxt(teks) {
  return Buffer.from(teks, 'utf-8')
}


if (m.mtype === "interactiveResponseMessage") {
  let msg = m.message[m.mtype] || m.msg
  if (msg.nativeFlowResponseMessage && !m.isBot) {
    let {
      id
    } = JSON.parse(msg.nativeFlowResponseMessage.paramsJson) || {}
    if (id) {
      let emit_msg = {
        key: {
          ...m.key
        }, // SET RANDOME MESSAGE ID  
        message: {
          extendedTextMessage: {
            text: id
          }
        },
        pushName: m.pushName,
        messageTimestamp: m.messageTimestamp || 754785898978
      }
      return lenwy.ev.emit("messages.upsert", {
        messages: [emit_msg],
        type: "notify"
      })
    }
  }
}

function cwr(tMatch, tWr, wrReq) {
    let tLose = tMatch * (100 - tWr) / 100;
    let seratusPersen = tLose * (100 / (100 - wrReq));
    let final = seratusPersen - tMatch;
    return Math.round(final);
  }

function LenTime(duration) {
var milliseconds = parseInt((duration % 1000) / 100),
seconds = Math.floor((duration / 1000) % 60),
minutes = Math.floor((duration / (1000 * 60)) % 60),
hours = Math.floor((duration / (1000 * 60 * 60)) % 24)
hours = (hours < 10) ? "0" + hours : hours
minutes = (minutes < 10) ? "0" + minutes : minutes
seconds = (seconds < 10) ? "0" + seconds : seconds

return hours + " Jam " + minutes + " Menit " + seconds + " Detik"
}  

if (db.data.chats[m.chat]?.lenwy_autoai) { 
  if (m.isCommand) return; 
  if (m.sender === lenwy.user.id) return; 
  if (m.quoted && m.quoted.sender === lenwy.user.id) return;
  if (m.text.match(/hihi|🌈|✨|seru banget|cerita tentang/i)) return;

  if (db.data.chats[m.chat]?.lastReply && m.text === db.data.chats[m.chat].lastReply) return; 

  try {
      let res = await fetch(`https://api.siputzx.my.id/api/ai/esia?content=${encodeURIComponent(m.text)}`);
      let json = await res.json();
      if (json.status) {
          let replyText = json.data;
          // Mencegah Pengulangan
          if (!db.data.chats[m.chat]?.lastReply || db.data.chats[m.chat]?.lastReply !== replyText) {
              await lenwy.sendMessage(m.chat, { text: replyText, mentions: [m.sender] }, { quoted: m });
              db.data.chats[m.chat].lastReply = replyText; // Simpan Balasan Terakhir
          }
      }
  } catch (err) {
      console.error(err);
      lenwyreply('*Terjadi kesalahan saat menghubungi AI!*');
  }
}
        
function generateRandomPassword() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#%^&*';
  const length = 10;
  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}

async function jarak(dari, ke) {
    let html = (await axios(`https://www.google.com/search?q=${encodeURIComponent('jarak ' + dari + ' ke ' + ke)}&hl=id`)).data
    let $ = cheerio.load(html), obj = {}
    let img = html.split("var s=\'")?.[1]?.split("\'")?.[0]
    obj.img = /^data:.*?\/.*?;base64,/i.test(img) ? Buffer.from(img.split`,` [1], 'base64') : ''
    obj.desc = $('div.BNeawe.deIvCb.AP7Wnd').text()?.trim()
    return obj
}

async function createImage(url) {
  const { imageMessage } = await generateWAMessageContent({
    image: {url}}, {upload: lenwy.waUploadToServer});
  return imageMessage;
}

function pinterest(querry) {
  return new Promise(async (resolve, reject) => {
    axios.get('https://id.pinterest.com/search/pins/?autologin=true&q=' + querry, {
      headers: {
        "cookie": "_auth=1; _b=\"AVna7S1p7l1C5I9u0+nR3YzijpvXOPc6d09SyCzO+DcwpersQH36SmGiYfymBKhZcGg=\"; _pinterest_sess=TWc9PSZHamJOZ0JobUFiSEpSN3Z4a2NsMk9wZ3gxL1NSc2k2NkFLaUw5bVY5cXR5alZHR0gxY2h2MVZDZlNQalNpUUJFRVR5L3NlYy9JZkthekp3bHo5bXFuaFZzVHJFMnkrR3lTbm56U3YvQXBBTW96VUgzVUhuK1Z4VURGKzczUi9hNHdDeTJ5Y2pBTmxhc2owZ2hkSGlDemtUSnYvVXh5dDNkaDN3TjZCTk8ycTdHRHVsOFg2b2NQWCtpOWxqeDNjNkk3cS85MkhhSklSb0hwTnZvZVFyZmJEUllwbG9UVnpCYVNTRzZxOXNJcmduOVc4aURtM3NtRFo3STlmWjJvSjlWTU5ITzg0VUg1NGhOTEZzME9SNFNhVWJRWjRJK3pGMFA4Q3UvcHBnWHdaYXZpa2FUNkx6Z3RNQjEzTFJEOHZoaHRvazc1c1UrYlRuUmdKcDg3ZEY4cjNtZlBLRTRBZjNYK0lPTXZJTzQ5dU8ybDdVS015bWJKT0tjTWYyRlBzclpiamdsNmtpeUZnRjlwVGJXUmdOMXdTUkFHRWloVjBMR0JlTE5YcmhxVHdoNzFHbDZ0YmFHZ1VLQXU1QnpkM1FqUTNMTnhYb3VKeDVGbnhNSkdkNXFSMXQybjRGL3pyZXRLR0ZTc0xHZ0JvbTJCNnAzQzE0cW1WTndIK0trY05HV1gxS09NRktadnFCSDR2YzBoWmRiUGZiWXFQNjcwWmZhaDZQRm1UbzNxc21pV1p5WDlabm1UWGQzanc1SGlrZXB1bDVDWXQvUis3elN2SVFDbm1DSVE5Z0d4YW1sa2hsSkZJb1h0MTFpck5BdDR0d0lZOW1Pa2RDVzNySWpXWmUwOUFhQmFSVUpaOFQ3WlhOQldNMkExeDIvMjZHeXdnNjdMYWdiQUhUSEFBUlhUVTdBMThRRmh1ekJMYWZ2YTJkNlg0cmFCdnU2WEpwcXlPOVZYcGNhNkZDd051S3lGZmo0eHV0ZE42NW8xRm5aRWpoQnNKNnNlSGFad1MzOHNkdWtER0xQTFN5Z3lmRERsZnZWWE5CZEJneVRlMDd2VmNPMjloK0g5eCswZUVJTS9CRkFweHc5RUh6K1JocGN6clc1JmZtL3JhRE1sc0NMTFlpMVErRGtPcllvTGdldz0=; _ir=0"
      }
    }).then(({
      data
    }) => {
      const $ = cheerio.load(data)
      const result = [];
      const hasil = [];
      $('div > a').get().map(b => {
        const link = $(b).find('img').attr('src')
        result.push(link)
      });
      result.forEach(v => {
        if (v == undefined) return
        hasil.push(v.replace(/230/g, '730'))
      })
      hasil.shift();
      resolve(hasil)
    })
  })
}

function LenwySpark(changePercent) {
  const symbols = ['▁','▂','▃','▄','▅','▆','▇','█'];
  const value = parseFloat(changePercent.replace('%', '').replace('+', '').replace('-', '')) || 0;
  let level = Math.min(Math.floor(value / 1), symbols.length - 1);
  let bar = changePercent.includes('-') ? symbols.slice(0, level + 1).reverse().join('') : symbols.slice(0, level + 1).join('');
  return bar || symbols[0];
}


function sort(property, ascending = true) {
  if (property) return (...args) => args[ascending & 1][property] - args[!ascending & 1][property]
  else return (...args) => args[ascending & 1] - args[!ascending & 1]
}

function toNumber(property, _default = 0) {
  if (property) return (a, i, b) => {
    return {...b[i], [property]: a[property] === undefined ? _default : a[property]}
  }
  else return a => a === undefined ? _default : a
}

function enumGetKey(a) {
  return a.jid
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}

if (m.sender.startsWith('212')) return lenwy.updateBlockStatus(m.sender, 'block')

if (m.message) {
if (global.db.data.settings[botNumber].autoread) {
lenwy.readMessages([m.key])
}
}

if (command) { 
    const status = getOnlyGcStatus(); // Status OnlyGc
    if (status === "on" && !isCreator && !m.isGroup) return onlygc();
    if (status === "silent" && !isCreator && !m.isGroup) return;
}

const downloadMp3 = async (Link) => {
try {
await ytdl.getInfo(Link)
let mp3File = getRandom('.mp3')
console.log(color('Download Audio With ytdl-core'))
ytdl(Link, { filter: 'audioonly' })
.pipe(fs.createWriteStream(mp3File))
.on('finish', async () => {
await lenwy.sendMessage(from, { audio: fs.readFileSync(mp3File), mimetype: 'audio/mp4' }, { quoted: m })
fs.unlinkSync(mp3File)
})
} catch (err) {
lenwyreply(`${err}`)
}
}

function parseMention(text = '') {
return [...text.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net')
}

const downloadMp4 = async (Link) => {
try {
await ytdl.getInfo(Link)
let mp4File = getRandom('.mp4')
console.log(color('Download Video With ytdl-core'))
let nana = ytdl(Link)
.pipe(fs.createWriteStream(mp4File))
.on('finish', async () => {
await lenwy.sendMessage(from, { video: fs.readFileSync(mp4File), gifPlayback: false }, { quoted: m })
fs.unlinkSync(`./${mp4File}`)
})
} catch (err) {
lenwyreply(`${err}`)
}
}

async function LenwyLD () {
var leni = [
"⚔ *Hello Im DTD BOT*",
"🎁 *Sending Results...*",
]
let { key } = await lenwy.sendMessage(from, {text: '⚔ *Loading*'},  { quoted: len })

for (let i = 0; i < leni.length; i++) {
await sleep(100)
await lenwy.sendMessage(from, {text: leni[i], edit: key }, { quoted: len });
}
}

if (autodelete) {
lenwy.sendMessage(m.chat, { delete: m.key })
}

if (m.isBaileys && m.fromMe) {
          lenwyreply(`*Bot Lain Terdeteksi*\n\n*Bot Akan Di Keluarkan, Karena Admin Mengaktifkan Anti Bot*`)
    await lenwy.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
}

const listcolor = ['red','green','yellow','blue','magenta','cyan','white']
const randomcolor = listcolor[Math.floor(Math.random() * listcolor.length)]
if (m.message) {
lenwy.sendPresenceUpdate(from)
console.log(chalk.yellow.bold('Credit : Bima'), chalk.green.bold('[ Whatsapp ]'), color(`${pushname}`, `${randomcolor}`), color(` :`, `${randomcolor}`), color(`${body}`, `white`))
}

if (isCmd && !isUser) {
pengguna.push(sender)
fs.writeFileSync('./database/WhatsApp/user.json', JSON.stringify(pengguna, null, 2))
}

if (m.isGroup && isAlreadyResponList(m.chat, body.toLowerCase(), db_respon_list)) {
var get_data_respon = getDataResponList(m.chat, body.toLowerCase(), db_respon_list)
if (get_data_respon.isImage === false) {
lenwy.sendMessage(m.chat, { text: sendResponList(m.chat, body.toLowerCase(), db_respon_list) }, {
quoted: m
})
} else {
lenwy.sendMessage(m.chat, { image: await getBuffer(get_data_respon.image_url), caption: get_data_respon.response }, {
quoted: m
})
}
}

if (db.data.chats[m.chat].lenwy_antitoxic) {
    if (!m.isGroup) return
    const isAntiToxic = isToxic.exec(m.text)
    if (isAntiToxic && !isCreator) {
    lenwy.sendMessage(m.chat, { delete: m.key })
    await lenwy.sendMessage(m.chat, { audio: fs.readFileSync('./mp3/WhatsApp/toxic.mp3'), mimetype: 'audio/mp4', ptt: true, fileLength: 88738}, { quoted: len })
    }}

 if (db.data.chats[m.chat].antispam) {
if (m.isGroup && m.message && antispam.isFiltered(from)) {
console.log(`[SPAM]`, color(moment(m.messageTimestamp * 100).format('DD/MM/YYYY HH:mm:ss'), 'yellow'), color(`${command} [${args.length}]`), 'from', color(m.pushName))
return await lenwy.sendMessage(m.chat, { delete: m.key })
}}   

// Anti Link
if (db.data.chats[m.chat].lenwy_antigc) {
  if (budy.match(`chat.whatsapp.com`)) {
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
  }
}
if (db.data.chats[m.chat].lenwy_antigc2) {
  if (budy.match(`chat.whatsapp.com`)) {
    lenwyreply(`*⚔ Anti Link Gc Whatsapp*\n⚠️ *Kamu Terdeteksi Mengirim Link Group*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antiwame) {
  if (budy.includes('https://wa.me') || budy.includes('wa.me') || budy.includes('Https://wa.me') || budy.includes('Wa.me')) {
    lenwyreply(`*⚔ Anti Wame Whatsapp*\n⚠️ *Kamu Terdeteksi Mengirim Chat Wame*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antilink) {
  if (budy.includes('https:') || budy.includes('http') || budy.includes('Https:') || budy.includes('Http')) {
    lenwyreply(`*⚔ Anti Link Whatsapp*\n⚠️ *Kamu Terdeteksi Mengirim Link*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antipanel) {
  if (budy.includes('PANEL') || budy.includes('Panel') || budy.includes('panel') || budy.includes('pnel')) {
    lenwyreply(`⚔ *Anti Promosi Panel*\n⚠️ *Kamu Terdeteksi Mengirim Promosi Panel*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antitiktok) {
  if (budy.match(`https://vt.tiktok.com`)) {
    lenwyreply(`⚔ *Anti Link Tiktok*\n⚠️ *Kamu Terdeteksi Mengirim Link Tiktok*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antiyoutube) {
  if (budy.match(`https://youtu.be`)) {
    lenwyreply(`⚔ *Anti Link Youtube*\n⚠️ *Kamu Terdeteksi Mengirim Link Youtube*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isgclink) return lenwyreply(`⚔ *Eh Ternyata Link Group Ini*`)
    if (isAdmins) return lenwyreply(`⚔ *Ehh Halo Admin*`)
    if (isCreator) return lenwyreply(`⚔ *Ehh Halo Owner*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

if (db.data.chats[m.chat].lenwy_antich) {
  if (budy.includes('https://whatsapp.com/channel/') || budy.includes('https://whatsapp.com/channel/') || budy.includes('https://whatsapp.com/channel/') || budy.includes('https://whatsapp.com/channel/')) {
    lenwyreply(`*⚔ Anti Channel Whatsapp*\n⚠️ *Kamu Terdeteksi Mengirim Link Channel Wa*`)
    if (!isBotAdmins) return lenwyreply(mess.botAdmin)
    let gclink = (`https://chat.whatsapp.com/` + await lenwy.groupInviteCode(m.chat))
    let isLinkThisGc = new RegExp(gclink, 'i')
    let isgclink = isLinkThisGc.test(m.text)
    if (isAdmins) return lenwyreply(`⚔ *Follow Saluran Lenwy Yaa*`)
    if (isCreator) return lenwyreply(`⚔ *Follow Saluran Lenwy Yaa*`)
    lenwy.sendMessage(m.chat, {
      delete: m.key
    })
  }
}

let list = []
for (let i of owner) {
list.push({
displayName: await lenwy.getName(i + '@s.whatsapp.net'),
vcard: `BEGIN:VCARD\n
VERSION:3.0\n
N:${await lenwy.getName(i + '@s.whatsapp.net')}\n
FN:${await lenwy.getName(i + '@s.whatsapp.net')}\n
item1.TEL;waid=${i}:${i}\n
item1.X-ABLabel:Ponsel\n
item2.EMAIL;type=INTERNET:FakeLenwy@gmail.com\n
item2.X-ABLabel:Email\n
item3.URL:Youtube : Lenwy\n
item3.X-ABLabel:Grup WangSaff\n
item4.ADR:;;Mars Area 51;;;;\n
item4.X-ABLabel:Region\n
END:VCARD`
})
}

// Respon Cmd with media
if (isMedia && m.msg.fileSha256 && (m.msg.fileSha256.toString('base64') in global.db.data.sticker)) {
let hash = global.db.data.sticker[m.msg.fileSha256.toString('base64')]
let { text, mentionedJid } = hash
let messages = await generateWAMessage(from, { text: text, mentions: mentionedJid }, {
userJid: lenwy.user.id,
quoted : m.quoted && m.quoted.fakeObj
})
messages.key.fromMe = areJidsSameUser(m.sender, lenwy.user.id)
messages.key.id = m.key.id
messages.pushName = m.pushName
if (m.isGroup) messages.participant = m.sender
let msg = {
...chatUpdate,
messages: [proto.WebMessageInfo.fromObject(messages)],
type: 'append'
}
lenwy.ev.emit('messages.upsert', msg)
}

if (budy.startsWith('©️')) {
try {
return lenwyreply(JSON.stringify(eval(`${args.join(' ')}`),null,'\t'))
} catch (e) {
lenwyreply(e)
}
}

async function sendGeekzMessage(chatId, message, options = {}){
    let generate = await generateWAMessage(chatId, message, options)
    let type2 = getContentType(generate.message)
    if ('contextInfo' in options) generate.message[type2].contextInfo = options?.contextInfo
    if ('contextInfo' in message) generate.message[type2].contextInfo = message?.contextInfo
    return await lenwy.relayMessage(chatId, generate.message, { messageId: generate.key.id })
}

function setReminder(time, reminder, sender) {
    let reminderTime = time * 60000;

    let reminderDate = new Date(Date.now() + reminderTime);

    reminders[sender] = {
        time: reminderTime,
        message: reminder,
        reminderDate: reminderDate
    };

    setTimeout(() => {
        delete reminders[sender];
    }, reminderTime);
}

async function tiktok2(query) {
  return new Promise(async (resolve, reject) => {
    try {
      const encodedParams = new URLSearchParams();
      encodedParams.set('url', query);
      encodedParams.set('hd', '1');

      const response = await axios({
        method: 'POST',
        url: 'https://tikwm.com/api/',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'Cookie': 'current_language=en',
          'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36'
        },
        data: encodedParams
      });
      const videos = response.data.data;
      const result = {
        title: videos.title,
        cover: videos.cover,
        origin_cover: videos.origin_cover,
        no_watermark: videos.play,
        watermark: videos.wmplay,
        music: videos.music
      };
      resolve(result);
    } catch (error) {
      reject(error);
    }
  });
}

const clean = (data) => {
  let regex = /(<([^>]+)>)/gi;
  data = data.replace(/(<br?\s?\/>)/gi, " \n");
  return data.replace(regex, "");
};

async function shortener(url) {
  return url;
}

async function tiktok11(query) {
  let response = await axios("https://lovetik.com/api/ajax/search", {
    method: "POST",
    data: new URLSearchParams(Object.entries({
      query
    })),
  });

  result = {};

  result.creator = "YNTKTS";
  result.title = clean(response.data.desc);
  result.author = clean(response.data.author);
  result.nowm = await shortener(
    (response.data.links[0].a || "").replace("https", "http")
  );
  result.watermark = await shortener(
    (response.data.links[1].a || "").replace("https", "http")
  );
  result.audio = await shortener(
    (response.data.links[2].a || "").replace("https", "http")
  );
  result.thumbnail = await shortener(response.data.cover);
  return result;
}

async function filterValidImages(images, limit) {
  const validImages = [];
  for (const image of images) {
    if (await isImageURL(image)) {
      validImages.push(image);
      if (validImages.length >= limit) {
        break; // Hentikan jika sudah mencapai jumlah gambar yang diminta
      }
    }
  }
  return validImages;
}

async function isImageURL(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    const contentType = res.headers.get('content-type');
    return contentType && contentType.startsWith('image'); // Memeriksa apakah tipe file adalah gambar
  } catch (error) {
    return false; // Jika terjadi kesalahan dalam memeriksa URL, mengembalikan false
  }
}

var createSerial = (size) => {
return crypto.randomBytes(size).toString('hex').slice(0, size)
}
try {
ppuser = await lenwy.profilePictureUrl(m.sender, 'image')
} catch (err) {
ppuser = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60'
}
ppnyauser = await getBuffer(ppuser)

if (kuismath.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = kuismath[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 await lenwyreply(`⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`)
 delete kuismath[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebakgambar.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebakgambar[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m})
 delete tebakgambar[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebakkata.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebakkata[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m})  
 delete tebakkata[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebakemoji.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebakemoji[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m}) 
 delete tebakemoji[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (caklontong.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = caklontong[m.sender.split('@')[0]]
deskripsi = caklontong_desk[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m}) 
 delete caklontong[m.sender.split('@')[0]]
delete caklontong_desk[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebakkalimat.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebakkalimat[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m}) 
 delete tebakkalimat[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebaklirik.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebaklirik[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m}) 
 delete tebaklirik[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

if (tebaktebakan.hasOwnProperty(m.sender.split('@')[0]) && isCmd) {
kuis = true
let user = db.data.users[m.sender]
let HadiahGame = Math.floor(Math.random() * 5)
user.coin += HadiahGame * 1
jawaban = tebaktebakan[m.sender.split('@')[0]]
if (budy.toLowerCase() == jawaban) {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Jawaban Benar!*\n🎁 *Kamu Mendapatkan +${HadiahGame} Koin Emas!*`}, {quoted:m}) 
 delete tebaktebakan[m.sender.split('@')[0]]
} else lenwyreply('⚔ *Jawaban Salah!*')
}

//TicTacToe
this.game = this.game ? this.game : {}
let room = Object.values(this.game).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
if (room) {
let ok
let isWin = !1
let isTie = !1
let isSurrender = !1
// lenwyreply(`[DEBUG]\n${parseInt(m.text)}`)
if (!/^([1-9]|(me)?nyerah|surr?ender|off|skip)$/i.test(m.text)) return
isSurrender = !/^[1-9]$/.test(m.text)
if (m.sender !== room.game.currentTurn) { // nek wayahku
if (!isSurrender) return !0
}
if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
lenwyreply({
'-3': 'Game telah berakhir',
'-2': 'Invalid',
'-1': 'Posisi Invalid',
0: 'Posisi Invalid',
}[ok])
return !0
}
if (m.sender === room.game.winner) isWin = true
else if (room.game.board === 511) isTie = true
let arr = room.game.render().map(v => {
return {
X: '❌',
O: '⭕',
1: '1️⃣',
2: '2️⃣',
3: '3️⃣',
4: '4️⃣',
5: '5️⃣',
6: '6️⃣',
7: '7️⃣',
8: '8️⃣',
9: '9️⃣',
}[v]
})
if (isSurrender) {
room.game._currentTurn = m.sender === room.game.playerX
isWin = true
}
let winner = isSurrender ? room.game.currentTurn : room.game.winner
let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game berakhir` : `Giliran ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}
❌: @${room.game.playerX.split('@')[0]}
⭕: @${room.game.playerO.split('@')[0]}

Ketik *nyerah* untuk menyerah dan mengakui kekalahan`
if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== from)
room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = from
if (room.x !== room.o) await lenwy.sendText(room.x, str, m, { mentions: parseMention(str) } )
await lenwy.sendText(room.o, str, m, { mentions: parseMention(str) } )
if (isTie || isWin) {
delete this.game[room.id]
}
}

//Suit PvP
this.suit = this.suit ? this.suit : {}
let roof = Object.values(this.suit).find(roof => roof.id && roof.status && [roof.p, roof.p2].includes(m.sender))
if (roof) {
let win = ''
let tie = false
if (m.sender == roof.p2 && /^(acc(ept)?|terima|gas|oke?|tolak|gamau|nanti|ga(k.)?bisa|y)/i.test(m.text) && m.isGroup && roof.status == 'wait') {
if (/^(tolak|gamau|nanti|n|ga(k.)?bisa)/i.test(m.text)) {
lenwy.sendTextWithMentions(from, `@${roof.p2.split`@`[0]} menolak suit, suit dibatalkan`, m)
delete this.suit[roof.id]
return !0
}
roof.status = 'play'
roof.asal = from
clearTimeout(roof.waktu)
//delete roof[roof.id].waktu
lenwy.sendText(from, `Suit telah dikirimkan ke chat

@${roof.p.split`@`[0]} dan 
@${roof.p2.split`@`[0]}

Silahkan pilih suit di chat masing"
klik https://wa.me/${botNumber.split`@`[0]}`, m, { mentions: [roof.p, roof.p2] })
if (!roof.pilih) lenwy.sendText(roof.p, `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️`, m)
if (!roof.pilih2) lenwy.sendText(roof.p2, `Silahkan pilih \n\nBatu🗿\nKertas📄\nGunting✂️`, m)
roof.waktu_milih = setTimeout(() => {
if (!roof.pilih && !roof.pilih2) lenwy.sendText(from, `Kedua pemain tidak niat main,\nSuit dibatalkan`)
else if (!roof.pilih || !roof.pilih2) {
win = !roof.pilih ? roof.p2 : roof.p
lenwy.sendTextWithMentions(from, `@${(roof.pilih ? roof.p2 : roof.p).split`@`[0]} tidak memilih suit, game berakhir`, m)
}
delete this.suit[roof.id]
return !0
}, roof.timeout)
}
let jwb = m.sender == roof.p
let jwb2 = m.sender == roof.p2
let g = /gunting/i
let b = /batu/i
let k = /kertas/i
let reg = /^(gunting|batu|kertas)/i
if (jwb && reg.test(m.text) && !roof.pilih && !m.isGroup) {
roof.pilih = reg.exec(m.text.toLowerCase())[0]
roof.text = m.text
lenwyreply(`Kamu telah memilih ${m.text} ${!roof.pilih2 ? `\n\nMenunggu lawan memilih` : ''}`)
if (!roof.pilih2) lenwy.sendText(roof.p2, '_Lawan sudah memilih_\nSekarang giliran kamu', 0)
}
if (jwb2 && reg.test(m.text) && !roof.pilih2 && !m.isGroup) {
roof.pilih2 = reg.exec(m.text.toLowerCase())[0]
roof.text2 = m.text
lenwyreply(`Kamu telah memilih ${m.text} ${!roof.pilih ? `\n\nMenunggu lawan memilih` : ''}`)
if (!roof.pilih) lenwy.sendText(roof.p, '_Lawan sudah memilih_\nSekarang giliran kamu', 0)
}
let stage = roof.pilih
let stage2 = roof.pilih2
if (roof.pilih && roof.pilih2) {
clearTimeout(roof.waktu_milih)
if (b.test(stage) && g.test(stage2)) win = roof.p
else if (b.test(stage) && k.test(stage2)) win = roof.p2
else if (g.test(stage) && k.test(stage2)) win = roof.p
else if (g.test(stage) && b.test(stage2)) win = roof.p2
else if (k.test(stage) && b.test(stage2)) win = roof.p
else if (k.test(stage) && g.test(stage2)) win = roof.p2
else if (stage == stage2) tie = true
lenwy.sendText(roof.asal, `_*Hasil Suit*_${tie ? '\nSERI' : ''}

@${roof.p.split`@`[0]} (${roof.text}) ${tie ? '' : roof.p == win ? ` Menang \n` : ` Kalah \n`}
@${roof.p2.split`@`[0]} (${roof.text2}) ${tie ? '' : roof.p2 == win ? ` Menang \n` : ` Kalah \n`}
`.trim(), m, { mentions: [roof.p, roof.p2] })
delete this.suit[roof.id]
}
}
let mentionUser = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
for (let jid of mentionUser) {
let user = global.db.data.users[jid]
if (!user) continue
let afkTime = user.afkTime
if (!afkTime || afkTime < 0) continue
let reason = user.afkReason || ''
lenwyreply(`⚠️ *Jangan Tag Dia!*
⚠️ *Dia Sedang AFK* ${reason ? '*Dengan Alasan : ' + reason : 'tanpa alasan*'}
🕒 *Selama : ${clockString(new Date - afkTime)}*
`.trim())
}
if (global.db.data.users[m.sender].afkTime > -1) {
let user = global.db.data.users[m.sender]
lenwyreply(`
⚔ *${pushname} Kembali Dari Afk*\n⚠️ ${user.afkReason ? '*Dengan Alasan :  ' + user.afkReason : ''}*\n🕒 *Selama : ${clockString(new Date - user.afkTime)}*
`.trim())
user.afkTime = -1
user.afkReason = ''
}

// Bagian Menu
switch(command) { 
case 'link': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`
      *Instagram* : https://www.instagram.com/daretodie.rf/ \n
      *Discord* : https://www.bit.ly/dtdrf \n
      *Tiktok* : https://www.tiktok.com/@daretodie.rf
    `)
}
break

case 'streamer': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`
      *Ardi* : https://www.tiktok.com/@ardiap_di \n
      *Gery* : https://youtube.com/@geryfebran \n
      *Iyan* : https://www.tiktok.com/@iyanaprlnt \n
      *Bima* : https://www.tiktok.com/@bim.tio
    `)
}
break


// Daftar Menu Lenwy

// Komunitas & Berita
case 'groupmenu': {
if (isBan) return lenwyreply(mess.ban)
if (timeoutMessage) return lenwyreply(timeoutMessage);
await sleep(1000)
lenwyreply(`${groupmenu}`)
}
break

// Pencarian & Unduhan
case 'downmenu': case 'downloadmenu': {
if (isBan) return lenwyreply(mess.ban)
if (timeoutMessage) return lenwyreply(timeoutMessage);
await sleep(1000)
lenwyreply(`${downloadmenu}`)
}
break

// Admin & Owner
case 'ownermenu': {
if (isBan) return lenwyreply(mess.ban)
if (timeoutMessage) return lenwyreply(timeoutMessage);
await sleep(1000)
lenwyreply(`${ownermenu}`)
}
break

case 'antimenu': {
if (isBan) return lenwyreply(mess.ban)
if (timeoutMessage) return lenwyreply(timeoutMessage);
await sleep(1000)
lenwyreply(`${antimenu}`)
}
break

case 'pluginmenu': {
  if (global.plugins.size === 0) return lenwy.sendMessage(m.chat, { text: "⚠️ Belum Ada Plugin Yang Dimuat!" }, { quoted: m });

  let categories = {};

  global.plugins.forEach((plugin, name) => {
      let category = plugin.category ? plugin.category[0] : "Uncategorized"; // Kalau Gaada Kategori

      if (!categories[category]) categories[category] = [];
      categories[category].push(name);
  });

  // Daftar Kategori
  let message = "*Plugin Menu*\n\n";
  Object.keys(categories).forEach(cat => {
      message += `*${cat} Category :*\n`;
      categories[cat].forEach(cmd => {
          message += `_[+] ${cmd}_\n`;
      });
      message += "\n";
  });

  lenwy.sendMessage(m.chat, { text: message.trim() }, { quoted: m });
}
break

case 'setproduk':
if (!isPrem) return lenwyreply(mess.prem)
if ((args[0]) === 'Normal'|| (args[0]) === 'normal' ){
lenwypro = "LenwyP"
lenwyreply(`📑 *Berhasil Beralih Kedalam Menu Produk Normal*`)
} else if ((args[0]) === 'Button'|| (args[0]) === 'button' ){
lenwypro = "Button"
lenwyreply(`📑 *Berhasil Beralih Kedalam Menu Produk Button*`)
}  else if (!q) {
lenwyreply(`📑 *Menu Produk Yang Tersedia*
 *⨠ Normal*
 *⨠ Button*

📑 *Contoh : Setproduk Normal* `)

} else {
lenwyreply("⚠️ *Menu Produk Tidak Ditemukan*")
}
break

case 'gassmenu': {
if (isBan) return lenwyreply(mess.ban)
if (timeoutMessage) return lenwyreply(timeoutMessage);
  LenwyLD()
await sleep(1000)
lenwyreply(`📦 *Gass Menu*
 *⨠ Sc*
 *⨠ Autoread on/off*
 *⨠ Getdb (database)*
 *⨠ Getuser (database user)*
 *⨠ Block*
 *⨠ Unblock*
 *⨠ Createqr*

⚠️ *Kalo Ada Error Bisa Chat Owner Ya*
`)
}
break

case 'help': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
lenwyreply(`⚔ *Panduan Untuk Menggunakan Fitur Bot*

*#1 Membuat Sticker Whatsapp*
*#2 Membuat Sticker Video*
*#3 Mengubah Watermark Sticker*
*#4 Meningkatkan Kualitas Gambar*
*#5 Mengunduh Foto/Video Dari Link*
*#6 Mengunduh Audio/Video Youtube*
*#7 Mengunduh Lagu/Musik*

🎁 *Untuk Menampilkan Panduan Ketik Sesuai Nomor, Contoh : NO1* 

⚠️ *Kalo Ada Error Bisa Chat Owner Ya* 😄
`)
}
break

case '#1': case 'no1': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
lenwyreply(`⚔ *Membuat Sticker Whatsapp*

🎁 *Untuk Membuat Sticker Whatsapp Kirim Foto/Video Dengan Caption S, Stiker, Sticker*
🎁 *Untuk Membuat Sticker Dengan Caption Gunakan Smeme : Contoh Smeme Lenwy*`)
}
break

case 'no2': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Membuat Sticker Video*

🎁 *Untuk Membuat Sticker Video Kirim Video Minimal 9 Detik Dengan CAption S*`)
}
break

case 'no3': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Mengubah Watermark Sticker*

🎁 *Untuk Mengubah Watermark Sticker Balas Sticker Dengan Mengetik : Wm (Teks)*
🎁 *Contoh : Wm Lenwy*`)
}
break

case 'no4': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Meningkatkan Kualitas Gambar*

🎁 *Untuk Meningkatkan Kualitas Gambar Kirim Gambar/Foto Dengan Caption Hd, Remini*`)
}
break

case 'no5': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Mengunduh Foto/Video Dari Link*

🎁 *Untuk Mengunduh Foto/Video Dari Link Ketik : Tiktok (Link Tiktok)*
🎁 *Lebih Lengkapnya Ketik Downmenu*

⚠️ *Pastikan Link Sesuai Dengan Perintah*`)
}
break

case 'no6': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Mengambil Audio/Video Dari Youtube*

🎁 *Untuk mengambil Audio/Video Dari Youtube Ketik : Ytmp4 (Link)*
🎁 *Ytmp3 Untuk Audio | Ytmp4 Untuk Video*

⚠️ *Audio/Video Lebih Dari 5 Menit Kemungkinan Gagal Dikirim*`)
}
break

case 'no7': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Mengunduh Lagu/Musik*

🎁 *Untuk Mengunduh Lagu ketik : Play (Nama Lagu)*
🎁 *Contoh : Play Boa - Duvet*`)
}
break

case 'no8': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Bertanya Kepada Bot*

🎁 *Untuk Bertanya kepada Bot Ketik : Ask (Pertanyaan)*
🎁 *Contoh : Ask Sejarah Indonesia*`)
}
break

case 'no9': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(`⚔ *Mencari Berita*

🎁 *Untuk Mencari Berita Ketik : Inews*
🎁 *Lebih Lengkapnya Ketik Beritamenu*`)
}
break

case 'kodebahasa': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
lenwyreply(`📦 *Kode Bahasa*

 *⨠ Af: Afrikaans* 
 *⨠ Sq: Albanian*
 *⨠ Ar: Arabic*
 *⨠ Hy: Armenian*
 *⨠ Ca: Catalan* 
 *⨠ Zh: Chinese*
 *⨠ Zh-Cn: Chinese (Mandarin/China)*
 *⨠ Zh-Tw: Chinese (Mandarin/Taiwan)*
 *⨠ Zh-Yue: Chinese (Cantonese)*
 *⨠ Hr: Croatian*
 *⨠ Cs: Czech*
 *⨠ Da: Danish*
 *⨠ Nl: Dutch*
 *⨠ En: English*    
 *⨠ En-Au: English (Australia)*
 *⨠ En-Uk: English (United Kingdom)*
 *⨠ en-Us: English (United States)* 
 *⨠ Eo: Esperanto* 
 *⨠ Fi: Finnish* 
 *⨠ Fr: French*
 *⨠ De: German*
 *⨠ El: Greek* 
 *⨠ Ht: Haitian Creole* 
 *⨠ Hi: Hindi* 
 *⨠ Hu: Hungarian* 
 *⨠ Ss: Icelandic* 
 *⨠ Id: Indonesian* 
 *⨠ It: Italian*
 *⨠ Ja: Japanese*
 *⨠ Ko: Korean*
 *⨠ La: Latin*
 *⨠ Lv: Latvian*
 *⨠ Mk: Macedonian*
 *⨠ No: Norwegian*
 *⨠ Pl: Polish*
 *⨠ Pt: Portuguese*
 *⨠ Pt-Br: Portuguese (Brazil)*
 *⨠ Ro: Romanian*
 *⨠ Ru: Russian*
 *⨠ Sr: Serbian*
 *⨠ Sk: Slovak*
 *⨠ Es: Spanish* 
 *⨠ Es-Es: Spanish (Spain)*
 *⨠ Es-Us: Spanish (United States)*
 *⨠ Sw: Swahili*
 *⨠ Sv: Swedish*
 *⨠ Ta: Tamil*
 *⨠ Th: Thai*
 *⨠ Tr: Turkish*
 *⨠ Vi: Vietnamese* 
 *⨠ Cy: Welsh*

⚠️ *Kalo Ada Error Bisa Chat Owner Ya*
`)
}
break


case 'kalkulator': case 'calc': {
  if (!text) return lenwyreply(`_Gunakan : Kalkulator 2 + 4 - 5 * 5 + 5_`);

  try {
      let expression = text.replace(/[^0-9+\-*/().%^]/g, "");
      let result = eval(expression); // Hitung Hasil ekspresi

      lenwyreply(`_Input : ${text}_\n_Hasil : ${result}_`);
  } catch (error) {
      lenwyreply("❌ *Format Tidak Valid! Gunakan Angka Dan Operator Matematika.*");
  }
}
break

case 'saran':{
let lenwy_txt = args[0]
if (!text) return lenwyreply('⚔ *Mana Teksnya?*')
if (text.length > 300) return lenwyreply(`⚔ *Maksimal 300 Karakter*`)    
lenwyreply('⚔ *Saran Berhasil Terkirim, Terimakasih*')
lenwy.sendMessage(`${ownernumber}@s.whatsapp.net`, { text: `📦 *Saran / Masukan*\n🎁 *Dari :* @${sender.split('@')[0]}\n📃 *Pesan :* ${q}\n\n 📣 *Saran Ini Dikirim Oleh Bot Lenwy*`, mentions: [sender]}, { quoted: m })
}
break

case 'reportbug':{
let lenwy_txt = args[0]
if (!text) return lenwyreply('⚔ *Mana Teksnya?*')
if (text.length > 100) return lenwyreply(`⚔ *Maksimal 100 Karakter*`)    
lenwyreply('⚠️ *Report Berhasil Terkirim, Terimakasih*')
lenwy.sendMessage(`${ownernumber}@s.whatsapp.net`, { text: `⚠️ *Report Bug*\n🎁 *Dari :* @${sender.split('@')[0]}\n📃 *Pesan :* ${q}\n\n 📣 *Laporan Ini Dikirim Oleh Bot Lenwy*`, mentions: [sender]}, { quoted: m })
}
break

case 'bot': {
lenwyreply(`⚔ *DTD Bot Aktif*`)
}
break


case 'malas': {
if (!isCreator) return 
const t3xt = require(`../database/WhatsApp/teks/${command}.json`)
const r4andT3xt = t3xt[Math.floor(Math.random() * t3xt.length)]
lenwy.sendMessage(from, { text: r4andT3xt }, { quoted: m })
}
break

case "assalamu'alaikum": case 'assalamualaikum': {
lenwyreply(`⚔ *Waalaikumussalam*`)
}
break

case 'hi': case 'hai': case 'halo': case 'hallo': case 'helo': case 'hello': case 'haii': case 'hii': case 'hlo': case 'haloo': case 'hiii': {
lenwyreply(`⚔ *Halo Juga*`)
}
break

case 'bokep': {
lenwyreply(`⚔ *Haduhh Otak Mesum*`)
}
break

case 'huft': {
if (!isCreator) return 
const t3xt = require(`../database/WhatsApp/teks/${command}.json`)
const r4andT3xt = t3xt[Math.floor(Math.random() * t3xt.length)]
lenwy.sendMessage(from, { text: r4andT3xt }, { quoted: m })
}
break

case 'apakah': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy Marah*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const apa = ['Iya', 'Tidak', 'Bisa Jadi', 'Betul']
const kah = apa[Math.floor(Math.random() * apa.length)]
lenwyreply(`⚔ *Pertanyaan : Apakah ${q}*\n🎁 *Jawaban : ${kah}*`)
}
break

case 'kapankah': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy Marah*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const kapan = ['5 Hari Lagi', '10 Hari Lagi', '15 Hari Lagi', '20 Hari Lagi', '25 Hari Lagi', '30 Hari Lagi', '35 Hari Lagi', '40 Hari Lagi', '45 Hari Lagi', '50 Hari Lagi', '55 Hari Lagi', '60 Hari Lagi', '65 Hari Lagi', '70 Hari Lagi', '75 Hari Lagi', '80 Hari Lagi', '85 Hari Lagi', '90 Hari Lagi', '95 Hari Lagi', '100 Hari Lagi', '5 Bulan Lagi', '10 Bulan Lagi', '15 Bulan Lagi', '20 Bulan Lagi', '25 Bulan Lagi', '30 Bulan Lagi', '35 Bulan Lagi', '40 Bulan Lagi', '45 Bulan Lagi', '50 Bulan Lagi', '55 Bulan Lagi', '60 Bulan Lagi', '65 Bulan Lagi', '70 Bulan Lagi', '75 Bulan Lagi', '80 Bulan Lagi', '85 Bulan Lagi', '90 Bulan Lagi', '95 Bulan Lagi', '100 Bulan Lagi', '1 Tahun Lagi', '2 Tahun Lagi', '3 Tahun Lagi', '4 Tahun Lagi', '5 Tahun Lagi', 'Besok', 'Lusa', `Abis Command Ini Juga Lu ${q}`]
const kapankah = kapan[Math.floor(Math.random() * kapan.length)]
lenwyreply(`⚔ *Pertanyaan : Kapankah ${q}*\n🎁 *Jawaban : ${kapankah}*`)
}
break

case 'bisakah': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy Marah*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const bisa = ['Bisa', 'Gak Bisa', 'Gak Bisa Awokawok', 'TENTU KAMU PASTI BISA!!!!']
const ga = bisa[Math.floor(Math.random() * bisa.length)]
lenwyreply(`⚔ *Pertanyaan : Bisakah ${q}*\n🎁 *Jawaban : ${ga}*`)
}
break

case 'bagaimanakah': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy Marah*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const gimana = ['Ya Begitulah', 'Gak Normal', 'Maaf Bot Tidak Bisa Menjawab', 'Coba Deh Cari Di Gugel', 'Kayaknya Lanjut Part 2', 'Kepo Kamu', 'Gimana Aja']
const ya = gimana[Math.floor(Math.random() * gimana.length)]
lenwyreply(`⚔ *Pertanyaan : Bagaimanakah ${q}*\n🎁 *Jawaban : ${ya}*`)
}
break

case 'gantengcek': case 'cekganteng': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const gan = ['Normal','Ganteng Njir','Ganteng Amat Bang','Jaga Penampilan Ya','Kurang :c','Lumayan','Boleh Juga']
const teng = gan[Math.floor(Math.random() * gan.length)]
lenwyreply(`⚔ *Nama ${q}*\n🎁 *Jawaban : ${teng}*`)
}
break

case 'cantikcek': case 'cekcantik': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!q) return lenwyreply(`⚔ *Contoh: ${prefix + command} Lenwy*`)
if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`)
const can = ['Normal','Cantik Njir','Cantik Amat Sih','Jaga Penampilan Ya','Kurang :c','Lumayan','Boleh Juga']
const tik = can[Math.floor(Math.random() * can.length)]
lenwyreply(`⚔ *Nama ${q}*\n🎁 *Jawaban : ${tik}*`)
}
break

case 'createqr': {
if (!isCreator) return lenwyreply(mess.owner)
LenwyLD()
const qrcode = require('qrcode')
if (!text) return lenwyreply(`⚔ *Contoh : Createqr Lenwy*`)
const qyuer = await qrcode.toDataURL(text, { scale: 8 })
let data = new Buffer.from(qyuer.replace('data:image/png;base64,', ''), 'base64')
lenwy.sendMessage(from, { image: data, caption: mess.success }, { quoted: m })
}
break

case 'detectqr': {
if (!isCreator) return lenwyreply(mess.owner)
LenwyLD()
try {
mee = await lenwy.downloadAndSaveMediaMessage(quoted)
mem = await uptotelegra(mee)
const res = await fetch(`http://api.qrserver.com/v1/read-qr-code/?fileurl=${mem}`)
const data = await res.json() 
lenwyreply(util.format(data[0]))
} catch (err) {
lenwyreply(`⚔ *Mana Qrnya?*`)
}
}
break

case 'cekidgc': {
if (!isCreator) return lenwyreply(mess.owner)
lenwyreply('⚔ *Sabar Yaa*')
let getGroups = await lenwy.groupFetchAllParticipating()
let groups = Object.entries(getGroups).slice(0).map((entry) => entry[1])
let anu = groups.map((v) => v.id)
let teks = `⚔ *List Grup Yang Dimasuki Bot Lenwy*\n🎁 *Total Group : ${anu.length} Group*\n\n`
for (let x of anu) {
let metadata2 = await lenwy.groupMetadata(x)
teks += `⚔ *Nama Group : ${metadata2.subject}*\n🎁 *ID Group : ${metadata2.id}*\n📦 *Total Member Group : ${metadata2.participants.length}*\n\n────────────────────────\n\n`
}
}
break

case 'public': {
if (!isCreator) return lenwyreply(mess.owner) 
lenwy.public = true
lenwyreply('Sukses Change To Public')
}
break

case 'self': {
if (!isCreator) return lenwyreply(mess.owner) 
lenwy.public = false
lenwyreply('Sukses Change To Self')
}
break

case 'enc': {
  if (!text) return lenwyreply(`⚠️ *Masukkan Kode Yang Ingin Dienkripsi!*`);
  lenwyreply("☕ *One Moment, Please*");

  try {
      const payload = {
          code: text,
          config: {
              booleanLiterals: { randomize: true },
              integerLiterals: { radix: "hexadecimal", randomize: true, lower: 2, upper: 500 },
              debuggerRemoval: true,
              stringLiterals: true,
              propertyIndirection: true,
              localDeclarations: { nameMangling: "glagolitic" },
              controlFlow: { randomize: true },
              constantArgument: true,
              domainLock: false,
              functionReorder: { randomize: true },
              propertySparsing: true,
              variableGrouping: true
          }
      };

      let { data } = await axios.post('http://api.fusions.my.id/api/v1/protect', payload);

      if (data && data.result) {
          let hasil = `*Kode Telah Dienkripsi!*\n\n\`\`\`${data.result}\`\`\``;
          lenwyreply(hasil);
      } else {
          lenwyreply("❌ *Gagal mengenkripsi kode!* Coba lagi nanti.");
      }

  } catch (err) {
      console.error("Error saat mengenkripsi kode:", err);
      lenwyreply("⚠️ *Terjadi kesalahan saat mengenkripsi kode!*\nPastikan kode yang dimasukkan valid.");
  }
}
break

case 'addprem':
if (!isCreator) return 
if (!args[0]) return lenwyreply(`⚔ *Mana Nomornya?`)
bnnd = text.split("|")[0].replace(/[^0-9]/g, '')
let ceknye = await lenwy.onWhatsApp(bnnd + `@s.whatsapp.net`)
if (ceknye.length == 0) return lenwyreply(`⚠️ *Nomor Tidak Valid!*`)
owner.push(bnnd)
fs.writeFileSync('./premium.json', JSON.stringify(owner))
lenwyreply(`🎁 *Nomor ${bnnd} Ditambahkan Kedalam Daftar Premium*`)
break

case 'delprem':
if (!isCreator) return 
if (!args[0]) return lenwyreply(`⚔ *Mana Nomornya?*`)
yaki = text.split("|")[0].replace(/[^0-9]/g, '')
unp = owner.indexOf(yaki)
owner.splice(unp, 1)
fs.writeFileSync('./premium.json', JSON.stringify(owner))
lenwyreply(`✉️ *Nomor ${yaki} Di Hapus Dari Daftar Premium*`)
break

case 'listprem':
 teksooo = '📦 *List Premium*\n'
for (let i of owner) {
teksooo += `✉️ ${i}\n`
}
teksooo += `\n📑 *Total : ${owner.length}*`
lenwy.sendMessage(from, { text: teksooo.trim() }, 'extendedTextMessage', { quoted:m, contextInfo: { "mentionedJid": owner } })
break

case 'timeout': { 
  if (!isPrem) return lenwyreply(mess.prem) 
  if (args.length < 1 || isNaN(args[0])) {
      return lenwyreply('⚠️ *Masukkan Durasi Timeout Dalam Detik!*');
    }

    const timeoutDuration = parseInt(args[0]);
    if (timeoutDuration <= 0) {
        return lenwyreply('⚠️ *Durasi Timeout Harus Lebih Dari 0 Detik!*');
    }

    let targetNumber = '';
    if (m.quoted) {
        targetNumber = m.quoted.sender;
    } else if (m.mentionedJid && m.mentionedJid.length > 0) {
        targetNumber = m.mentionedJid[0];
    } else {
        return lenwyreply('⚠️ *Balas Pesan Atau Tag Nomor Yang Ingin Ditambahkan Masa Timeout!*');
    }

    const timeoutDB = loadTimeoutDB(); 
    const currentTime = new Date().getTime();

   
    if (timeoutDB[targetNumber] && currentTime < timeoutDB[targetNumber]) {
        timeoutDB[targetNumber] += timeoutDuration * 1000;
    } else {
        timeoutDB[targetNumber] = currentTime + timeoutDuration * 1000;
    }

    saveTimeoutDB(timeoutDB);

    const totalTime = timeoutDB[targetNumber] - currentTime;
    const formattedTime = formatTime(totalTime);

    await lenwy.sendMessage(m.chat, { text: `*@${targetNumber.split('@')[0]} Memasuki Masa Timeout Selama ${formattedTime}.*`, 
      mentions: [targetNumber] 
  });
}
break

case 'deltimeout': {
  if (!isPrem) return lenwyreply(mess.prem) 
  let targetNumber = '';
  if (m.quoted) {
      targetNumber = m.quoted.sender;
  } else if (m.mentionedJid && m.mentionedJid.length > 0) {
      targetNumber = m.mentionedJid[0];
  } else {
      return lenwyreply('⚠️ *Balas Pesan Atau Tag Nomor Yang Masa Timeoutnya Ingin Dihapus!*');
  }

  const timeoutDB = loadTimeoutDB();

  if (!timeoutDB[targetNumber]) {
      return lenwyreply('⚠️ *Nomor Ini Tidak Dalam Masa Timeout!*');
  }

  delete timeoutDB[targetNumber];
  saveTimeoutDB(timeoutDB);

  await lenwy.sendMessage(m.chat, { text: `*@${targetNumber.split('@')[0]} Masa Timeout Sudah Dihapus!*`, 
  mentions: [targetNumber] 
});
}
break

case 'ban':  {
if (!isCreator) return lenwyreply(mess.owner)
if (!args[0]) return lenwyreply(`*Contoh : ${command} add 6288225464285*`)
if (args[1]) {
orgnye = args[1] + "@s.whatsapp.net"
} else if (m.quoted) {
orgnye = m.quoted.sender
}
const isBane = banned.includes(orgnye)
if (args[0] === "add") {
if (isBane) return lenwyreply('*Pengguna Ini telah Di Ban*')
banned.push(orgnye)
lenwyreply(`Succes ban Pengguna Ini`)
} else if (args[0] === "del") {
if (!isBane) return lenwyreply('*Pengguna Ini Telah Di hapus Dari Ban*')
let delbans = banned.indexOf(orgnye)
banned.splice(delbans, 1)
lenwyreply(`*Berhasil Menghapus Pengguna yang Di Ban*`)
} else {
lenwyreply("Error")
}
}
break

case 'listban':
if (isBan) return lenwyreply(mess.ban)
 teksooop = `📦 *List Ban*\n`
for (let ii of banned) {
teksooop += `   ⨠  ${ii}\n`
}
lenwyreply(teksooop)
break

case 'owner': case 'creator': {
await lenwy.sendContact(m.chat, author.map( i => i.split("@")[0]), m)
await lenwy.sendMessage(m.chat, {text: `🎁 *Halo Ini Kontak Ownerku Yaa*`}, {quoted: m})
}
break

case 'limit':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isPrem) return lenwyreply('⚔ *Limit Kamu : Unlimited*')   
lenwyreply('⚔ *Sisa Limit Kamu : ' + (db.data.users[m.sender].limit) + ' Limit*')
}
break

case 'thumb': {
  try {
    if (!isCreator) return lenwyreply(mess.owner);
    if (!/image/.test(mime)) return lenwyreply(`⚔ *Mana Fotonya?*`);
    const thumbPath = './data/WhatsApp/image/ThumbMenu/ThumbMenu.jpg';
    const newImage = await lenwy.downloadAndSaveMediaMessage(quoted);
    if (fs.existsSync(thumbPath)) {
      fs.unlinkSync(thumbPath);
    }

    await fsx.copy(newImage, thumbPath);
    fs.unlinkSync(newImage);
    lenwyreply(`*Berhasil Mengubah Tampilan Gambar Pada Menu. Perubahan Mungkin Membutuhkan Waktu!*`);

  } catch (error) {
    console.error(error);
    lenwyreply("⚠️ *Terjadi Kesalahan Saat Menyimpan Gambar*");
  }
}
break

case 'autoshalat': case 'autosholat': {
  if (!m.isGroup) return lenwyreply(mess.group);
  if (!isAdmins && !isCreator) return lenwyreply(mess.admin);

  let id = m.chat;
  let argsCmd = args[0]?.toLowerCase();
  
  if (argsCmd === 'on') {
      autoshalatDB[id] = true;
      saveAutoShalat();
      lenwyreply('📑 *Pengingat Sholat Diaktifkan Dalam Group Ini!*');
  } else if (argsCmd === 'off') {
      delete autoshalatDB[id];
      saveAutoShalat();
      lenwyreply('📑 *Pengingat Sholat Dinonaktifkan Dalam Group Ini!*');
  } else {
      let status = autoshalatDB[id] ? '❤ Aktif' : '❌ Nonaktif';
      lenwyreply(`📢 *Statu Pengingat Sholat Dalam Group : ${status}*`);
  }
}
break

case 'onlygc': {
  if (!isCreator) return lenwyreply(mess.owner);

  if (!args[0]) return lenwyreply("_Gunakan : Onlygc On / Off / Silent_");

  const newStatus = args[0].toLowerCase(); // Ubah input jadi huruf kecil biar fleksibel

  if (["on", "off", "silent"].includes(newStatus)) {
      setOnlyGcStatus(newStatus);
      
      let statusMessage = `📑 *Status Bot Lenwy :* \n`;

      if (newStatus === "on") {
          statusMessage += "_Bot Hanya Digunakan Dalam Group_";
      } else if (newStatus === "off") {
          statusMessage += "_Bot Bisa Digunakan Di Private Chat Dan Group_";
      } else if (newStatus === "silent") {
          statusMessage += "_Bot Hanya Digunakan Dalam group, Tanpa Peringatan_";
      }

      lenwyreply(statusMessage);
  } else {
      lenwyreply("_Gunakan : Onlygc On / Off / Silent_");
  }
}
break

case 'removebg': case 'nobg':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!quoted) return lenwyreply(`Fotonya Mana?`)
if (!/image/.test(mime)) return lenwyreply(`⚔ *Mana Fotonya?*`)
if (global.db.data.users[m.sender].limit < 1) return lenwyreply('⚠️ *Limit Kamu Habis*')
lenwyreply('⚔ *5 Limit Digunakan*')
let media = await quoted.download()
let url = await uploadImage(media)
let anu = await fetch(`https://btch.us.kg/removebg?url=${url}`)
let data = await anu.json()
await lenwy.sendFile(m.chat, data.url.result, 'Lenwy.jpg', '🎁 *Removebg Selesai*', { quoted: m})
}
if (!isPrem) return db.data.users[m.sender].limit -= 5
break

case 'toanime': case 'jadianime': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!isPrem) return lenwyreply(mess.prem)
if (!quoted) return lenwyreply(`Fotonya Mana?`)
if (!/image/.test(mime)) return lenwyreply(`Send/Reply Foto Dengan Caption ${prefix + command}`)
lenwyreply(mess.wait)
const media = await lenwy.downloadAndSaveMediaMessage(quoted)
let anu = await TelegraPh(media)
lenwy.sendMessage(m.chat, { image: { url: `https://aemt.me/toanime?url=${anu}` }, caption: 'Selesai'}, { quoted: m})
}
break

case 'qc': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!q) return lenwyreply(`⚔ *Contoh : Qc White Lenwy*\n🎁 *Kode Warna Ketik : Qckode*`)
if (text.length > 800) return lenwyreply(`⚔ *Maksimal 800 Karakter*`)
const Lenwyguard = isToxic.exec(m.text)
if (Lenwyguard) return lenwyreply('⚠ *Lenwy Melarang Penggunaan Bahasa Kotor Pada Fitur Qc*')     
let [color, ...message] = text.split(' ');
message = message.join(' ');
let backgroundColor;
switch(color) {
case 'pink': 
case 'Pink':
backgroundColor = '#f68ac9';
break;

case 'blue':
case 'Blue':
backgroundColor = '#6cace4';
break;

case 'red':
case 'Red':
backgroundColor = '#f44336';
break;

case 'green':
case 'Green':
backgroundColor = '#4caf50';
break;

case 'yellow':
case 'Yellow':
backgroundColor = '#ffeb3b';
break;

case 'purple':
case 'Purple':
backgroundColor = '#9c27b0';
break;

case 'darkblue':
case 'Darkblue':
backgroundColor = '#0d47a1';
break;

case 'lightblue':
case 'Lightblue':
backgroundColor = '#03a9f4'; 
break;

case 'ash':
case 'Ash':
backgroundColor = '#9e9e9e';
break;

case 'orange':
case 'Orange':
backgroundColor = '#ff9800';
break;

case 'black':
case 'Black':
backgroundColor = '#000000';
break;

case 'white': 
case 'White':
backgroundColor = '#ffffff';
break;

case 'teal':
case 'Teal':
backgroundColor = '#008080';
break;

case 'lightpink':
case 'Lightpink':
backgroundColor = '#FFC0CB';
break;

case 'chocolate':
case 'Chocolate':
backgroundColor = '#A52A2A';
break;

case 'salmon':
case 'Salmon':
backgroundColor = '#FFA07A'; 
break;

case 'magenta':
case 'Magenta':
backgroundColor = '#FF00FF'; 
break; 

case 'tan':
case 'Tan':
backgroundColor = '#D2B48C'; 
break;

case 'wheat':
case 'Wheat':
backgroundColor = '#F5DEB3'; 
break;

case 'deeppink':
case 'Deeppink':
backgroundColor = '#FF1493'; 
break; 

case 'fire':
case 'Fire':
backgroundColor = '#B22222';
break;

case 'skyblue':
case 'Skyblue':
backgroundColor = '#00BFFF';
break; 

case 'orange':
case 'Orange':
backgroundColor = '#FF7F50';
break;

case 'brightskyblue':
case 'Brightskyblue':
backgroundColor = '#1E90FF'; 
break; 

case 'hotpink':
case 'Hotpink':
backgroundColor = '#FF69B4'; 
break; 

case 'lightskyblue':
case 'Lightskyblue':
backgroundColor = '#87CEEB'; 
break; 

case 'seagreen':
case 'Seagreen':
backgroundColor = '#20B2AA'; 
break;

case 'darkred':
case 'Darkred':
backgroundColor = '#8B0000'; 
break; 

case 'orangered':
case 'Orangered':
backgroundColor = '#FF4500'; 
break; 

case 'cyan':
case 'Cyan':
backgroundColor = '#48D1CC'; 
break; 

case 'violet':
case 'Violet':
backgroundColor = '#BA55D3'; 
break; 

case 'mossgreen':
case 'Mossgreen':
backgroundColor = '#00FF7F'; 
break; 

case 'darkgreen':
case 'Darkgreen':
backgroundColor = '#008000'; 
break; 

case 'navyblue':
case 'Navyblue':
backgroundColor = '#191970'; 
break; 

case 'darkorange':
case 'Darkorange':
backgroundColor = '#FF8C00'; 
break; 

case 'darkpurple':
case 'Darkpurple':
backgroundColor = '#9400D3'; 
break; 

case 'fuchsia':
case 'Fuchsia':
backgroundColor = '#FF00FF'; 
break; 

case 'darkmagenta':
case 'Darkmagenta':
backgroundColor = '#8B008B'; 
break;

case 'darkgray':
case 'Darkgray':
backgroundColor = '#2F4F4F'; 
break;

case 'peachpuff':
case 'Peachpuff':
backgroundColor = '#FFDAB9'; 
break;

case 'darkishgreen':
case 'Darkishgreen':
backgroundColor = '#BDB76B'; 
break;

case 'darkishred':
case 'Darkishred':
backgroundColor = '#DC143C'; 
break;

case 'goldenrod':
case 'Goldenrod':
backgroundColor = '#DAA520'; 
break;

case 'darkishgray':
case 'Darkishgray':
backgroundColor = '#696969'; 
break;

case 'darkishpurple':
case 'Darkishpurple':
backgroundColor = '#483D8B'; 
break;

case 'gold':
case 'Gold':
backgroundColor = '#FFD700'; 
break;

case 'silver':
case 'Silver':
backgroundColor = '#C0C0C0'; 
break;
default:
return lenwyreply('⚠ *Kode Warna Tidak Ditemukan*')
}
let obj = {
type: 'quote',
format: 'png',
backgroundColor,
width: 512,
height: 768,
scale: 2,
messages: [
{
entities: [],
avatar: true,
from: {
id: 1,
name: pushname,
photo: { 
url: await lenwy.profilePictureUrl(m.sender, "image").catch(() => 'https://telegra.ph/file/6880771a42bad09dd6087.jpg'),
}
},
text: message,
replyMessage: {},
},
],
};
let response = await axios.post('https://bot.lyo.su/quote/generate', obj, {
headers: {
'Content-Type': 'application/json',
},
});
let buffer = Buffer.from(response.data.result.image, 'base64');
lenwy.sendImageAsSticker(m.chat, buffer, m, { packname: `${global.packname}`, author: `${global.author}`})
}
break

// https://bot.lyo.su/quote/generate
// https://qc.sazumi.moe/generate
// https://quotly.netorare.codes 

case 'qckode': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
lenwyreply(`📦 *Kode Warna Qc*
 *⨠ Pink*
 *⨠ Blue*
 *⨠ Red*
 *⨠ Green*
 *⨠ Yellow*
 *⨠ Purple*
 *⨠ Darkblue*
 *⨠ Lightblue*
 *⨠ Ash*
 *⨠ Orange*
 *⨠ Black*
 *⨠ White*
 *⨠ Teal*
 *⨠ Lightpink*
 *⨠ Chocolate*
 *⨠ Salmon*
 *⨠ Magenta*
 *⨠ Tan*
 *⨠ Wheat*
 *⨠ Deeppink*
 *⨠ Fire*
 *⨠ Skyblue*
 *⨠ Safron*
 *⨠ Brightskyblue*
 *⨠ Hotpink*
 *⨠ Lightskyblue*
 *⨠ Seagreen*
 *⨠ Darkred*
 *⨠ Orangered*
 *⨠ Cyan*
 *⨠ Violet*
 *⨠ Mossgreen*
 *⨠ Darkgreen*
 *⨠ Navyblue*
 *⨠ Darkorange*
 *⨠ Darkpurple*
 *⨠ Fuchsia*
 *⨠ Darkmagenta*
 *⨠ Darkgray*
 *⨠ Peachpuff*
 *⨠ Blackishgreen*
 *⨠ Darkishred*
 *⨠ Goldenrod*
 *⨠ Darkishgray*
 *⨠ Darkishpurple*
 *⨠ Gold*
 *⨠ Silver*

⚠️ *Kalo Ada Error Bisa Chat Owner Ya*
`)
}
break

case 'fitur': case 'totalfitur': {
lenwyreply(`📑 *Total Fitur Bot Lenwy : ${totalfitur()} Fitur*`)
}
break

case 'img2txt':
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!/image/.test(mime)) return lenwyreply(`⚔ *Gambarnya Mana?*`)
if (/image/.test(mime)) {
lenwyreply(mess.wait)
let mee = await lenwy.downloadAndSaveMediaMessage(quoted)
let mem = await TelegraPh(mee)
let len = await (await fetch(`https://itzpire.com/tools/img2text?url=${mem}`)).json()
let result = len.result
lenwy.sendMessage(m.chat,{image:{url: mem}, caption:`${result}`},{quoted: m})
}
break

case 'img2promt':
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!/image/.test(mime)) return lenwyreply(`⚔ *Gambarnya Mana?*`)
if (/image/.test(mime)) {
lenwyreply(mess.wait)
let mee = await lenwy.downloadAndSaveMediaMessage(quoted)
let mem = await TelegraPh(mee)
let len = await (await fetch(`https://itzpire.com/tools/img2prompt?url=${mem}`)).json()
let result = len.result
lenwy.sendMessage(m.chat,{image:{url: mem}, caption:`${result}`},{quoted: m})
}
break

case 'gemini-img':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!quoted) return lenwyreply('⚔ *Mana Gambarnya?*')
lenwyreply('⚔ *Sabar Yaa*')
if (!/image/.test(mime)) return lenwyreply("⚠️ *Hanya Support Gambar*")
let media = await lenwy.downloadAndSaveMediaMessage(quoted)
let anu = await TelegraPh(media)
let { data } = await axios.get("https://gmni.vercel.app/api/img?imageUrl="+ anu +"&prompt=" + text)
lenwyreply(data.text)
}
break

case 'lirik':
case 'liriklagu': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
    if (!text) return lenwyreply(`☕ *Masukan Judul Lagu*`);
    if (text.length > 100) return lenwyreply(`⚠ *Maksimal 100 Karakter*`);
    lenwyreply(mess.wait); 
    try {
        let results = await LirikLagu(text);
        if (!results || results.length === 0) {
            return lenwyreply('⚠️ *Lirik Lagu Tidak Ditemukan*');
        }
        let song = results[0];
        let lyricsRes = await axios.get(song.songLyricsUrl);
        let { artist, songTitle, songLyrics } = lyricsRes.data.data;
        lenwyreply(`*Judul* : _${songTitle}_\n*Artis :* _${artist}_\n\n*Lirik* :\n${songLyrics}`);
    } catch (error) {
        lenwyreply(`⚠️ *Lirik Lagu Tidak Ditemukan*`);
    }
}
break

case 'linkgroup': case 'linkgc': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
let response = await lenwy.groupInviteCode(from)
lenwy.sendText(from, `⚔ *Name Group : ${groupMetadata.subject}*\n\n🎁 *Link Group : https://chat.whatsapp.com/${response}*`, m, { detectLink: true })
}
break

case 'resetlinkgc':
if (!isAdmins) return lenwyreply(mess.admin)
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
lenwy.groupRevokeInvite(from)
break

case 'sendlinkgc': {
if (!isCreator) return lenwyreply(mess.owner)
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!args[0]) return lenwyreply(`☘ *Contoh : Sendlinkgc|6288225464285*`)
bnnd = text.split("|")[0]+'@s.whatsapp.net'
let response = await lenwy.groupInviteCode(from)
lenwy.sendText(bnnd, `https://chat.whatsapp.com/${response}\n\n🎁 *Link Group :* ${groupMetadata.subject}`, len, { detectLink: true })

}
break

case 'kick': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.groupParticipantsUpdate(from, [users], 'remove')
}
break

case 'add': {
if (!isCreator) return lenwyreply(mess.owner)
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
let users = m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.groupParticipantsUpdate(from, [users], 'add')
}
break

case 'promote': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.groupParticipantsUpdate(from, [users], 'promote')
}
break

case 'demote': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.groupParticipantsUpdate(from, [botNumber], 'demote')
}
break

case 'hidetag': {
  if (!m.isGroup) return lenwyreply(mess.group)
    if (!isAdmins) return lenwyreply(mess.admin)
  lenwy.sendMessage(from, { text : q ? q : '' , mentions: participants.map(a => a.id)}, {quoted:len})
  }
  break

case 'h':
case 'tag' : {
  if (!m.isGroup) return lenwyreply(mess.group);
  if (!isAdmins) return lenwyreply(mess.admin)
  const messageToReply = m.quoted ? m.quoted.text : q;
  if (!messageToReply) return lenwyreply('⚠ *Masukkan Pesan Atau Reply Pesan*');
  lenwy.sendMessage(from, { text: messageToReply, mentions: participants.map(a => a.id) }, { quoted: len });
}
break

case 'grup':
case 'group': {   
if (!m.isGroup) return lenwyreply(mess.group)
if (!isAdmins) return lenwyreply(mess.admin)
if (args[0] === 'close'){
await lenwy.groupSettingUpdate(from, 'announcement').then((res) => lenwyreply(`Sukses Menutup Group 🫡`)).catch((err) => lenwyreply(jsonformat(err)))
} else if (args[0] === 'open'){
await lenwy.groupSettingUpdate(from, 'not_announcement').then((res) => lenwyreply(`Sukses Membuka Group 🫡`)).catch((err) => lenwyreply(jsonformat(err)))
} else {
lenwy.sendMessage(m.chat, { image: ppnyauser, caption: `⚔ *Silahkan Ketik*
Group open
Group close`}, {quoted:m}) 
 }
}
break

case 'editinfo': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isAdmins) return lenwyreply(mess.admin)
 if (args[0] === 'open'){
await lenwy.groupSettingUpdate(from, 'unlocked').then((res) => lenwyreply(`Sukses Membuka Edit Info Group 🫡`)).catch((err) => lenwyreply(jsonformat(err)))
 } else if (args[0] === 'close'){
await lenwy.groupSettingUpdate(from, 'locked').then((res) => lenwyreply(`Sukses Menutup Edit Info Group 🫡`)).catch((err) => lenwyreply(jsonformat(err)))
 } else {
 lenwy.sendMessage(m.chat, { image: ppnyauser, caption: ` Silahkan Ketik
Editinfo Open
Editinfo Close`}, {quoted:m}) 

}
}
break

case 'join': {
if (!isCreator) return lenwyreply(mess.owner)
if (!text) throw 'Masukkan Link Group!'
if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) throw 'Link Invalid! 🤔'
lenwyreply('⚔ *Sabar Yaa*')
let result = args[0].split('https://chat.whatsapp.com/')[1]
await lenwy.groupAcceptInvite(result).then((res) => lenwyreply(jsonformat(res))).catch((err) => lenwyreply(jsonformat(err)))
}
break

case 'leave': {
                if (!isCreator) return lenwyreply(mess.owner)
                lenwyreply("Selamat Tinggal 😥")
                await lenwy.groupLeave(m.chat).then((res) => lenwyreply(jsonformat(res))).catch((err) => lenwyreply(jsonformat(err)))
        }
        break

case 'editsubjek': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
if (!text) throw 'Text nya ?'
await lenwy.groupUpdateSubject(from, text).then((res)).catch((err) => lenwyreply(jsonformat(err)))
}
break

    case 'delgc':

  if (!isCreator) return lenwyreply(mess.owner)

    if (!isGroup) return lenwyreply(`Khusus Group`)

var ini = pler.indexOf(m.chat)

pler.splice(ini, 1)

fs.writeFileSync('./all/database/idgrup.json', JSON.stringify(pler))

lenwyreply(`${command} Sukses Menonaktifkan Fitur Domain Di Grup Ini`)

break

       case 'addgc':

    if (!isGroup) return lenwyreply(`Khusus Group`)         

if (!isCreator) return lenwyreply(mess.owner)

pler.push(m.chat)

fs.writeFileSync('./all/database/idgrup.json', JSON.stringify(pler))

lenwyreply(`${command} Sukses Mengaktifkan Fitur Domain Di Grup Ini`)

           break

case 'editdesk':{
if (!m.isGroup) return lenwyreply(mess.group)
if (!isBotAdmins) return lenwyreply(mess.botAdmin)
if (!isAdmins) return lenwyreply(mess.admin)
if (!text) throw 'Text Nya ?'
await lenwy.groupUpdateDescription(from, text).then((res)).catch((err) => lenwyreply(jsonformat(err)))
}
break

case 'tagall': {
if (!m.isGroup) return lenwyreply(mess.group)
if (!isAdmins) return lenwyreply(mess.admin)
let teks = `⚔ *Tag All*
🎁 *Pesan : ${q ? q : 'Kosong'}*\n\n`
for (let mem of participants) {
teks += `⨠ @${mem.id.split('@')[0]}\n`
}
lenwy.sendMessage(m.chat, { text: teks, mentions: participants.map(a => a.id) }, { quoted:m })
}
break

case 'stiker': case 'sticker': case 's': case 'stickers': case 'sgif': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
 if (!quoted) lenwyreply `Balas Video/Image Dengan Caption ${prefix + command}`
if (/image/.test(mime)) {
let media = await quoted.download()
let encmedia = await lenwy.sendImageAsSticker(from, media, m, { packname: global.packname, author: global.author })
await fs.unlinkSync(encmedia)
} else if (/video/.test(mime)) {
if ((quoted.msg || quoted).seconds > 11) return lenwyreply('⚠️ *Maksimal 10 Detik!*')
let media = await quoted.download()
let encmedia = await lenwy.sendVideoAsSticker(from, media, m, { packname: global.packname, author: global.author })
await fs.unlinkSync(encmedia)
} else {
lenwyreply(`⚔ *Kirim Gambar/Video Yang Ingin Dijadikan Sticker*\n⚠️ *Durasi VIdeo Minimal 1 - 9 Detik*`)
}
}
break

case 'ocr': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban)
  if (!quoted || !/image/.test(mime)) return lenwyreply('📑 *Balas Gambar Dengan Teks Didalamnya*');

  lenwyreply('☕ *One Moment, Please*')
  
  const image = await quoted.download();
  const worker = await createWorker();
  
  try {
    await worker.loadLanguage('eng+ind');
    await worker.initialize('eng+ind');
    const { data: { text } } = await worker.recognize(image);
    await lenwyreply(text || 'Teks Tidak Terdeteksi');
  } finally {
    await worker.terminate();
  }
}
break;

case 'inspect': {
if (isBan) return lenwyreply(mess.ban)
LenwyLD()
if (!args[0]) return lenwyreply("Linknya?")
let linkRegex = args.join(" ")
let coded = linkRegex.split("https://chat.whatsapp.com/")[1]
if (!coded) return lenwyreply("Link Invalid 🤔")
lenwy.query({
tag: "iq",
attrs: {
type: "get",
xmlns: "w:g2",
to: "@g.us"
},
content: [{ tag: "invite", attrs: { code: coded } }]
}).then(async(res) => { 
tekse = `⚔ *Group Link Yang Di Inspect*

 *⨠ Nama Group : ${res.content[0].attrs.subject ? res.content[0].attrs.subject : "undefined"}*
 *⨠ Deskripsi Di Ubah : ${res.content[0].attrs.s_t ? moment(res.content[0].attrs.s_t *1000).tz("Asia/Jakarta").format("DD-MM-YYYY, HH:mm:ss") : "undefined"}*
 *⨠ Pembuat Group : ${res.content[0].attrs.creator ? "@" + res.content[0].attrs.creator.split("@")[0] : "undefined"}*
 *⨠ Group Di Buat : ${res.content[0].attrs.creation ? moment(res.content[0].attrs.creation * 1000).tz("Asia/Jakarta").format("DD-MM-YYYY, HH:mm:ss") : "undefined"}*
 *⨠ Total Member : ${res.content[0].attrs.size ? res.content[0].attrs.size : "undefined"} Member*

*⨠ ID Group  : ${res.content[0].attrs.id ? res.content[0].attrs.id : "undefined"}*
🎁 *By ${botname}*`
try {
pp = await lenwy.profilePictureUrl(res.content[0].attrs.id + "@g.us", "image")
} catch {
pp = "https://tse2.mm.bing.net/th?id=OIP.n1C1oxOvYLLyDIavrBFoNQHaHa&pid=Api&P=0&w=153&h=153"
}
lenwy.sendFile(from, pp, "", m, { caption: tekse, mentions: await lenwy.parseMention(tekse) })

})
}
break

case 'ping': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
const used = process.memoryUsage()
const cpus = os.cpus().map(cpu => {
cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0)
return cpu
})
const cpu = cpus.reduce((last, cpu, _, {
length
}) => {
last.total += cpu.total
last.speed += cpu.speed / length
last.times.user += cpu.times.user
last.times.nice += cpu.times.nice
last.times.sys += cpu.times.sys
last.times.idle += cpu.times.idle
last.times.irq += cpu.times.irq
return last
}, {
speed: 0,
total: 0,
times: {
user: 0,
nice: 0,
sys: 0,
idle: 0,
irq: 0
}
})
let timestamp = speed()
let latensi = speed() - timestamp
neww = performance.now()
oldd = performance.now()
respon = `
🕒 *Kecepatan Respon : ${latensi.toFixed(4)} Detik* \n🕒 *${oldd - neww} Milidetik*\n*🕒 Runtime : ${runtime(process.uptime())}*

📦 *Info Server*
 *⨠ RAM : ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}*

${cpus[0] ? `⚠️ *Total Cpu Usage*\n *⨠ ${cpus[0].model.trim()} (${cpu.speed} MHZ)*\n${Object.keys(cpu.times).map(type => ` *⨠ ${(type + '*').padEnd(6)}: *${(100 * cpu.times[type] / cpu.total).toFixed(2)}%*`).join('\n')}
 *⨠ CPU Core(s) Usage (${cpus.length} Core CPU)*` : ''}
`.trim()
await lenwy.sendMessage(m.chat, {
text: respon,
contextInfo: {
externalAdReply: {
showAdAttribution: true,
title: 'Kecepatan Bot',
body: `${latensi.toFixed(4)} Second`,
thumbnailUrl: 'https://telegra.ph/file/77cdd43116f63eaadca02.jpg',
sourceUrl: global.link,
mediaType: 1,
renderLargerThumbnail: true
}
}
}, {
quoted: len
})
}
break

case 'bcgc': case 'bcgroup': {
  if (!isCreator) return lenwyreply(mess.owner);
  if (!text) return lenwyreply(`_Gunakan : Bcgc [Teks Broadcast]_ (Reply Gambar Untuk Broadcast Gambar + Teks)`);

  let getGroups = await lenwy.groupFetchAllParticipating();
  let groups = Object.values(getGroups);
  let totalGroups = groups.length;

  if (totalGroups === 0) return lenwyreply("❌ *Bot Tidak Berada Dalam Group Manapun.*");

  lenwyreply(`📢 *Mengirim Broadcast Ke ${totalGroups} Group*`);

  let mediaMessage = null; // Buat Nampung Gambar Kalau Ada
  if (m.quoted && m.quoted.mtype === 'imageMessage') {
      mediaMessage = await m.quoted.download();
  }

  for (let i in groups) {
      await sleep(1500); // Delay 1,5 detik biar ga terlalu spam
      try {
          if (mediaMessage) {
              await lenwy.sendMessage(groups[i].id, {
                  image: mediaMessage,
                  caption: `${text}`
              }, { quoted: len });
          } else {
              await lenwy.sendMessage(groups[i].id, { 
                  text: `${text}`
              }, { quoted: len });
          }
      } catch (error) {
          console.error(`❌ *Gagal Kirim Ke :* _${groups[i].subject}_`, error);
      }
  }
  lenwyreply(`*Sukses Broadcast ke ${totalGroups} Group!* 🎉`);
}
break
     
            case 'antitoxic': {
              if (!m.isGroup) return lenwyreply(mess.group)
              if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
              if (!isBotAdmins) return lenwyreply(mess.botAdmin)
              if (args[0] === "on") {
                if (db.data.chats[m.chat].lenwy_antitoxic) return lenwyreply(`📣 *Anti Toxic Sudah Aktif*`)
                db.data.chats[m.chat].lenwy_antitoxic = true
                lenwyreply(`📣 *Anti Toxic Diaktifkan Didalam Group*`)
              } else if (args[0] === "off") {
                if (!db.data.chats[m.chat].lenwy_antitoxic) return lenwyreply(`⚠️ *Anti Toxic Sudah Dinonaktifkan*`)
                db.data.chats[m.chat].lenwy_antitoxic = false
                lenwyreply(`⚠️ *Anti Toxic Dinonaktifkan Didalam Group*`)
              } else {
                lenwyreply(`Mode ${command}\n\n\nKetik ${prefix + command} on/off`)
              }
            }
            break

            case 'antilinkgcv1': {
              if (!m.isGroup) return lenwyreply(mess.group)
              if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
              if (!isBotAdmins) return lenwyreply(mess.botAdmin)
              if (args[0] === "on") {
                if (db.data.chats[m.chat].lenwy_antigc) return lenwyreply(`⚔ *Autokick Link Gc Aktif*`)
                db.data.chats[m.chat].lenwy_antigc = true
                lenwyreply(`⚔ *Autokick Link Gc Aktif*`)
              } else if (args[0] === "off") {
                if (!db.data.chats[m.chat].lenwy_antigc) return lenwyreply(`⚔ *Autokick Link Gc Di Nonatifkan*`)
                db.data.chats[m.chat].lenwy_antigc = false
                lenwyreply(`⚔ *Autokick Nonaktif*`)
              } else {
                lenwyreply(`⚔ *Ketik Antilinkgcv1 on/off*`)
              }
            }
            break

            case 'antilinkgc':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antigc2 = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Link Group*\n🎁 *Ketik Antilinkgcv1 Untuk Mengaktifkan Autokick*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antigc2 = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Link Group *`)
            }
            break

            case 'antiwame':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antiwame = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Chat Wame*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antiwame = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Chat Wame*`)
            }
            break

            case 'antilink':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antilink = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Link*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antilink = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Link*`)
            }
            break

            case 'antipanel':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antipanel = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Promosi Panel*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antipanel = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Promosi Panel*`)
            }
            break

            case 'antilinktt':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antitiktok = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Link Tiktok*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antitiktok = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Link Tiktok*`)
            }
            break

            case 'antilinkyt':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antiyoutube = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Link Youtube*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antiyoutube = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Link Youtube*`)
            }
            break

            case 'antich':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh ${prefix + command} on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antich = true
              lenwyreply(`⚔ *Berhasil Mengaktifkan Anti Link Channel Wa*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antich = false
              lenwyreply(`⚔ *Berhasil Mematikan Anti Link Channel Wa*`)
            }
            break

            case 'lenwypro':
            if (!m.isGroup) return lenwyreply(mess.group)
            if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
            if (!isBotAdmins) return lenwyreply(mess.botAdmin)
            if (args.length < 1) return lenwyreply(`⚔ *Contoh LenwyPro on/off*`)
            if (q == 'on') {
              global.db.data.chats[m.chat].lenwy_antich = true
              global.db.data.chats[m.chat].lenwy_antigc2 = true
              db.data.chats[m.chat].lenwy_antigc = true
              lenwyreply(`⚔ *LenwyPro Berhasil Diaktifkan Didalam Group*`)
            } else if (q == 'off') {
              global.db.data.chats[m.chat].lenwy_antich = false
              global.db.data.chats[m.chat].lenwy_antigc2 = false
              db.data.chats[m.chat].lenwy_antigc = false
              lenwyreply(`⚠️ *LenwyPro Dinonaktifkan Dalam Group!*`)
            }
            break

            case 'antispam': {
              if (!m.isGroup) return lenwyreply(mess.group)
              if (!isAdmins && !isCreator) return lenwyreply(mess.admin)
              if (!isBotAdmins) return lenwyreply(mess.botAdmin)
              if (args.length < 1) return lenwyreply('⚔ *Contoh AntiSpam on/off*')
              if (args[0] === 'on') {
                db.data.chats[from].antispam = true
                lenwyreply(`⚔ *AntiSpam Berhasil Diaktifkan Didalam Group*`)
              } else if (args[0] === 'off') {
                db.data.chats[from].antispam = false
                lenwyreply(`⚠️ *AntiSpam Dinonaktifkan Dalam Group!*`)
              }
            }
            break

            case 'autoread':
            if (!isCreator) return lenwyreply(mess.owner)
            if (args.length < 1) return lenwyreply(`Contoh ${prefix + command} on/off`)
            if (q === 'on') {
              global.db.data.settings[botNumber].autoread = true
              lenwyreply(`Berhasil mengubah autoread ke ${q}`)
            } else if (q === 'off') {
              global.db.data.settings[botNumber].autoread = false
              lenwyreply(`Berhasil mengubah autoread ke ${q}`)
            }
            break

case 'cuaca':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!text) return lenwyreply('⚔ *Mana Lokasinya?*')
    lenwyreply('⚔ *Sabar Yaa*')
if (text.length > 20) return lenwyreply(`⚔ *Maksimal 20 Karakter*`)
            let wdata = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${text}&units=metric&appid=060a6bcfa19809c2cd4d97a212b19273&language=id`
            );
            let Lenwy_txt = ""
            Lenwy_txt += `⚔ *Cuaca Dari : ${text}*\n`
            Lenwy_txt += `☁️ *Cuaca :* *${wdata.data.weather[0].main}*\n`
            Lenwy_txt += `🧾 *Deskripsi :* *${wdata.data.weather[0].description}*\n`
            Lenwy_txt += `🌡️ *Suhu Rata Rata :* *${wdata.data.main.temp}*\n`
            Lenwy_txt += `💨 *Tekanan :* *${wdata.data.main.pressure}*\n`
            Lenwy_txt += `🧴 *kelembapan :* *${wdata.data.main.humidity}*\n`
            Lenwy_txt += `🛳️ *Garis Bujur :* *${wdata.data.coord.lat}*\n`
            Lenwy_txt += `🌏 *Negara :* *${wdata.data.sys.country}*\n`

           lenwy.sendMessage(
                m.chat, {
                    text: Lenwy_txt,
                }, {
                    quoted: m,
                }
           )
           }
           break

case 'imdb': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!text) return lenwyreply(`⚠ *Tolong Masukkan Judul FIlmnya*`);
lenwyreply('☕ *Mencari Data Film*');
if (text.length > 100) return lenwyreply(`⚠ *Maksimal 100 Karakter*`);

try {
const movie = await IMDB(text);

if (movie === 'Movie not found') {
return lenwyreply(`*Film Tidak Ditemukan Di IMDB*`);
}

let Lenwy_txt = "*IMDB Search*\n\n";
 Lenwy_txt += `*Judul :* _${movie.title}_\n`;
 Lenwy_txt += `*Tahun :* _${movie.year}_\n`;
 Lenwy_txt += `*Rilis :* _${movie.released}_\n`;
 Lenwy_txt += `*Durasi :* _${movie.runtime}_\n`;
 Lenwy_txt += `*Genre :* _${movie.genre}_\n`;
 Lenwy_txt += `*Direktur :* _${movie.director}_\n`;
 Lenwy_txt += `*Penulis :* _${movie.writer}_\n`;
 Lenwy_txt += `*Aktor :* _${movie.actors}_\n`;
 Lenwy_txt += `*Bahasa :* _${movie.language}_\n`;
 Lenwy_txt += `*Negara :* _${movie.country}_\n`;
 Lenwy_txt += `*Penghargaan :* _${movie.awards}_\n`;
 Lenwy_txt += `*Keuntungan :* _${movie.boxOffice || 'Tidak Tersedia'}_\n`;
 Lenwy_txt += `*Nilai :* _${movie.imdbRating}_\n`;
 Lenwy_txt += `*Pemungutan Suara :* _${movie.imdbVotes}_\n\n`;
 Lenwy_txt += `*Plot :*\n_${movie.plot}_`;

await lenwy.sendMessage(m.chat, { image: { url: movie.poster, },
caption: Lenwy_txt, }, {quoted: m,});
    } catch (error) {
        console.error("Error:", error.message);
        lenwyreply("Terjadi kesalahan saat mengambil data dari IMDB.");
    }
  }
break           

case 'play': case 'song': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban);
  if (!text) return lenwyreply(`⚔ *Contoh: Play Boa-Duvet*`);
  if (text.length > 40) return lenwyreply(`⚔ *Maksimal 40 Karakter*`);

  lenwyreply("🔍 *Mencari Lagu*");

  (async () => {
      try {
          const searchResult = await LenwyOchi(text);
          if (!searchResult.success) {
              return lenwyreply("⚠ *Lagu Tidak Ditemukan*");
          }

          const { title, url, image, download } = searchResult.data;
          const audioUrl = download.audio;

          const audioBuffer = await axios.get(audioUrl, { responseType: 'arraybuffer' });

          await lenwy.sendMessage(m.chat, {
              audio: Buffer.from(audioBuffer.data),
              mimetype: 'audio/mp4',
              fileName: `Lenwy - ${title}.mp3`,
              caption: `*Judul :* _${title}_\n\n📥 *Unduh Video:* ${download.video}`,
              contextInfo: {
                  externalAdReply: {
                      title: title,
                      body: "Lenwy MP3 Downloader",
                      thumbnailUrl: image,
                      sourceUrl: url,
                      mediaType: 1,
                  }
              }
          }, { quoted: m });
      } catch (err) {
          console.error(err);
          lenwyreply('❌ *Maaf, terjadi kesalahan saat mencari atau mengunduh lagu*');
      }
  })();
}
break;

case 'mp3': case 'ytmp3': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban);
  if (!args[0] || !isUrl(args[0])) return lenwyreply(`⚔ *Link Youtubenya Mana?*`);
  
  lenwyreply('☕ *One Moment, Please*');
  const url = args[0];
  try {
      const mp3Result = await LenMP3(url);
      const data = JSON.parse(mp3Result);

      if (data.error) {
          return lenwyreply(data.error);
      }
      
      const { title, image, download_url } = data;
      const audioBuffer = await axios.get(download_url, { responseType: 'arraybuffer' });
      
      await lenwy.sendMessage(m.chat, { 
          audio: Buffer.from(audioBuffer.data), 
          mimetype: 'audio/mp4',
          fileName: `Lenwy - ${title}.mp3`,
          caption: `Title: ${title}`,
          contextInfo: {
              externalAdReply: {
                  title: title,
                  body: "Lenwy MP3 Downloader",
                  thumbnailUrl: image,
                  sourceUrl: url,
                  mediaType: 1,
              }
          }
      }, { quoted: m });
  } catch (error) {
      console.error("Error in ytmp3 case:", error);
      lenwy.sendMessage(m.chat, { text: '⚠ *Terjadi Kesalahan, Coba Lagi Nanti*' }, { quoted: m });
  }
}
break

case 'mp4': case 'yt': case 'ytmp4': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban);
  if (!text || !isUrl(text)) {
      return lenwyreply(`⚔ *Link Youtubenya Mana?*`);
  }

  lenwyreply('☕ *One Moment, Please*');

  (async () => {
      try {
          const url = text;
          const searchResult = await LenwyOchi(url);

          if (!searchResult.success) {
              return lenwyreply('⚠️ *URL tidak valid atau video tidak ditemukan.*');
          }

          const { title, image, download } = searchResult.data;
          const videoUrl = download.video;

          const videoBuffer = await axios.get(videoUrl, { responseType: 'arraybuffer' });

          await lenwy.sendMessage(m.chat, {
              video: Buffer.from(videoBuffer.data),
              caption: `🎁 *Lenwy Youtube Downloader*`,
              mimetype: 'video/mp4',
              contextInfo: {
                  externalAdReply: {
                      title: title,
                      body: "Lenwy MP4 Downloader",
                      thumbnailUrl: image,
                      sourceUrl: url,
                      mediaType: 1
                  }
              }
          }, { quoted: m });
      } catch (error) {
          console.error(error);
          lenwyreply('⚠️ *Terjadi kesalahan, coba lagi nanti.*');
      }
  })();
}
break;

case 'git': case 'gitclone':
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
                if (!args[0]) return lenwyreply(`Mana link nya?`)
                if (!isUrl(args[0]) && !args[0].includes('github.com')) return lenwyreply(`Link invalid!! 🤔`)
                LenwyLD()
                let regex1 = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i
                let [, user, repo] = args[0].match(regex1) || []
                repo = repo.replace(/.git$/, '')
                let url = `https://api.github.com/repos/${user}/${repo}/zipball`
                let filename = (await fetch(url, {method: 'HEAD'})).headers.get('content-disposition').match(/attachment; filename=(.*)/)[1]
                lenwy.sendMessage(m.chat, { document: { url: url }, fileName: filename, mimetype: 'application/zip' }, { quoted: m }).catch((err) => lenwyreply(mess.error))
            .catch(console.error)
            break

case 'tt':
case 'tiktok': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
if (args.length == 0) return lenwyreply(`⚔ *Link Tiktoknya Mana?*`)
if (!isUrl(args[0])) return lenwyreply(mess.link)
lenwyreply(mess.wait)
let lenwycap = `🎁 *Tiktok Selesai*`
let res = await tiktok2(`${args[0]}`)
lenwy.sendMessage(m.chat, { video: { url: res.no_watermark }, caption: lenwycap, fileName: `tiktok.mp4`, mimetype: 'video/mp4' }).then(() => {
// lenwy.sendMessage(m.chat, { audio: { url: res.music }, fileName: `Lenwy - Tiktok.mp3`, mimetype: 'audio/mp4' })
})
}
break

case 'pindl': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!text) return lenwyreply(`⚠️ *Masukkan Link Pinterest*`);

  lenwyreply("☕ *One Moment, Please*");

  try {
      const result = await PinDL(text);

      if (result.error) {
          return lenwyreply(`❌ *Error:* ${result.error}`);
      }

      let caption = `🎁 *Pinterest Downloader*`;

      if (result.type === "video") {
          console.log("🔗 Mengunduh video:", result.url);
          const response = await axios.get(result.url, { responseType: 'arraybuffer' });
          const videoBuffer = Buffer.from(response.data, 'binary');

          await lenwy.sendMessage(from, { video: videoBuffer, mimetype: 'video/mp4', caption }, { quoted: m });

      } else {
          await lenwy.sendMessage(from, { image: { url: result.url }, caption }, { quoted: m });
      }

  } catch (err) {
      console.error("Error saat mengambil media Pinterest:", err);
      lenwyreply("⚠️ *Terjadi kesalahan saat mengambil media dari Pinterest!*\nCoba lagi nanti.");
  }
}
break


case 'ttstalk': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (args.length < 1) return lenwyreply('⚠️ *Masukkan Username Tiktok!*');
  const username = args[0].replace('@', '');
  lenwyreply(`*☕ One Moment, Please*`);
  
  try {
    const result = await tiktokStalk(username);
    if (!result || result.error) {
      return lenwyreply('⚠️ *Gagal Mengambil Data*');
    }

    const caption = `
*Informasi TikTok User*

*Username*: _${result.username || 'Tidak Ditemukan'}_
*Nickname*: _${result.nickname || '-'}_
*Negara*: _${result.country || '-'}_
*Profil*: _${result.profileUrl || '-'}_

*Statistik*:
*Followers*: _${result.stats.totalFollowers || '0'}_
*Likes*: _${result.stats.totalLikes || '0'}_
*Videos*: _${result.stats.totalVideos || '0'}_
*Following*: _${result.stats.following || '0'}_
`;

    if (result.profilePicture) {
      await lenwy.sendMessage(
        m.chat,
        { image: { url: result.profilePicture }, caption },
        { quoted: m }
      );
    } else {
      lenwyreply(caption);
    }
  } catch (err) {
    console.error(err);
    lenwyreply('⚠️ *Terjadi Kesalahan*');
  }
}
break

case 'ttslide':
case 'tiktokslide': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
if (!text) return lenwyreply(`⚔ *Link Tiktoknya Mana?`)
if (!isUrl(args[0])) return lenwyreply(mess.link)
lenwyreply(mess.wait)
try{
let anu = await fetchJson(`https://rest.dimasbotzz.my.id/api/downloader/tiktokSlide?url=${text}`)
for (let slide of anu.result.image) {
await sleep(1500)
await lenwy.sendFile(m.chat, slide, ``, m)
}
await lenwy.sendMessage(m.chat, {text: `🎁 *Tiktok Slide Selesai*`}, {quoted: m})
} catch (error) {
    return lenwyreply(mess.error);
}
}
break

case 'ig':
case 'igdl': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply('⚠️ *Kamu Telah Di Ban!*');
  if (args.length < 1 || !isUrl(text)) {
      return lenwyreply('⚠ *Masukkan Link Instagram!*');
  }

  const igUrl = args[0];
  lenwyreply('☕ *One Moment, Please*');

  try {
      const response = await axios.get(`https://api.siputzx.my.id/api/d/igdl?url=${encodeURIComponent(igUrl)}`);
      
      if (response.data.status !== true) {
          return lenwyreply('⚠️ *Gagal Mendapatkan Data*');
      }

      const { thumbnail, url } = response.data.data[0];

      await lenwy.sendMessage(
          m.chat,
          {
              video: { url: url },
              caption: `🎁 *Instagram Downloader!*`,
              mimetype: 'video/mp4',
              contextInfo: {
                  externalAdReply: {
                      title: 'Instagram Video Downloader',
                      body: 'Download Video Instagram',
                      sourceUrl: igUrl,
                      mediaType: 1,
                  },
              },
          },
          { quoted: m }
      );
  } catch (error) {
      console.error('Error saat memproses IGDL:', error);
      lenwyreply('⚠️ *Terjadi Kesalahan, Coba Gunakan Igdl2*');
  }
}
break

case 'ig2':
case 'igdl2': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply('⚠️ *Kamu Telah Di Ban!*');
  if (args.length < 1 || !isUrl(text)) {
      return lenwyreply('⚠ *Masukkan Link Instagram yang valid!*');
  }

  const igUrl = args[0];
  lenwyreply('☕ *One Moment, Please*');

  try {
      const result = await downloadGram(igUrl);

      if (!result.urlButton && !result.video) {
          return lenwyreply('⚠️ *Gagal Mendapatkan Data*');
      }

      if (result.video || result.urlButton) {
          await lenwy.sendMessage(
              m.chat,
              {
                  video: { url: result.video || result.urlButton },
                  caption: '🎁 *Instagram Video Downloader!*',
                  mimetype: 'video/mp4',
                  contextInfo: {
                      externalAdReply: {
                          title: 'Instagram Video Downloader',
                          body: 'Download Video Instagram',
                          sourceUrl: igUrl,
                          mediaType: 1,
                      },
                  },
              },
              { quoted: m }
          );
      } else {
          return lenwyreply('⚠️ *Gagal menemukan video dalam link tersebut!*');
      }
  } catch (error) {
      console.error('Error saat memproses IGDL2:', error);
      lenwyreply('⚠️ *Terjadi Kesalahan, Coba Gunakan Igdl*');
  }
}
break;

case 'mf': case 'mediafire':
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban)
  if (!q) return lenwyreply('⚔ *Link Mediafirenya Mana?*')
  if (!isUrl(args[0])) return lenwyreply(mess.link)
  lenwyreply('⚔ *Sabar Yaa*')
  let lenwy_dl = await fetchJson(`https://api.shannmoderz.xyz/downloader/mediafire?key=free&url=${q}`)
  if (lenwy_dl.result.media.endsWith('.zip')) {
    lenwy.sendMessage(m.chat, {
      document: {url: lenwy_dl.result.media},
      mimetype: 'application/zip',
      fileName: 'Lenwy.zip'
    }, {quoted: m})
  } else {
    lenwyreply('⚠️ *File Yang Diterima Tidak Berbentuk ZIP!*')
  }
break

case 'docai': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban)
  if (!quoted) return lenwyreply('📑 *Kirimkan Soal Berbentuk File Pdf*');

  if (global.db.data.users[m.sender].limit < 5) return lenwyreply('⚠️ *Limit Kamu Habis*')
  lenwyreply('⚔ *5 Limit Digunakan*')
  
  const file = await quoted.download();
  const soal = await extractText(file, quoted.mimetype);
  const jawaban = await Ai4Chat(`Berikan Jawaban Untuk Soal Ini:\n${soal}`);
  
  const docxBuffer = await createDocx(soal, jawaban);
  await lenwy.sendMessage(from, {
    document: docxBuffer,
    fileName: "Lenwy - Tugas Jawaban.docx",
    mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
}
if (!isPrem) return db.data.users[m.sender].limit -= 5
break;

case 'debug': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban);

  let code = '';
  let lang = '';

  if (quoted) {
    if (quoted.mimetype && quoted.mimetype.includes('text')) {
      const buffer = await quoted.download();
      code = buffer.toString();
    } 
    else if (quoted.text) {
      code = quoted.text;
    }
  } 

  else if (q) {
    const tripleBacktick = q.match(/```(\w+)?\n?([\s\S]+?)```/i);
    if (tripleBacktick) {
      lang = tripleBacktick[1] || '';
      code = tripleBacktick[2];
    } else {
      code = q;
    }
  }

  if (!code.trim()) {
    return lenwyreply('⚠️ *Kode Tidak Boleh Kosong!*');
  }

  lenwyreply('☕ *Lenwy Sedang Menganalisis*');

  if (!lang) {
    if (code.includes('console.log') || code.includes('function')) lang = 'javascript';
    else if (code.includes('print(') || code.includes('def ')) lang = 'python';
    else if (code.includes('#include') || code.includes('int main')) lang = 'c/c++';
    else lang = 'unknown';
  }

  const response = await Ai4Chat(`
    Analisis kode berikut (Bahasa: ${lang}):
    1. Jelaskan fungsinya secara singkat (1-2 kalimat).
    2. Identifikasi error/bug (jika ada).
    3. Berikan saran perbaikan (jika diperlukan).
    Gunakan Bahasa Indonesia!
    \`\`\`${lang}\n${code}\n\`\`\`
  `);

  lenwyreply(`📑 *Lenwy Debug :*\n\n${response}`);
}
break

case 'rangkum': {
  if (timeoutMessage) return lenwyreply(timeoutMessage)
  if (isBan) return lenwyreply(mess.ban)
  try {

  let isi = ''

  if (quoted) {
    if (quoted.mimetype) {
      const file = await quoted.download()
      isi = await extractText(file, quoted.mimetype)
    } 

    else if (quoted.text) {
      isi = quoted.text
    }
  }

  if (!isi || isi.length < 100) return lenwyreply('⚠ *Teks Terlalu Pendek Untuk Diringkas!*')
  lenwyreply('☕ *Lenwy Sedang Merangkum*')

  const hasil = await Ai4Chat(`Bacalah teks panjang berikut ini dengan seksama. Ringkaslah isinya dalam bentuk poin-poin yang mudah dipahami oleh manusia.

Tujuan ringkasan ini adalah agar pembaca dapat memahami seluruh isi teks hanya dengan sekali baca, tanpa melewatkan informasi atau detail kecil yang penting.

Saat menulis ringkasan:

Tulis dalam gaya bahasa alami seperti tulisan manusia, hindari gaya formal yang terlalu kaku atau terlalu robotik.

Jangan gunakan format markdown seperti tanda bintang (**), garis (--), atau simbol tidak perlu.

Buat ringkasan dalam bentuk poin-poin (bullet), tetapi setiap poin harus cukup lengkap dan jelas, bukan hanya potongan kalimat.

Sertakan fakta, kronologi, tokoh, alasan, atau data penting yang terdapat dalam teks.

Jangan membuat kesimpulan pribadi, cukup rangkum isi dengan objektif.

Jangan buang informasi kecil yang memberi konteks penting.\n\n${isi}`)
  lenwyreply(`📑 *Lenwy Rangkum*\n\n${hasil}`)
} catch (error) {
  console.error(error)
  lenwyreply('⚠️ *Terjadi kesalahan saat merangkum teks.*')
}
}
break

case 'tofile': {
  if (timeoutMessage) return lenwyreply(timeoutMessage)
  if (isBan) return lenwyreply(mess.ban)

  const format = args[0]?.toLowerCase()
  const supported = ['pdf', 'txt', 'docx']
  if (!supported.includes(format)) return lenwyreply(`⚠️ Format tidak didukung!\nContoh: .tofile pdf`)

  let isi = ''

  if (quoted?.mimetype) {
    const file = await quoted.download()
    isi = await extractText(file, quoted.mimetype)
  } else if (q) {
    isi = q
  } else {
    return lenwyreply('📥 *Kirim teks atau reply ke file/teks yang ingin diubah formatnya.*')
  }

  if (!isi) return lenwyreply('⚠️ Tidak ditemukan isi yang bisa diubah.')

  let buffer, mime, filename

  if (format === 'txt') {
    buffer = createTxt(isi)
    mime = 'text/plain'
    filename = 'Lenwy-Output.txt'
  } else if (format === 'pdf') {
    buffer = await createPdf(isi)
    mime = 'application/pdf'
    filename = 'Lenwy-Output.pdf'
  } else if (format === 'docx') {
    buffer = await createDocx('Teks Dikonversi:', isi)
    mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    filename = 'Lenwy-Output.docx'
  }

  await lenwy.sendMessage(from, {
    document: buffer,
    fileName: filename,
    mimetype: mime
  }, { quoted })
}
break;

case 'ssweb':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!q) return lenwyreply(`⚔ *Contoh ${prefix+command} Link Kamu*`)
lenwyreply(mess.wait)
global.sh = q
let krt = await ssweb(global.sh)
lenwy.sendMessage(from ,{ image: krt.result, caption: mess.success },{ quoted: m })
}
break

case 'wm': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
let teks = `${text}`
try {
 if (!quoted) lenwyreply `Balas Video/Image Dengan Caption ${prefix + command}`
if (/image/.test(mime)) {
let media = await quoted.download()
let encmedia = await lenwy.sendImageAsSticker(from, media, m, { packname: `${teks}`, author: global.author })
await fs.unlinkSync(encmedia)
}
} catch (e) {
lenwyreply(mess.error)
}
}
break

case 'pinterest': case 'pin': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!text) return lenwyreply(`⚔ *Contoh : Pin Minecraft*`);
const Lenwyguard = isToxic.exec(m.text)
if (Lenwyguard) return lenwyreply('⚠ *Lenwy Melarang Penggunaan Bahasa Kotor Pada Fitur Pin*') 
if (global.db.data.users[m.sender].limit < 5) return lenwyreply('⚠️ *Limit Kamu Habis*')
lenwyreply('⚔ *5 Limit Digunakan*')
async function createImage(url) {
const { imageMessage } = await generateWAMessageContent({
image: {url}}, {upload: lenwy.waUploadToServer});
return imageMessage;
}
function shuffleArray(array) {
for (let i = array.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[array[i], array[j]] = [array[j], array[i]];
}
}  
let push = [];
let { data } = await axios.get(`https://www.pinterest.com/resource/BaseSearchResource/get/?source_url=%2Fsearch%2Fpins%2F%3Fq%3D${text}&data=%7B%22options%22%3A%7B%22isPrefetch%22%3Afalse%2C%22query%22%3A%22${text}%22%2C%22scope%22%3A%22pins%22%2C%22no_fetch_context_on_resource%22%3Afalse%7D%2C%22context%22%3A%7B%7D%7D&_=1619980301559`);
let res = data.resource_response.data.results.map(v => v.images.orig.url);  
shuffleArray(res);
let ult = res.splice(0, 10);
let i = 1;
for (let lucuy of ult) {
    push.push({
      body: proto.Message.InteractiveMessage.Body.fromObject({
        text: `📑 *Pencarian : ${text}*`
      }),
      header: proto.Message.InteractiveMessage.Header.fromObject({
        title: `🎁 *Gambar ${i++}*`,
        hasMediaAttachment: true,
        imageMessage: await createImage(lucuy)
      }),
      nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
        buttons: [
          {
            "name": "cta_url",
            "buttonParamsJson": `{"display_text":"Pinterest","url":"https://www.pinterest.com/search/pins/?rs=typed&q=${text}","merchant_url":"https://www.pinterest.com/search/pins/?rs=typed&q=${text}"}`
          }
        ]
      })
    });
  }
  
  const bot = generateWAMessageFromContent(m.chat, {
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          deviceListMetadata: {},
          deviceListMetadataVersion: 2
        },
        interactiveMessage: proto.Message.InteractiveMessage.fromObject({
          body: proto.Message.InteractiveMessage.Body.create({
            text: `📑 *Berhasil Memuat 10 Gambar*`
          }),
          header: proto.Message.InteractiveMessage.Header.create({
            hasMediaAttachment: false
          }),
          carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.fromObject({
            cards: [
              ...push
            ]
          })
        })
      }
    }
  }, {})
  
  await lenwy.relayMessage(m.chat, bot.message, {
    messageId: bot.key.id
  }).catch((err) => lenwyreply(mess.error))
}
if (!isPrem) return db.data.users[m.sender].limit -= 5
break

case 'zerochan': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!text) return lenwyreply(`🔍 *Mau Cari Gambar Anime Apa?*`);
  const Lenwyguard = isToxic.exec(m.text);
  if (Lenwyguard) return lenwyreply('⚠ *Lenwy Melarang Penggunaan Bahasa Kotor Pada Fitur Zerochan*');
  if (global.db.data.users[m.sender].limit < 5) return lenwyreply('⚠️ *Limit Kamu Habis*');
  lenwyreply('⚔ *5 Limit Digunakan*');
  try {
      const imageUrls = await Zeroch(text);
      if (!imageUrls || imageUrls.length === 0) {
          return lenwyreply("⚠️ *Tidak ditemukan gambar dengan pencarian tersebut di Zerochan.*");
      }
      function shuffleArray(array) {
          for (let i = array.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [array[i], array[j]] = [array[j], array[i]];
          }
      }
      shuffleArray(imageUrls);
      const selectedImages = imageUrls.slice(0, 5);
      let push = [];
      let i = 1;
      async function createImage(url) {
          const { imageMessage } = await generateWAMessageContent({
              image: { url }
          }, { upload: lenwy.waUploadToServer });
          return imageMessage;
      }
      for (let img of selectedImages) {
          push.push({
              body: proto.Message.InteractiveMessage.Body.fromObject({
                  text: `📑 *Pencarian : ${text}*`
              }),
              header: proto.Message.InteractiveMessage.Header.fromObject({
                  title: `🎁 *Gambar ${i++}*`,
                  hasMediaAttachment: true,
                  imageMessage: await createImage(img)
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                  buttons: [
                      {
                          "name": "cta_url",
                          "buttonParamsJson": `{"display_text":"Zerochan","url":"https://www.zerochan.net/search?q=${text}","merchant_url":"https://www.zerochan.net/search?q=${text}"}`
                      }
                  ]
              })
          });
      }
      const bot = generateWAMessageFromContent(m.chat, {
          viewOnceMessage: {
              message: {
                  messageContextInfo: {
                      deviceListMetadata: {},
                      deviceListMetadataVersion: 2
                  },
                  interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                      body: proto.Message.InteractiveMessage.Body.create({
                          text: `📑 *Berhasil Memuat 5 Gambar*`
                      }),
                      header: proto.Message.InteractiveMessage.Header.create({
                          hasMediaAttachment: false
                      }),
                      carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                          cards: [...push]
                      })
                  })
              }
          }
      }, {});

      await lenwy.relayMessage(m.chat, bot.message, {
          messageId: bot.key.id
      }).catch((err) => lenwyreply(mess.error));

      if (!isPrem) return db.data.users[m.sender].limit -= 5;
  } catch (error) {
      console.error("Error:", error.message);
      lenwyreply("⚠️ *Terjadi kesalahan saat mengambil gambar dari Zerochan.*");
  }
}
break

case 'cry': case 'kill': case 'hug': case 'pat': case 'lick': 
case 'kiss': case 'bite': case 'yeet': case 'bully': case 'bonk':
case 'wink': case 'poke': case 'nom': case 'slap': case 'smile': 
case 'wave': case 'awoo': case 'blush': case 'smug': case 'glomp': 
case 'happy': case 'dance': case 'cringe': case 'cuddle': case 'highfive': 
case 'handhold':
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
 axios.get(`https://api.waifu.pics/sfw/${command}`)
.then(({data}) => {
lenwy.sendImageAsSticker(from, data.url, m, { packname: global.packname, author: global.author })
})
break

case 'bucin': case 'dare': case 'faktaunik': case 'fml': case 'katabijak': case 'katacinta': case 'katagalau': case 'katahacker': case 'katailham': case 'katasenja': case 'katasindiran': case 'motivasi': case 'nickff': case 'pantun': case 'puisi': case 'quotesislamic': case 'quotespubg': case 'truth': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
const t3xt = require(`../database/WhatsApp/teks/${command}.json`)
const r4andT3xt = t3xt[Math.floor(Math.random() * t3xt.length)]
lenwy.sendMessage(from, { text: r4andT3xt }, { quoted: m })
}
break

case 'quotes':
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
var resi = await Quotes()
teks = `\n⚔ *Author: ${resi.author}*\n`
teks = `\n🎁 *Quotes:*\n`
teks = `⚔ *${resi.quotes}*\n`
lenwyreply(teks)
break

case 'meme':
if (timeoutMessage) return lenwyreply(timeoutMessage);
var reis = await JalanTikusMeme()
teks = ""
teks += "⚔ *Random Meme*\n\n"
teks += `🎁 *Source Meme :* ${reis}`
teks += ""
lenwy.sendMessage(m.chat, { image : { url : reis }, caption: teks }, { quoted:m })
break

case 'tourl': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!quoted) return lenwyreply('⚠ *Reply Ke Media Yang Ingin Diunggah!*');
  
  lenwyreply(mess.wait);
  try {
      let media = await lenwy.downloadAndSaveMediaMessage(quoted);

      if (/image/.test(mime)) {
          let url = await CatboxMoe(media);
          lenwyreply(`📦 *Media Berhasil Diunggah!*\n${url}`);
      } else {
          lenwyreply('⚠ *Hanya Mendukung File Gambar Untuk Saat Ini!*');
      }

      await fs.unlinkSync(media);
  } catch (e) {
      console.error('Error in tourl case:', e.message);
      lenwyreply('⚠ *Terjadi Kesalahan Saat Mengunggah Media.*');
  }
}
break

case 'morse': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply('⚠ *Masukkan Teks Yang Ingin Diubah Menjadi Sandi Morse*');
  try {
      const morseCode = await convertToMorse(q);
      let responseMessage = `*Teks Asli :*\n_${q}_\n\n*Sandi Morse:*\n${morseCode}`;
      lenwyreply(responseMessage);
  } catch (err) {
      console.error(err);
      lenwyreply('⚠️ *Terjadi Kesalahan Saat Mengonversi Teks Menjadi Sandi Morse!*');
  }
}
break

case 'acak': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!q) return lenwyreply('⚠️ *Contoh Format : Acak 6 36*');
  let [input, pengecualian] = q.includes('|') ? q.split('|').map(part => part.trim()) : [q, null];
  let [kelompok, anggota] = input.split(' ').map(Number);
  if (!kelompok || !anggota || isNaN(kelompok) || isNaN(anggota)) {
      return lenwyreply('⚠️ *Format Tidak valid! Contoh : Acak 6 36 | 2 4 6 8 9 10*');
  }
  let ketua = pengecualian ? pengecualian.split(' ').map(Number).filter(n => !isNaN(n)) : [];
  let setKetua = new Set(ketua);
  if (setKetua.size !== ketua.length) {
      return lenwyreply('⚠️ *Daftar Ketua Mengandung Duplikasi!*');
  }
  if (ketua.length && ketua.length !== kelompok) {
      return lenwyreply(`⚠️ *Jumlah Ketua Tidak Sesuai Dengan Jumlah Kelompok (${kelompok})*`);
  }
  let daftarAnggota = Array.from({ length: anggota }, (_, i) => i + 1).filter(n => !ketua.includes(n));
  daftarAnggota.sort(() => Math.random() - 0.5);
  let hasilKelompok = [];
  let anggotaPerKelompok = Math.floor(daftarAnggota.length / kelompok);
  let sisaAnggota = daftarAnggota.length % kelompok;
  for (let i = 0; i < kelompok; i++) {
      let jumlahAnggotaKelompok = anggotaPerKelompok + (i < sisaAnggota ? 1 : 0);
      let anggotaKelompok = daftarAnggota.splice(0, jumlahAnggotaKelompok);
      if (ketua.length) {
          hasilKelompok.push(`*Kelompok ${i + 1} ( ${ketua[i]} ) :*\n*${anggotaKelompok.join(', ')}*`);
      } else {
          hasilKelompok.push(`*Kelompok ${i + 1} :*\n*${anggotaKelompok.join(', ')}*`);
      }
  }
  lenwyreply(hasilKelompok.join('\n\n'));
}
break

case 'reminder': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
if (!args[0] || !args[1] || !args[2]) return lenwyreply('⚔ *Format : Reminder Waktu Detik/Menit/Jam Pesan*\n\n📑 *Contoh : Reminder 30 Menit Jangan Lupa Sholat*')
const time = parseInt(args[0]) * (args[1].match(/(m|minute)/i) ? 60 : args[1].match(/(h|hour)/i) ? 3600 : 1) * 1000
const message = args.slice(2).join(' ')
setTimeout(() => {
lenwy.sendMessage(from, { text : `⚔ *Reminder Untuk @${sender.split("@")[0]}*\n\n📑 *Dengan Pesan :* ${message}`, contextInfo:{mentionedJid:[sender]}}, { quoted: m })}, time)
lenwyreply(`📑 *Berhasil Mengatur Reminder Untuk ${args[0]} ${args[1]} Ke Depan*`)
}
break

case 'google': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (!isPrem) return lenwyreply(mess.prem)
if (!q) return lenwyreply(`⚔ *Contoh : ${prefix + command} Youtube Lenwy*`)
let google = require('google-it')
google({'query': text}).then(res => {
let teks = `⚔ *Google Search From : ${text}*\n\n`
for (let g of res) {
teks += ` *⨠ Title* : ${g.title}\n`
teks += ` *⨠ Description* : ${g.snippet}\n`
teks += ` *⨠ Link* : ${g.link}\n\n────────────────────────\n\n`
} 
lenwyreply(teks)
})
}
break

case 'mc': case 'mcserver': 
if (timeoutMessage) return lenwyreply(timeoutMessage);
if (args.length == 0) return lenwyreply(`📦 *Java / Bedrock*`)
            if (args[0] === 'bedrock') {
                lenwyreply(mess.wait)
axios.get(`https://api.mcstatus.io/v2/status/bedrock/${args[1]}`).then(({ data }) => {
                var caption = `📑 *Minecraft Bedrock Server*\n`
                caption += ` *⨠ IP : ${data.host}*\n`
                caption += ` *⨠ Port : ${data.port}*\n`
                caption += ` *⨠ IP Address : ${data.ip_address}*\n\n`
                caption += `📊 *Server Information*\n`
                caption += ` *⨠ Gamemode : ${data.gamemode}*\n`
                caption += ` *⨠ Player Online : ${data.players.online}/${data.players.max}*\n`
                caption += ` *⨠ Version : ${data.version.name}*\n`
                caption += ` *⨠ Edition : ${data.edition}*\n`
                lenwy.sendMessage(from , {image: { url: `https://telegra.ph/file/54ff237913e8fdf5774b1.png` }, caption: caption },{ quoted: m })
            })
} else if (args[0] === 'java') {
    lenwyreply(mess.wait)
axios.get(`https://api.mcstatus.io/v2/status/java/${args[1]}`).then(({ data }) => {
                var caption = `📑 *Minecraft Java Server*\n`
                caption += ` *⨠ IP : ${data.host}*\n`
                caption += ` *⨠ Port : ${data.port}*\n`
                caption += ` *⨠ IP Address : ${data.ip_address}*\n\n`
                caption += `📊 *Server Information*\n`
                caption += ` *⨠ Player Online : ${data.players.online}/${data.players.max}*\n`
                caption += ` *⨠ Mods : ${data.mods.name}*\n`
                caption += ` *⨠ Plugins : ${data.plugins.name}*\n`
                caption += ` *⨠ Version : ${data.version.name_clean}*\n`
                lenwy.sendMessage(from , {image: { url: `https://telegra.ph/file/54ff237913e8fdf5774b1.png` }, caption: caption },{ quoted: m })
            })
} else {
lenwyreply('⚠️ *Nama Server Tidak Ditemukan*')
}
            break

case 'jarak':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (!text) return lenwyreply(`⚔ *Contoh: ${prefix + command} Jakarta|Bandung*`)
if (text.length > 80) return lenwyreply(`⚔ *Maksimal 80 Karakter*`)    
lenwyreply(mess.wait)
let [from, to] = text.split(/[^\w\s]/g)
    if (!(from && to)) return lenwyreply (`⚔ *Contoh: ${prefix + command} Jakarta|Bandung*`) 
    let data = await jarak(from, to)
    if (data.img) return lenwy.sendMessage(m.chat, { image: data.img, caption: data.desc }, { quoted: m })
    else lenwyreply(data.desc)
}
break

case 'steam': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  const query = args.join(" ");
  if (!query) return lenwyreply("🔍 *Mau Cari Apa Di Steam?*");

  try {
    lenwyreply("🔍 *Dalam Pencarian*");
    const hasil = await Steam(query);

    if (!hasil || hasil.length === 0) {
      lenwyreply("⚠️ *Game Tidak Ditemukan Di Steam!*");
    } else {
      const game = hasil[0];
      let gameInfo = '';
      gameInfo += `*Nama :* _${game.judul}_\n`;
      gameInfo += `*Rilis :* _${game.rilis.trim() || "Tanggal Rilis Tidak Tersedia"}_\n`;
      gameInfo += `*Harga :* _${game.harga !== "Harga Tidak Ditemukan" ? game.harga : "Gratis"}_\n\n`;
      gameInfo += `*Rating :*\n_${game.rating !== "Rating Tidak Ditemukan" ? game.rating : "Belum Ada Rating"}_\n\n`;
      gameInfo += `*Link :*\n_${game.link}_\n`;

      await lenwy.sendMessage(from, { 
        image: { url: game.img.replace('_sm_120', '_616x353') },
        caption: gameInfo 
      }, { quoted: len });
    }
  } catch (err) {
    console.error(err);
    lenwyreply("⚠️ *Terjadi Kesalahan Saat Mengambil Data Dari Steam!*");
  }
}
break

case 'couple': {
if (timeoutMessage) return lenwyreply(timeoutMessage);
  lenwyreply(mess.wait)
let anu = await fetchJson('https://raw.githubusercontent.com/iamriz7/kopel_/main/kopel.json')
let random = anu[Math.floor(Math.random() * anu.length)]
lenwy.sendMessage(from, { image: { url: random.male }, caption: `🎁 *Couple Male*` }, {quoted:m})
lenwy.sendMessage(from, { image: { url: random.female }, caption: `🎁 *Couple Female*` }, {quoted:m})
}
break

case 'getname': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
if (qtod === "true") {
namenye = await lenwy.getName(m.quoted.sender)
lenwyreply(namenye)
} else if (qtod === "false") {
lenwy.sendMessage(from, {text:"✉️ *Reply Orangnya*"}, {quoted:m})
}
}
break

case 'getpic': {
if (!isPrem) return lenwyreply(mess.prem)
if (qtod === "true") {
try {
pporg = await lenwy.profilePictureUrl(m.quoted.sender, 'image')
} catch {
pporg = 'https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg'
}
lenwy.sendMessage(from, { image : { url : pporg }, caption:`⚔ *Selesai*` }, {quoted:m})
} else if (qtod === "false") {
try {
pporgs = await lenwy.profilePictureUrl(from, 'image')
} catch {
pporgs = 'https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg'
}
lenwy.sendMessage(from, { image : { url : pporgs }, caption:`⚔ *Selesai*` }, {quoted:m})
}
}
break

case 'block': {
if (!isCreator) return lenwyreply(mess.owner)
LenwyLD()
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.updateBlockStatus(users, 'block').then((res) => lenwyreply(jsonformat(res))).catch((err) => lenwyreply(jsonformat(err)))
}
break

case 'unblock': {
if (!isCreator) return lenwyreply(mess.owner)
LenwyLD()
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
await lenwy.updateBlockStatus(users, 'unblock').then((res) => lenwyreply(jsonformat(res))).catch((err) => lenwyreply(jsonformat(err)))
}
break

case 'getdb': {
if (!isCreator) return lenwyreply(mess.owner)
lenwyreply('📑 *Mengambil Seluruh Database*')
let sesi = await fs.readFileSync('./src/WhatsApp/database.json')
lenwy.sendMessage(m.chat, { document: sesi, mimetype: 'application/json', fileName: 'database.json' }, { quoted: len })
}
break

case 'getuser': {
if (!isCreator) return lenwyreply(mess.owner)
lenwyreply('📑 *Mengambil User Database*')
let sesi = await fs.readFileSync('./database/WhatsApp/user.json')
lenwy.sendMessage(m.chat, { document: sesi, mimetype: 'application/json', fileName: 'LenwyUser.json' }, { quoted: len })
}
break

case 'tebak': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
  if (isBan) return lenwyreply(mess.ban);
  if (!args[0]) {
      return lenwyreply(`⚠️ *Masukkan Nama Game!*`);
  }
  const LenwyMiniGame = args[0].toLowerCase();

// Tebak Gambar  
 if (LenwyMiniGame === "gambar") {
 if (tebakgambar.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakgambar.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendImage(from, result.img, `_${result.deskripsi}_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 tebakgambar[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
 })
 await sleep(60000)
 if (tebakgambar.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwy.sendMessage(from, { text: `🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :*\n_${tebakgambar[m.sender.split('@')[0]]}_`}, {quoted:m}) 
 delete tebakgambar[m.sender.split('@')[0]]
 }

 // Tebak Kata
 } else if (LenwyMiniGame === 'kata') {
 if (tebakkata.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakkata.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendText(from, `_${result.soal}_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 tebakkata[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
 })
 await sleep(60000)
 if (tebakkata.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwy.sendMessage(from, { text: `🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :*\n_${tebakkata[m.sender.split('@')[0]]}_` }, {quoted:m}) 
 delete tebakkata[m.sender.split('@')[0]]
 }

 // Tebak Kalimat
 } else if (LenwyMiniGame === 'kalimat') {
 if (tebakkalimat.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakkalimat.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendText(from, `_${result.soal}_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 tebakkalimat[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
 })
 await sleep(60000)
 if (tebakkalimat.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwy.sendMessage(from, { text: `🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :*\n_${tebakkalimat[m.sender.split('@')[0]]}_`}, {quoted:m}) 
 delete tebakkalimat[m.sender.split('@')[0]]
 }

 // Tebak Lirik
 } else if (LenwyMiniGame === 'lirik') {
 if (tebaklirik.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/BochilTeam/database/master/games/tebaklirik.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendText(from, `_${result.soal}?_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 tebaklirik[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
 })
 await sleep(60000)
 if (tebaklirik.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwy.sendMessage(from, { text: `🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :*\n_${tebaklirik[m.sender.split('@')[0]]}_`} , {quoted:m}) 
 delete tebaklirik[m.sender.split('@')[0]]
 }

 // Cak Lontong
 } else if (LenwyMiniGame === 'lontong') {
 if (caklontong.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/BochilTeam/database/master/games/caklontong.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendText(from, `_${result.soal}_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 caklontong[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
caklontong_desk[m.sender.split('@')[0]] = result.deskripsi
 })
 await sleep(60000)
 if (caklontong.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwy.sendMessage(from, { text:`🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :*\n_${caklontong[m.sender.split('@')[0]]}_\n\n_${caklontong_desk[m.sender.split('@')[0]]}_`}, {quoted:m}) 
 delete caklontong[m.sender.split('@')[0]]
delete caklontong_desk[m.sender.split('@')[0]]
 }

 // Tebak Emoji
 } else if (LenwyMiniGame === 'emoji') {
 if (tebakemoji.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let anu = await fetchJson('https://raw.githubusercontent.com/Lenwyy/TebakEmoji/main/emoji.json')
 let result = anu[Math.floor(Math.random() * anu.length)]
 lenwy.sendText(from, `_${result.emoji}_\n\n🕒 _Waktu : 60 Detik_`, m).then(() => {
 tebakemoji[m.sender.split('@')[0]] = result.jawaban.toLowerCase()
 })
 await sleep(60000)
 if (tebakemoji.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 await lenwy.sendMessage(from, { text: `🕒 *Waktu Kamu Habis*\n\n🎁 *Jawaban :* _${tebakemoji[m.sender.split('@')[0]]}_`}, { quoted: m })
 delete tebakemoji[m.sender.split('@')[0]]
 }
 }
}
break

case 'kuismath': case 'math': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
  if (!args[0] || !modes[args[0].toLowerCase()]) {
    return lenwyreply("📑 *Masukkan Modenya*")}
 if (kuismath.hasOwnProperty(m.sender.split('@')[0])) lenwyreply('⚠️ *Masih Ada Sesi Yang Belum Diselesaikan!*')
 let { genMath, modes } = require('../src/WhatsApp/math.js')
 if (!text) lenwyreply `Mode: ${Object.keys(modes).join(' | ')}\nContoh penggunaan: ${prefix}math medium`
 let result = await genMath(text.toLowerCase())
 lenwy.sendText(from, `⚔ *Berapa Hasil Dari : ${result.soal.toLowerCase()}*?\n\n🕒 *Waktu : ${(result.waktu / 1000).toFixed(2)} detik*`, m).then(() => {
 kuismath[m.sender.split('@')[0]] = result.jawaban
 })
 await sleep(result.waktu)
 if (kuismath.hasOwnProperty(m.sender.split('@')[0])) {
 console.log("Jawaban: " + result.jawaban)
 lenwyreply("🕒 *Waktu Habis*\n🎁 *Jawaban :* " + kuismath[m.sender.split('@')[0]])
 delete kuismath[m.sender.split('@')[0]]
 }
}
break

case 'ttc': case 'ttt': case 'tictactoe': {
  if (timeoutMessage) return lenwyreply(timeoutMessage);
if (isBan) return lenwyreply(mess.ban)
 let TicTacToe = require("../lib/tictactoe.js")
this.game = this.game ? this.game : {}
if (Object.values(this.game).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) throw '⚠️ *Kamu Masih Didalam Permainan*'
let room = Object.values(this.game).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
if (room) {
lenwyreply('⚔ *Lawan Bermain Ditemukan*')
room.o = from
room.game.playerO = m.sender
room.state = 'PLAYING'
let arr = room.game.render().map(v => {
return {
X: '❌',
O: '⭕',
1: '1️⃣',
2: '2️⃣',
3: '3️⃣',
4: '4️⃣',
5: '5️⃣',
6: '6️⃣',
7: '7️⃣',
8: '8️⃣',
9: '9️⃣',
}[v]
})
let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

Menunggu @${room.game.currentTurn.split('@')[0]}

Ketik *nyerah* untuk menyerah dan mengakui kekalahan`
if (room.x !== room.o) await lenwy.sendText(room.x, str, m, { mentions: parseMention(str) } )
await lenwy.sendText(room.o, str, m, { mentions: parseMention(str) } )
} else {
room = {
id: 'tictactoe-' + (+new Date),
x: from,
o: '',
game: new TicTacToe(m.sender, 'o'),
state: 'WAITING'
}
if (text) room.name = text
lenwyreply('⚔ *Menunggu Lawan Bermain*' + (text ? ` mengetik command dibawah ini ${prefix}${command} ${text}` : ''))
this.game[room.id] = room
}
}
break

case 'del':
case 'delete':{
if (timeoutMessage) return lenwyreply(timeoutMessage);
lenwy.sendMessage(m.chat,
{
delete: {
remoteJid: m.chat,
fromMe: true,
id: m.quoted.id,
participant: m.quoted.sender
}
})
}
break

default:
if (isCmd && budy.toLowerCase() != undefined) {
if (m.isBaileys) return
if (from.endsWith('broadcast')) return
let msgs = global.db.data.database
if (!(budy.toLowerCase() in msgs)) return
lenwy.copyNForward(from, msgs[budy.toLowerCase()], true)}}
} catch (err) {
console.log(util.format(err))
let e = String(err)
lenwy.sendMessage('6288225464285' + "@s.whatsapp.net", { text: `⚠️ *Ada Yang Error Nih! Di Bagian :* ` + util.format(e), 
contextInfo:{
forwardingScore: 9999999, 
isForwarded: true
}})
}}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.green(`📑  Update : ${__filename}`))
delete require.cache[file]
require(file)
})
