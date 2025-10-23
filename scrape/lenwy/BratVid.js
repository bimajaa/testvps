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

const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { execSync } = require('child_process');

async function BratVid(text) {
    if (!text) {
        return { success: false, message: 'Teks tidak boleh kosong!' };
    }

    if (text.length > 250) {
        return { success: false, message: 'Karakter terbatas, maksimal 250 karakter!' };
    }

    const words = text.split(" ");
    const tempDir = path.resolve('lib');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
    const framePaths = [];

    try {
        for (let i = 0; i < words.length; i++) {
            const currentText = words.slice(0, i + 1).join(" ");

            const res = await axios.get(
                `https://brat.caliphdev.com/api/brat?text=${encodeURIComponent(currentText)}`, // Thanks To Kayzu
                { responseType: "arraybuffer" }
            );

            const framePath = path.join(tempDir, `frame${i}.mp4`);
            fs.writeFileSync(framePath, res.data);
            framePaths.push(framePath);
        }

        const fileListPath = path.join(tempDir, "filelist.txt");
        let fileListContent = "";

        for (let i = 0; i < framePaths.length; i++) {
            fileListContent += `file '${framePaths[i]}'\n`;
            fileListContent += "duration 0.7\n";
        }

        fileListContent += `file '${framePaths[framePaths.length - 1]}'\n`;
        fileListContent += "duration 2\n";

        fs.writeFileSync(fileListPath, fileListContent);

        const outputVideoPath = path.join(tempDir, "output.mp4");
        execSync(
            `ffmpeg -y -f concat -safe 0 -i ${fileListPath} -vf "fps=30" -c:v libx264 -preset ultrafast -pix_fmt yuv420p ${outputVideoPath}`
        );

        framePaths.forEach((frame) => {
            if (fs.existsSync(frame)) fs.unlinkSync(frame);
        });
        if (fs.existsSync(fileListPath)) fs.unlinkSync(fileListPath);

        return {
            success: true,
            message: 'Video berhasil dibuat!',
            filePath: outputVideoPath,
        };
    } catch (error) {
        console.error(error);
        return { success: false, message: 'Terjadi kesalahan saat membuat video!' };
    }
}

module.exports = BratVid;