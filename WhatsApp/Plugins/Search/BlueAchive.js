const axios = require("axios");

class Command {
    constructor() {
        this.command = "bluearchive";
        this.alias = [];
        this.category = ["Search"];
        this.description = "Dapatkan informasi karakter Blue Archive 🎮";
    }

    run = async (len, { lenwy, text }) => {
        try {
            let { data: characters } = await axios.get("https://api.ennead.cc/buruaka/character");
            let charaList = characters.map((char) => char.name);
            let capitalize = (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();

            if (!text) {
                return lenwy.sendMessage(len.chat, { text: `🔍 *Mau Cari Karakter Apa Di Blue Archive?*` }, { quoted: len });
            }

            if (!charaList.includes(capitalize(text))) {
                return lenwy.sendMessage(len.chat, { text: `⚠️ *Karakter Tidak Ditemukan!*` }, { quoted: len });
            }

            let { data: characterData } = await axios.get(`https://api.ennead.cc/buruaka/character/${capitalize(text)}`);

            if (characterData.StatusCode) {
                return lenwy.sendMessage(len.chat, { text: "❌ *Karakter Tidak Ditemukan!*" }, { quoted: len });
            }

            let caption = `*Name :* _${characterData.character.name}_\n` +
                `*Age :* _${characterData.info.age}_\n` +
                `*Height :* _${characterData.info.height}_\n` +
                `*School :* _${characterData.info.school}_\n` +
                `*Year :* _${characterData.info.schoolYear}_\n` +
                `*Club :* _${characterData.info.club}_\n` +
                `*Birthday :* _${characterData.info.birthDate}_\n\n` +
                `*===============================*\n\n` +
                `*Base Star :* _${characterData.character.baseStar}_\n` +
                `*Rank :* _${characterData.character.rarity}_\n` +
                `*Role :* _${characterData.character.role}_\n\n` +
                `*===============================*\n\n` +
                `*Tipe :*\n` +
                `*Squad :* _${characterData.character.squadType}_\n` +
                `*Weapon :* _${characterData.character.weaponType}_\n` +
                `*Bullet :* _${characterData.character.bulletType}_\n` +
                `*Armor :* _${characterData.character.armorType}_`;

            await lenwy.sendMessage(len.chat, {
                image: { url: characterData.image.portrait },
                caption: caption
            }, { quoted: len });

        } catch (error) {
            console.error(error);
            lenwy.sendMessage(len.chat, { text: "❌ *Terjadi kesalahan saat mengambil data!*" }, { quoted: len });
        }
    };
}

module.exports = new Command();