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

const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeFbdl(fbUrl) {
    const postUrl = 'https://getmyfb.com/process'; // Thanks To Avosky
    const data = new URLSearchParams({
        id: fbUrl,
        locale: 'id',
        'HX-Request': 'true',
        'HX-Trigger': 'form',
        'HX-Target': 'target',
        'HX-Current-URL': 'https://getmyfb.com/id',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
    });

    try {
        const response = await axios.post(postUrl, data.toString(), {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            }
        });

        const $ = cheerio.load(response.data);
        const downloadLinks = [];

        $('.results-list-item').each((index, element) => {
            const label = $(element).text().trim();
            const link = $(element).find('a').attr('href');

            if (label.includes('360p(SD)') || label.includes('720p(HD)')) {
                downloadLinks.push({ 
                    label: label.replace(/\s+/g, ' '), 
                    link 
                });
            }
        });

        return downloadLinks;
    } catch (error) {
        throw new Error(`Error scraping FBDL: ${error.message}`);
    }
}

async function LenwyFbdl(req, res) {
    const fbUrl = req.query.url;
    if (!fbUrl) {
        return res.status(400).json({ 
            success: false, 
            message: 'URL Facebook diperlukan!' 
        });
    }

    try {
        const downloadLinks = await scrapeFbdl(fbUrl);
        if (downloadLinks.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Link unduhan tidak ditemukan!' 
            });
        }

        return res.status(200).json({ 
            success: true, 
            message: 'Link unduhan berhasil diambil.',
            data: downloadLinks 
        });
    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
}

module.exports = { LenwyFbdl };
