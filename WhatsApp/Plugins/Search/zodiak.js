const axios = require("axios");

class Command {
  constructor() {
    this.command = "zodiak";
    this.alias = [];
    this.category = ["Search"];
    this.description = "🔮 Cek Ramalan Zodiak!";
  }

  run = async (len, { lenwy, text }) => {
    const zodiacSigns = [
      "aries", "taurus", "gemini", "cancer", "leo", "virgo",
      "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
    ];

    if (!text) {
      return lenwy.sendMessage(
        len.chat,
        {
          text: `🔍 *Masukkan Nama Zodiakmu!*`
        },
        { quoted: len }
      );
    }

    const sign = text.toLowerCase();
    if (!zodiacSigns.includes(sign)) {
      return lenwy.sendMessage(
        len.chat,
        {
          text: `⚠️ *Zodiak Tidak Ditemukan!*`
        },
        { quoted: len }
      );
    }

    try {
      const { data } = await axios.get(`https://horoscope-app-api.vercel.app/api/v1/get-horoscope/daily?sign=${sign}`);
      const { date, horoscope_data } = data.data;

      const caption = `🔮 *Ramalan Zodiak Harian*\n\n` +
        `*Zodiak :* _${sign.charAt(0).toUpperCase() + sign.slice(1)}_\n` +
        `*Tanggal :* _${date}_\n\n` +
        `*Ramalan :*\n_${horoscope_data}_`;

      await lenwy.sendMessage(
        len.chat,
        { text: caption },
        { quoted: len }
      );
    } catch (error) {
      console.error(error);
      lenwy.sendMessage(
        len.chat,
        { text: "❌ *Terjadi kesalahan saat mengambil data ramalan zodiak!*" },
        { quoted: len }
      );
    }
  };
}

module.exports = new Command();