/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

*/

const chalk = require('chalk')
const fs = require('fs')

// Menu
global.LenwyORI = (prefix) => {
return `
*Pencarian & Unduhan*
[+] Downmenu - Menu Download
[+] Searchmenu - Menu Search

⚠️ *Kalo Ada Error Bisa Chat Owner Ya*
`}

// global.storemenu = `*Store Menu*
// _[+] Sc_
// _[+] Pay_
// _[+] Panel_
// _[+] Order_
// _[+] List_
// _[+] Addtesti_
// _[+] Deltesti_
// _[+] Listtesti_
// _[+] Testimoni_
// _[+] Addlist_
// _[+] Dellist_
// _[+] Payment_
// _[+] Pesanan_
// _[+] Updatelist_`

// global.aimenu = `*Ai Menu*
// _[+] Ai_
// _[+] Py_
// _[+] Js_
// _[+] Lua_
// _[+] Php_
// _[+] Felo_
// _[+] Maid_
// _[+] HTML_
// _[+] Ailen_
// _[+] Docai_
// _[+] Debug_
// _[+] MuslimAi_
// _[+] Remini_
// _[+] Rangkum_`

// global.funmenu = `*Fun Menu*
// _[+] Truth_
// _[+] Dare_
// _[+] Rate_
// _[+] Apakah_
// _[+] Kapankah_
// _[+] Bisakah_
// _[+] Bagaimanakah_ 
// _[+] Gantengcek_
// _[+] Cekganteng_
// _[+] Cantikcek_
// _[+] Cekcantik_`

// global.rpgmenu = `*Rpg Menu*
// _[+] Cek_
// _[+] Beli_ 
// _[+] Toko_
// _[+] Koin_
// _[+] Bonus_ 
// _[+] Claim_
// _[+] Minum_
// _[+] Makan_
// _[+] Tidur_
// _[+] Status_ 
// _[+] Stamina_
// _[+] Bertani_
// _[+] Berburu_
// _[+] Berlatih_
// _[+] Dungeon_
// _[+] Pengawal_ 
// _[+] Menebang_
// _[+] Berdagang_
// _[+] Memancing_
// _[+] Menambang_`

// global.gamemenu = `*Game Menu*
// _[+] TTC_
// _[+] Deltc_
// _[+] Tebak Kata_
// _[+] Tebak Emoji_
// _[+] Tebak Gambar_
// _[+] Tebak Lirik_
// _[+] Tebak Kalimat_
// _[+] Tebak Lontong_
// _[+] Kuismath Noob_
// _[+] Kuismath Easy_
// _[+] Kuismath Medium_
// _[+] Kuismath Hard_
// _[+] Kuismath Extreme_
// _[+] Kuismath Imposibble_
// _[+] Kuismath Imposibble2_`

global.groupmenu = `*Group Menu*
_[+] Saran_
_[+] Totag_
_[+] Reportbug_
_[+] Antilinkgc on / off_
_[+] Antitoxic on / off_
_[+] Bcgc (textnya)_
_[+] Share (textnya)_
_[+] Hidetag (textnya)_
_[+] Kick (628xx)_
_[+] Add (628xx)_
_[+] Group close / open_
_[+] Promote (628xx)_
_[+] Demote (628xx)_
_[+] Sendlinkgc (628xx)_
_[+] Editgroup close / open_
_[+] Editinfo on / off_
_[+] Join (linknya)_
_[+] Editsubjek (textnya)_
_[+] Editdesk (textnya)_
_[+] Tagall (textnya)_
_[+] Inspect (linknya)_
_[+] Linkgroup_
_[+] Resetlinkgc_`

global.beritamenu = `*Berita Menu*
_[+] Inews_
_[+] Kontan_
_[+] KompasNews_
_[+] DetikNews_
_[+] DailyNews_`

global.randommenu = `*Random Menu*
_[+] IP_
_[+] Qc_
_[+] WO_
_[+] Afk_
_[+] Brat_
_[+] Brat2_
_[+] Bratvid_
_[+] Cwr_
_[+] Ocr_
_[+] Enc_ 
_[+] Acak_
_[+] Owner_
_[+] Nickff_
_[+] Puisi_
_[+] Pantun_
_[+] Qckode_
_[+] Sticker_
_[+] Topcmd_
_[+] Sewa_
_[+] Reminder_
_[+] Faktaunik_
_[+] Couple_
_[+] Meme_
_[+] Morse_
_[+] Setmenu_
_[+] Setmaid_
_[+] Setproduk_
_[+] Getname_
_[+] Getpic_
_[+] Readmore_
_[+] Kalkulator_`

global.downloadmenu = `*Download Menu*
_[+] Fbdl_
_[+] Igdl / Igdl2_
_[+] Tt / Tiktok_
_[+] Ttslide_
_[+] Ytmp3_
_[+] Ytmp4_`

