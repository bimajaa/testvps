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

  async function webtoons(query) {
    return new Promise((resolve, reject) => {
      axios.get(`https://www.webtoons.com/id/search?keyword=${encodeURIComponent(query)}`)
        .then(({ data }) => {
          const $ = cheerio.load(data);
          const hasil = [];
          
          $('#content > div.card_wrap.search._searchResult > ul > li').each((a, b) => {
            const result = {
              status: 200,
              judul: $(b).find('> a > div > p.subj').text(),
              like: $(b).find('> a > div > p.grade_area > em').text(),
              creator: $(b).find('> a > div > p.author').text(),
              genre: $(b).find('> a > span').text(),
              thumbnail: $(b).find('> a > img').attr('src'),
              url: $(b).find('> a').attr('href')
            };
            hasil.push(result);
          });

          resolve(hasil);
        })
        .catch(reject);
    });
  }

module.exports = webtoons;