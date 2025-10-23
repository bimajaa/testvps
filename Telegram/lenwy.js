/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

*/

require('../database/Telegram/LenwyMenu')
const axios = require('axios')
const cheerio = require('cheerio')
const chalk = require('chalk')
const puppeteer = require('puppeteer')
const fs = require('fs')
const path = require('path')
const databasePath = path.join('database')
const TelegramBot = require('node-telegram-bot-api')
const config = require('./config.json')
const lenwy = new TelegramBot(config.telegramToken, { polling: true })
const { isUrl } = require('../lib/myfunc')

// Thumbnail
const Thumb = path.join('database', 'Telegram', 'Image', 'menu.jpg')

// Scrape
const Ai4Chat = require('../scrape/lenwy/Ai4Chat')
const { Felo } = require('../scrape/lenwy/Felo')
const JavaScript = require('../scrape/lenwy/Javascript')
const HTML5 = require('../scrape/lenwy/Html')
const Guardian = require('../scrape/lenwy/GuardianTales')
const { error } = require('console')

// Daftar Warna
const listcolor = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']

// Message
lenwy.on('message', async (msg) => {
    const randomcolor = listcolor[Math.floor(Math.random() * listcolor.length)]
    const chatId = msg.chat.id
    const username = msg.from.username || 'Unknown User'
    const firstName = msg.from.first_name || 'No Name'
    const lastName = msg.from.last_name || ''
    const messageText = msg.text || 'No Text'

    // Pesan Dari Console
    console.log(chalk.yellow.bold('Credit : Lenwy'),
        chalk.cyan('[ Telegram ]'),
        chalk[randomcolor](`${firstName} ${lastName}`),
        chalk[randomcolor](`(${username})`),
        chalk[randomcolor](`:`),
        chalk.white(`${messageText}`)
    )

    try {
        const text = msg.text || ''
        const response = await handleTelegramMessage(msg, text, lenwy)
        if (response) {
            lenwy.sendMessage(chatId, response.text, response.options || {})
        }
    } catch (error) {
        console.error(`❌ Error: ${error.message}`)
        lenwy.sendMessage(chatId, '⚠️ Terjadi kesalahan')
    }
})

// Respon Untuk Fitur
lenwy.on('text', (msg) => {
    const chatId = msg.chat.id
    const command = msg.text.split(' ')[0] // Perintah Awal Case
    const query = msg.text.split(' ').slice(1).join(' ') // Query Setelah Case

    handleCommands(command, chatId, query, lenwy) // Hasil Respon
})

// Callback Untuk Tombol
lenwy.on('callback_query', (query) => {
    const chatId = query.message.chat.id
    const data = query.data

    const response = handleCallbackQuery(data)
    if (response) {
        lenwy.editMessageText(response.text, {
            chat_id: chatId,
            message_id: query.message.message_id,
            ...response.options,
        })
    }

    lenwy.answerCallbackQuery(query.id) // Informasi Tombol Di Tekan
})

async function tiktok2(query) {
    return new Promise(async (resolve, reject) => {
      try {
      const encodedParams = new URLSearchParams()
  encodedParams.set('url', query)
  encodedParams.set('hd', '1')
  
        const response = await axios({
          method: 'POST',
          url: 'https://tikwm.com/api/',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded charset=UTF-8',
            'Cookie': 'current_language=en',
            'User-Agent': 'Mozilla/5.0 (Linux Android 10 K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36'
          },
          data: encodedParams
        })
        const videos = response.data.data
          const result = {
            title: videos.title,
            cover: videos.cover,
            origin_cover: videos.origin_cover,
            no_watermark: videos.play,
            watermark: videos.wmplay,
            music: videos.music
          }
          resolve(result)
      } catch (error) {
        reject(error)
      }
    })
  }

