const axios = require("axios");

class Command {
    constructor() {
        this.command = "dog";
        this.alias = [];
        this.category = ["Search"];
        this.description = "Dapatkan Gambar Anjing Lucu 🐶";
    }

    run = async (len, { lenwy }) => {
        try {
            let { data } = await axios.get("https://api.thedogapi.com/v1/images/search");
            let dogImage = data[0].url;

            await lenwy.sendMessage(len.chat, {
                image: { url: dogImage },
                caption: "☘ _Nih Anjing Lucu Buat Kamu!_"
            }, { quoted: len });
        } catch (err) {
            console.error(err);
            lenwy.sendMessage(len.chat, { text: "❌ Gagal mengambil gambar anjing!" }, { quoted: len });
        }
    };
}

module.exports = new Command();