global.searchmenu = `*Search Menu*
_[+] Ai_
_[+] Gt_
_[+] An1_
_[+] FFW_
_[+] Gsm_
_[+] Imdb_
_[+] Play_
_[+] Song_
_[+] Liga_
_[+] Obat_
_[+] Npms_
_[+] Film_
_[+] Cinema_
_[+] Steam_
_[+] Chord_
_[+] Lirik_
_[+] Cuaca_
_[+] Jarak_
_[+] InfoCh_
_[+] Google_
_[+] OpenAi_
_[+] Moewall_
_[+] Findmusic_
_[+] Yahooimg_
_[+] Alosehat_
_[+] Zerochan_
_[+] Caribuku_
_[+] Mcserver_
_[+] Webtoons_
_[+] WestManga_ 
_[+] Wikimedia_
_[+] Apksearch_
_[+] Otakudesu_
_[+] Playstore_
_[+] Samehadaku_
_[+] Samehadapage_
_[+] Drakorsearch_
_[+] Kodebahasa_`

global.ownermenu = `*Owner Menu*
_[+] Ban_
_[+] Self_
_[+] Public_
_[+] Getdb_
_[+] Getuser_
_[+] Timeout_
_[+] DeltImeout_ 
_[+] Addprem_
_[+] Cekidgc_
_[+] CreateQr_
_[+] DetectQr_
_[+] Addkoin_
_[+] Delkoin_
_[+] Addstamina_
_[+] Delstamina_
_[+] Addlimit_
_[+] Dellimit_
_[+] Resetkoin_
_[+] Resetlimit_
_[+] Resetsession_`

global.antimenu = `*Anti Menu*
_[+] Antich_
_[+] Antiwame_
_[+] Antilink_
_[+] Antipanel_
_[+] Antitoxic_
_[+] Antilinktt_
_[+] Antilinkyt_
_[+] Antilinkgc_
_[+] Antilinkgcv1_`

global.panelmenu = `*Panel Menu*
_[+] 1Gb_
_[+] 2Gb_
_[+] 3Gb_ 
_[+] 4Gb_
_[+] 5Gb_
_[+] 6Gb_
_[+] 7Gb_
_[+] 8Gb_
_[+] 9Gb_
_[+] 10Gb_
_[+] Unli_
_[+] Delsrv_
_[+] Delusr_
_[+] Listsrv_
_[+] Listusr_`

global.weebsmenu = `*Weebs Menu*
_[+] Neko_
_[+] Waifu_ 
_[+] Pat_
_[+] Cry_
_[+] Hug_
_[+] Nom_
_[+] Awoo_
_[+] Kiss_
_[+] Kill_
_[+] Lick_
_[+] Bite_
_[+] Yeet_
_[+] Bonk_
_[+] Wink_
_[+] Poke_
_[+] Slap_
_[+] Bully_
_[+] Smile_
_[+] Wave_
_[+] Blush_
_[+] Smug_
_[+] Glomp_
_[+] Happy_
_[+] Dance_
_[+] Cuddle_
_[+] Cringe_
_[+] Highfive_
_[+] Handhold_`

global.islamimenu = `*Islami Menu*
_[+] Doa_
_[+] Surah_
_[+] Jadwalsholat_
_[+] Asmaulhusna_
_[+] Ayatkursi_`

global.quotesmenu = `*Quotes Menu*
_[+] FML_
_[+] Bucin_
_[+] Quotes_
_[+] Motivasi_
_[+] Katabijak_
_[+] Katacinta_
_[+] Katagalau_
_[+] Katahacker_
_[+] Katailham_
_[+] Katasenja_
_[+] Katasindiran_
_[+] Quotesanime_
_[+] Quotespubg_
_[+] Quotesislamic_`

global.convertmenu = `*Convert Menu*
_[+] Wm_
_[+] Tourl_
_[+] ToFile_
_[+] Remini_
_[+] Img2Txt_
_[+] Img2Promt_
_[+] Removebg_`

global.favmenu = `*Favorite Menu*
_[+] Ai_
_[+] Wm_
_[+] WO_
_[+] S_
_[+] Hd_
_[+] Play_
_[+] Remini_
_[+] Ig (Linknya)_
_[+] Tiktok (Linknya)_
_[+] Ytmp3 (Linknya)_
_[+] Ytmp4 (linknya)_`

global.custommenu = `*Custom Menu*
_[+] Thumb_
_[+] Onlygc_
_[+] AutoSholat_`

let file = require.resolve(__filename)
fs.watchFile(file, () => {
    fs.unwatchFile(file)
    console.log(chalk.redBright(`Update ${__filename}`))
    delete require.cache[file]
    require(file)
})