class Command {
    constructor() {
        this.command = "wheel";
        this.alias = [];
        this.category = ["Random"];
        this.description = "🎡 Putar Roda Untuk Memilih";
    }

    run = async (len, { lenwy, text }) => {
        try {
            if (!text || !text.includes(",")) {
                return lenwy.sendMessage(len.chat, {
                    text: `*☕ Contoh : Wheel Html, Css, Js*`
                }, { quoted: len });
            }

            let options = text.split(",").map(i => i.trim()).filter(Boolean);
            if (options.length < 2) {
                return lenwy.sendMessage(len.chat, {
                    text: `⚠️ *Minimal 2 Pilihan*`
                }, { quoted: len });
            }

            let chosen = options[Math.floor(Math.random() * options.length)];

            let caption = `🎁 *Menentukan Pilihan*\n` +
                          `*Pilihan :* _${options.join(", ")}_\n` +
                          `\n*Pilihan Yang Terpilih :* *${chosen.toUpperCase()}*`;

            await lenwy.sendMessage(len.chat, {
                text: caption
            }, { quoted: len });

        } catch (err) {
            console.error(err);
            return lenwy.sendMessage(len.chat, {
                text: `❌ *Terjadi kesalahan saat memutar roda!*`
            }, { quoted: len });
        }
    };
}

module.exports = new Command();