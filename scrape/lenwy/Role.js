const axios = require('axios')

async function ChatRoleplay(prompt, persona = "") {
    try {
        const messages = [
            { role: "system", content: persona || "Kamu adalah AI yang ramah dan suka membantu." },
            { role: "user", content: prompt }
        ];

        const { data } = await axios.post("https://ai.clauodflare.workers.dev/chat", {
            model: "@cf/openchat/openchat-3.5-0106",
            messages
        });

        return data.data.response.split("</think>").pop().trim();
    } catch (err) {
        console.error(err);
        return "⚠️ Gagal mendapatkan balasan dari AI.";
    }
}
module.exports = ChatRoleplay