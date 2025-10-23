/*  

  Made By Lenwy
  Base : Lenwy
  WhatsApp : wa.me/6283829814737
  Telegram : t.me/ilenwy
  Youtube : @Lenwy

  Channel : https://whatsapp.com/channel/0029VaGdzBSGZNCmoTgN2K0u

  Copy Code?, Recode?, Rename?, Reupload?, Reseller? Taruh Credit Ya :D

  Deskripsi: Fungsi Untuk Mengambil Daftar Surah
  Mohon Untuk Tidak Menghapus Watermark Di Dalam Kode Ini

*/

const axios = require('axios');
const cheerio = require('cheerio');

async function LenwySurah(no) {
  try {
    const { data } = await axios.get(`https://kalam.sindonews.com/surah/${encodeURIComponent(no)}`);
    const $ = cheerio.load(data);

    const result = {
      audio: '',
      ayat: [],
    };

    $('div.breadcrumb-new > ul > li:nth-child(5)').each((index, element) => {
      result.audio = $(element).find('a').attr('href').replace('surah', 'audioframe');
    });

    $('div.ayat-arab').each((index, element) => {
      const arab = $(element).text();
      const indo = $('li > div.ayat-text').eq(index).text().replace(',', '').trim();
      const latin = $('div.ayat-latin').eq(index).text().trim();

      result.ayat.push({
        arab,
        indo,
        latin
      });
    });

    return result;
  } catch (error) {
    throw new Error('⚠️ Terjadi Kesalahan Saat Mengambil Data Surah');
  }
}

module.exports = LenwySurah;
