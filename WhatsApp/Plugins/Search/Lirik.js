const axios = require("axios");

class Command {
  constructor() {
    this.command = "lirik2";
    this.alias = [];
    this.category = ["Search"];
    this.description = "Cari Lirik lagu 🎵";
  }

  run = async (len, { lenwy, text }) => {
    if (!text) {
      return lenwy.sendMessage(len.chat, { text: `🎵 *Masukkan Judul Lagu*` }, { quoted: len });
    }

    try {
      const { data } = await axios.get(`https://api.lyrics.ovh/v1/${encodeURIComponent(text.split(" - ")[0])}/${encodeURIComponent(text.split(" - ")[1] || text)}`);
      
      if (!data || !data.lyrics) {
        return lenwy.sendMessage(len.chat, { text: "❌ *Lirik tidak ditemukan!*" }, { quoted: len });
      }

      let potongLirik = data.lyrics.length > 4000 ? data.lyrics.substring(0, 4000) + "\n\n_(Lirik Dipotong Karena Terlalu Panjang)_" : data.lyrics;

      return lenwy.sendMessage(len.chat, {
        text: `🎶 *Lirik Lagu:* _${text}_\n\n${potongLirik}`
      }, { quoted: len });

    } catch (error) {
      console.error(error);
      return lenwy.sendMessage(len.chat, { text: "⚠️ *Gagal mengambil lirik! Mungkin judul tidak ditemukan.*" }, { quoted: len });
    }
  };
}

module.exports = new Command();