// Menangani Case
const handleTelegramMessage = async (msg, text, lenwy) => {
    const chatId = msg.chat.id
    const username = msg.from.username || msg.from.first_name
    const query = msg.text.split(' ').slice(1).join(' ')

// Bagian Menu
switch (text.toLowerCase()) {
case '/start': case '/menu': {
const LenwyStart = `
☕ Lenwy Serenity
Telegram Bot To Solve Your Problems

📑 Information Bot :
Creator : Lenwy
Kontak : wa.me/6283829814737

- /Aimenu - Fitur AI
- /Downmenu - Fitur Downloader
- /Searchmenu - Fitur Search

⚠ Kalau Ada Error Bisa Chat Owner Ya!
`

const options = {
    caption: LenwyStart,
    parse_mode: 'Markdown',
    reply_markup: {
        inline_keyboard: [
            [
                { text: 'Chat Owner', url: 'https://wa.me/6283829814737' }, 
                { text: 'Saluran Whatsapp', url: 'https://www.whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u' }
            ],
            [{ text: 'Discord Server', url: 'https://discord.gg/WSEawJcRYu'}]
        ]
    }
}

lenwy.sendPhoto(chatId, Thumb, options)
return { text: `🎁 Hello ${username}`, }
}

case '/hi':
    return {
    text: `👋 Hai, ${username}! Ada yang bisa saya bantu?,`
}

case '/aimenu': {
    const options = {
    reply_markup: {
    inline_keyboard: [
        [{ text: 'Selanjutnya', callback_data: 'down_menu' }],
            ],
                },
            }
            return {
                text: menu.ai,
                options,
            }
        }

case '/downmenu': {
    const options = {
    reply_markup: {
    inline_keyboard: [
        [
            { text: 'Sebelumnya', callback_data: 'ai_menu' },
            { text: 'Selanjutnya', callback_data: 'search_menu' },
        ]
            ],
                },
            }
            return {
                text: menu.down,
                options,
            }
        }

case '/searchmenu': {
    const options = {
    reply_markup: {
    inline_keyboard: [
        [
            { text: 'Sebelumnya', callback_data: 'down_menu' },
            { text: 'Selanjutnya', callback_data: 'aimenu' },
        ]
            ],
                },
            }
            return {
                text: menu.search,
                options,
            }
        }


    }
}

// Handle Menu
const handleCallbackQuery = (data) => {
    switch (data) {
        case 'ai_menu': {
            const nextMenuOptions = {
                reply_markup: {
                    inline_keyboard: [
                    [
                        { text: 'Selanjutnya', callback_data: 'down_menu' },
                    ],
                ],
            },
        }
        return {
            text: menu.ai,
            options: nextMenuOptions,
            }
        }

        case 'down_menu': {
            const nextMenuOptions = {
                reply_markup: {
                    inline_keyboard: [
                    [
                        { text: 'Sebelumnya', callback_data: 'ai_menu' },
                        { text: 'Selanjutnya', callback_data: 'search_menu' },
                    ],
                ],
            },
        }
        return {
            text: menu.down,
            options: nextMenuOptions,
            }
        }

        case 'search_menu': {
            const nextMenuOptions = {
                reply_markup: {
                    inline_keyboard: [
                    [
                        { text: 'Sebelumnya', callback_data: 'down_menu' },
                        { text: 'Selanjutnya', callback_data: 'search_menu' },
                    ],
                ],
            },
        }
        return {
            text: menu.search,
            options: nextMenuOptions,
            }
        }

        default:
            return {
                text: `⚠️ Anda memilih: ${data}.,`
            }
    }
}

