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

async function LenwyOchi(query) {
    try {
        const url = `https://ochinpo-helper.hf.space/yt?query=${encodeURIComponent(query)}`; // Thanks To Kayzu
        const response = await axios.get(url);
        
        if (response.data.success && response.data.result) {
            const result = response.data.result;
            return {
                success: true,
                data: {
                    type: result.type,
                    videoId: result.videoId,
                    url: result.url,
                    title: result.title,
                    description: result.description,
                    image: result.image,
                    thumbnail: result.thumbnail,
                    duration: result.duration,
                    ago: result.ago,
                    views: result.views,
                    author: result.author,
                    download: result.download,
                },
            };
        } else {
            return { success: false, message: 'Tidak ada data yang ditemukan!' };
        }
    } catch (error) {
        return { success: false, message: error.message };
    }
}

module.exports = LenwyOchi