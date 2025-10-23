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
const FormData = require('form-data');
const fs = require('fs');

module.exports = async function tracemoe(imageInput) {
  try {
    let data = new FormData();
    
    if (imageInput.startsWith('http')) {
      const response = await axios.get(imageInput, { responseType: 'stream' });
      data.append('image', response.data);
    } else {
      if (!fs.existsSync(imageInput)) throw new Error('File not found');
      data.append('image', fs.createReadStream(imageInput));
    }

    // Thanks To Shannz
    const config = {
      method: 'POST',
      url: 'https://api2.trace.moe/search?anilistInfo=2&cutBorders=1',
      headers: {
        ...data.getHeaders(),
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        'Accept': 'application/json'
      },
      data: data
    };

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error('[TRACE.MOE ERROR]', error.message);
    throw error;
  }
};