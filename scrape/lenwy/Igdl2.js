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

const https = require('https');
const cheerio = require('cheerio');

async function downloadGram(urlInsta) {
    if (!urlInsta) throw "Mana URL-nya?";

    const payload = new URLSearchParams();
    payload.append('url', urlInsta);

    const requestData = {
        hostname: 'api.downloadgram.app',
        path: '/media',
        method: 'POST',
        headers: {
            'accept-language': 'id-ID',
            'content-length': payload.toString().length,
            'content-type': 'application/x-www-form-urlencoded',
            'origin': 'https://downloadgram.app',
            'priority': 'u=0',
            'referer': 'https://downloadgram.app/',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-site',
            'te': 'trailers',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    };

    return new Promise((resolve, reject) => {
        const req = https.request(requestData, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                const $ = cheerio.load(responseData);
                const resultData = {};

                const videoElement = $('div.download-items');
                if (videoElement.length > 0) {
                    resultData.urlVideo = videoElement.find('video').attr('src');
                    resultData.urlButton = videoElement.find('a').attr('href');
                } else {
                    const imageElement = $('img');
                    if (imageElement.length > 0) {
                        resultData.thumb = imageElement.attr('src');
                        resultData.video = $('a').attr('href');
                    }
                }

                // Membersihkan karakter escape
                Object.keys(resultData).forEach((i) => {
                    if (resultData[i]) {
                        resultData[i] = resultData[i].replace(/\\\\"/g, '').replace(/\\"/g, '');
                    }
                });

                if (Object.keys(resultData).length === 0) {
                    return reject("Gagal mengambil media. Coba gunakan URL lain.");
                }

                resolve(resultData);
            });
        });

        req.on('error', (error) => {
            console.error("[SCRAPER ERROR]:", error);
            reject("Terjadi kesalahan saat mengambil media.");
        });

        req.write(payload.toString());
        req.end();
    });
}

module.exports = { downloadGram };