const axios = require("axios");

class Command {
    constructor() {
        this.command = "cat";
        this.alias = [];
        this.category = ["Search"];
        this.description = "Dapatkan Gambar Kucing Lucu 🐱";
    }

    run = async (len, { lenwy }) => {
        try {
            let { data } = await axios.get("https://api.thecatapi.com/v1/images/search");
            let catImage = data[0].url;

            await lenwy.sendMessage(len.chat, {
                image: { url: catImage },
                caption: "☘ _Nih Kucing Lucu Buat Kamu!_"
            }, { quoted: len });
        } catch (err) {
            console.error(err);
            lenwy.sendMessage(len.chat, { text: "❌ Gagal mengambil gambar kucing!" }, { quoted: len });
        }
    };
}

module.exports = new Command();
