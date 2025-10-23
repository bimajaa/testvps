const axios = require("axios");

class Command {
    constructor() {
        this.command = "wuwa";
        this.alias = ["wuthering"];
        this.category = ["Search"];
        this.description = "Cek karakter Wuthering Waves";
    }

    run = async (len, { lenwy, text }) => {
        try {
            let charactersList = [
                "Aalto", "Baizhi", "Calcharo", "Changli", "Chixia", "Danjin",
                "Encore", "Jianxin", "Jinhsi", "Jiyan", "Lingyang", "Mortefi",
                "Rover", "Sanhua", "Shorekeeper", "Taoqi", "Verina",
                "Xiangli Yao", "Yangyang", "Yinlin", "Youhu", "Yuanwu", "Zhezhi"
            ];

            let capitalize = (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();

            if (!text) {
                return lenwy.sendMessage(len.chat, { text: `🔍 *Mau Cari Karakter Apa Di Wuthering Waves?*` }, { quoted: len });
            }

            if (!charactersList.includes(capitalize(text))) {
                return lenwy.sendMessage(len.chat, { text: `⚠️ *Karakter Tidak Ditemukan!*` }, { quoted: len });
            }

            let { data: characters } = await axios.get(`https://api.resonance.rest/characters/${capitalize(text)}`);

            let weaponType = characters.weapon.replace(/\s+/g, "%20");
            let { data: weaponData } = await axios.get(`https://api.resonance.rest/weapons/${weaponType}`);

            let weaponList = await Promise.all(
                weaponData.weapons.map(async (weaponName) => {
                    let { data: weaponDetails } = await axios.get(
                        `https://api.resonance.rest/weapons/${weaponType}/${encodeURIComponent(weaponName)}`
                    );
                    return `*Name : ${weaponDetails.name}*\n*Type : ${weaponDetails.type}*\n*Rarity : ${weaponDetails.rarity}*`;
                })
            );

            let caption =`*Name :* _${characters.name}_\n` +
                `*Attributes :* _${characters.attribute}_\n` +
                `*Weapons :* _${characters.weapon}_\n` +
                `*Rarity :* _${characters.rarity}_\n` +
                `*Class :* _${characters.class}_\n` +
                `*Birthday :* _${characters.birthday}_\n` +
                `*Birth Place :* _${characters.birthplace}_\n\n` +
                `*Quote :* _${characters.quote}_`;
                //`*[ ${characters.weapon.toUpperCase()} - INFO ]*\n\n` +
                //`${weaponList.join("\n\n")}`;

            await lenwy.sendMessage(len.chat, {
                image: { url: `https://api.resonance.rest/characters/${capitalize(text)}/portrait` },
                caption: caption
            }, { quoted: len });

        } catch (error) {
            console.error(error);
            lenwy.sendMessage(len.chat, { text: "❌ *Terjadi kesalahan saat mengambil data!*" }, { quoted: len });
        }
    };
}

module.exports = new Command();
