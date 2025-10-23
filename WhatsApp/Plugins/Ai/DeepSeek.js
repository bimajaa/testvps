const axios = require("axios");

class Command {
    constructor() {
        this.command = "deepseek";
        this.alias = [];
        this.category = ["Ai"];
        this.description = "Tanya jawab Bersama DeepSeek 🐋";
    }

    run = async (len, { lenwy, text }) => {
        if (!text) {
            return lenwy.sendMessage(m.chat, { text: "☘ *Mau Tanya Apa Ke DeepSeek?*" }, { quoted: len });
        }

        try {
            let { data } = await axios.post("https://ai.clauodflare.workers.dev/chat", {
                model: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
                messages: [{ role: "user", content: text }]
            });

            if (!data.success) {
                return lenwy.sendMessage(m.chat, { text: "⚠️ Terjadi Kesalahan" }, { quoted: len });
            }

            let response = data.data.response.split("</think>").pop().trim();
            lenwy.sendMessage(m.chat, { text: `📑 𝗟𝗲𝗻𝘄𝘆 ᴘᴏᴡᴇʀᴇᴅ ᴡɪᴛʜ ᴅᴇᴇᴘsᴇᴇᴋ\n\n${response}` }, { quoted: m });

        } catch (error) {
            lenwy.sendMessage(m.chat, { text: "❌ Terjadi Kesalahan Saat Memproses Permintaan!" }, { quoted: len });
        }
    };
}

module.exports = new Command();