// Bagian Fitur
const handleCommands = (command, chatId, query, lenwy) => {
    const LenwyCommand = command.toLowerCase()
    switch (LenwyCommand) {
        case '/ai': {
            (async () => {
                if (!query) return lenwy.sendMessage(chatId, "☘️ Mau Nanya Apa Sama AI?")
                if (query.length > 500) return lenwy.sendMessage(chatId, "⚠ Maksimal 500 Karakter")
                
                lenwy.sendMessage(chatId, "☕ One Moment, Please...")
                
                try {
                    const lenai = await Ai4Chat(query)
                    if (!lenai) {
                        return lenwy.sendMessage(chatId, "⚠️ Tidak Ada Respons dari AI.")
                    }
                    lenwy.sendMessage(chatId, `📑 𝗟𝗲𝗻𝘄𝘆 ᴘᴏᴡᴇʀᴇᴅ ᴡɪᴛʜ ᴀɪ𝟺ᴄʜᴀᴛ\n\n${lenai}`, { parse_mode: "Markdown" })
                } catch (error) {
                    console.error("⚠ Error Saat Mendapatkan Data:", error.message)
                    lenwy.sendMessage(chatId, "⚠️ Terjadi Kesalahan Dalam Proses Permintaan.")
                }
            })()
        }
        break

        case '/js': case '/javascript': {
            (async () => {
                if (!query) {
                    return lenwy.sendMessage(chatId, "☘️ Mau Buat Apa Dengan JavaScript?")
                }
                if (query.length > 1000) {
                    return lenwy.sendMessage(chatId, "☘️ Maksimal 1000 Karakter")
                }

                lenwy.sendMessage(chatId, "☕ One Moment, Please...")

                try {
                    const result = await JavaScript(query)
                    if (!result) {
                        return lenwy.sendMessage(chatId, "⚠️ Tidak Ada Respons Dari AI.")
                    }

                    await lenwy.sendMessage(
                        chatId,
                        `📑 𝗟𝗲𝗻𝘄𝘆 ᴘᴏᴡᴇʀᴇᴅ ᴡɪᴛʜ ᴊᴀᴠᴀsᴄʀɪᴘᴛ\n\n${result}`,
                        { parse_mode: "Markdown" }
                    )
                } catch (error) {
                    console.error("⚠️ Error:", error.message)
                    lenwy.sendMessage(chatId, "⚠️ Terjadi Kesalahan.")
                }
            })()
        }
        break

            case '/html': {
                (async () => {
                    if (!query) {
                        return lenwy.sendMessage(chatId, "☘️ Mau Buat Apa Dengan HTML?")
                    }
                    if (query.length > 1000) {
                        return lenwy.sendMessage(chatId, "☘️ Maksimal 1000 Karakter")
                    }
    
                    lenwy.sendMessage(chatId, "☕ One Moment, Please...")
    
                    try {
                        const result = await HTML5(query)
                        if (!result) {
                            return lenwy.sendMessage(chatId, "⚠️ Tidak Ada Respons Dari AI.")
                        }
    
                        await lenwy.sendMessage(
                            chatId,
                            `📑 𝗟𝗲𝗻𝘄𝘆 ᴘᴏᴡᴇʀᴇᴅ ᴡɪᴛʜ ᴡɪᴛʜ ʜᴛᴍʟ\n\n${result}`,
                            { parse_mode: "Markdown" }
                        )
                    } catch (error) {
                        console.error("⚠️ Error:", error.message)
                        lenwy.sendMessage(chatId, "⚠️ Terjadi Kesalahan.")
                    }
                })()
            }
            break

        case '/felo': {
            (async () => {
                if (!query) return lenwy.sendMessage(chatId, "☘️ Mau Cari Apa Di Felo?")
                if (query.length > 1000) return lenwy.sendMessage(chatId, "⚠ Maksimal 1000 Karakter")
                
                lenwy.sendMessage(chatId, "☕ One Moment, Please")
                try {
                    const LenFelo = await Felo(query)
        
                    if (!LenFelo || LenFelo.error) {
                        return lenwy.sendMessage(chatId, "⚠ Terjadi Kesalahan")
                    }
        
                    let answer = LenFelo.answer && LenFelo.answer.trim() !== "" 
                        ? LenFelo.answer 
                        : "Tidak Ada Jawaban Yang Ditemukan."
                    
                    let sources = LenFelo.source && LenFelo.source.length > 0
                        ? `📑 *Sumber Yang Saya Gunakan*:\n${LenFelo.source
                            .filter(src => src.link && src.link.trim() !== "")
                            .slice(0, 5)
                            .map((src, i) => `_${src.link}_`)
                            .join("\n\n")}`
                        : "Tidak ada sumber yang tersedia."
        
                    await lenwy.sendMessage(chatId, `📑 𝗟𝗲𝗻𝘄𝘆 ᴘᴏᴡᴇʀᴇᴅ ᴡɪᴛʜ ғᴇʟᴏᴀɪ\n\n${answer}\n\n${sources}`, { parse_mode: "Markdown" })
                } catch (error) {
                    console.error("⚠ Error:", error.message)
                    lenwy.sendMessage(chatId, "⚠ Terjadi Kesalahan")
                }
            })()
        }
        break

    case '/tt': case '/tiktok': {
            (async () => {
            if (!query) return lenwy.sendMessage(chatId, `⚠ Masukkan Link TIktok!`)
            if (!isUrl(query)) return lenwy.sendMessage(chatId, '⚠️ Harap Masukkan Link Yang Valid!')
            
            lenwy.sendMessage(chatId, '☕ One Moment, Please')
            
            try {
                const res = await tiktok2(query)
                if (!res || !res.no_watermark || !res.music) {
                    return lenwy.sendMessage(chatId, "⚠️ Gagal Mengunduh")
                }
        
                const lenwycap = `🎁 Lenwy Tiktok Downloader`
        
                await lenwy.sendVideo(chatId, res.no_watermark, { 
                    caption: lenwycap, 
                    parse_mode: "Markdown",
                    filename: 'Lenwy-tiktok.mp4',
                    mime_type: 'video/mp4' 
                })
        
                await lenwy.sendAudio(chatId, res.music, {
                    caption: '🎁 Audio Dalam Video',
                    filename: 'Lenwy-tiktok.mp3',
                    mime_type: 'audio/mpeg',
                })
            } catch (error) {
                console.error("⚠️ Error :", error.message)
                lenwy.sendMessage(chatId, "⚠️ Terjadi Kesalahan ")
            }
        })()
        }
        break
        
        case '/gt': {
            (async () => {
                if (!query) return lenwy.sendMessage(chatId, "🔍 Mau Cari Karakter Apa di Guardian Tales?")
        
                try {
                    lenwy.sendMessage(chatId, "🔍 Mencari Karakter")
                    const character = await Guardian(query)
        
                    if (!character) {
                        lenwy.sendMessage(chatId, "⚠️ Karakter Tidak Ditemukan")
                    } else {
                        let characterInfo = ''
                        characterInfo += `*Nama :* _${character.name}_\n`
                        characterInfo += `*Elemen :* _${character.school || "Tidak diketahui"}_\n`
                        characterInfo += `*Group Buff :* _${character.groupBuff || "Tidak tersedia"}_\n`
                        characterInfo += `*Diperkenalkan :* _${character.introduced || "Tidak tersedia"}_\n\n`
        
                        characterInfo += `*=========================*\n\n`
        
                        characterInfo += `*Kemampuan :*\n`
                        characterInfo += `*Normal Attack :* _${character.skills.normalAtk.description}_\n\n`
                        characterInfo += `*Chain Skill :* _${character.skills.chainSkill.description}_\n\n`
                        characterInfo += `*Special Ability :* _${character.skills.specialAbility.description}_\n\n`
                        characterInfo += `*Ex Weapon :* _${character.skills.exWeapon.description}_\n\n`
        
                        characterInfo += `*=========================*\n\n`
        
                        if (character.metaRankings.length > 0) {
                            characterInfo += `*Peringkat Meta :*\n`
                            character.metaRankings.forEach((ranking) => {
                                characterInfo += `*${ranking.rankTitle}*\n`
                                characterInfo += `_Rank : ${ranking.rankNumber} | Top ${ranking.percentageTop}_\n`
                                if (ranking.additionalInfo) characterInfo += `_${ranking.additionalInfo}_\n`
                                characterInfo += `\n`
                            })
                        }
        
                        await lenwy.sendPhoto(chatId, character.imgSrc, { caption: characterInfo, parse_mode: "Markdown" })
                    }
                } catch (err) {
                    console.error(err)
                    lenwy.sendMessage(chatId, "⚠ Terjadi Kesalahan")
                }
            })()
         }
    break

    }
}
