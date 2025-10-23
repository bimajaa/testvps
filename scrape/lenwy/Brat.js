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

const BratImage = async (prompt = "Avosky", font_text = "100", blur_level = "5") => { // Thanks To Avosky
  const url = 'https://www.bestcalculators.org/wp-admin/admin-ajax.php';

  const headers = {
    'authority': 'www.bestcalculators.org',
    'accept': '*/*',
    'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
    'origin': 'https://www.bestcalculators.org',
    'referer': 'https://www.bestcalculators.org/online-generators/brat-text-generator/',
    'user-agent': 'Postify/1.0.0',
    'x-requested-with': 'XMLHttpRequest',
  };

  const data = new URLSearchParams({
    'action': 'generate_brat_text',
    'text': prompt,
    'fontSize': font_text,
    'blurLevel': blur_level,
  });

  try {
    const response = await axios.post(url, data.toString(), { headers });
    if (response.status !== 200) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return `data:image/png;base64,${response.data}`;
  } catch (error) {
    console.error('Error fetching brat image:', error);
    throw error;
  }
};

module.exports = BratImage;
