import 'dotenv/config'; // [cite: 284]
import express from 'express'; // [cite: 285]
import cors from 'cors'; // [cite: 286]
import path from 'path'; // [cite: 866]
import { fileURLToPath } from 'url'; // [cite: 867]
import { GoogleGenAI } from "@google/genai"; // [cite: 287]

// Konfigurasi __dirname untuk ES Modules (karena type: module di package.json)
const __filename = fileURLToPath(import.meta.url); // [cite: 869]
const __dirname = path.dirname(__filename); // [cite: 871]

const app = express(); // [cite: 288]
// Inisialisasi Gemini dengan API Key dari .env
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }); // [cite: 289, 873]
const GEMINI_MODEL = "gemini-2.5-flash"; // [cite: 290, 874]

// Middleware
app.use(cors()); // [cite: 291]
app.use(express.json()); // [cite: 292]

// Middleware untuk melayani file statis (Frontend: HTML, CSS, JS)
// Ini penting agar Anda bisa membuka http://localhost:3000 di browser
app.use(express.static(path.join(__dirname, 'public'))); // 

// Endpoint API untuk Chatbot
app.post('/api/chat', async (req, res) => {
  try {
    // LOGGING TAMBAHAN: Cek apa yang diterima server
    console.log("1. Menerima Request Body:", JSON.stringify(req.body, null, 2));

    const { conversation } = req.body;
    
    // Cek apakah conversation ada
    if (!conversation) {
        throw new Error("Input 'conversation' tidak ditemukan di body request.");
    }
    
    if (!Array.isArray(conversation)) throw new Error('Messages must be an array!');

    const contents = conversation.map(({ role, text }) => ({
      role,
      parts: [{ text }]
    }));

    console.log("2. Mengirim ke Gemini...", contents);

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: { temperature: 0.9 }
    });

    console.log("3. Berhasil dapat respon dari Gemini");
    res.status(200).json({ result: response.text });

  } catch (e) {
    // PENTING: Tampilkan error lengkap di terminal
    console.error("!!! ERROR TERJADI !!!");
    console.error(e); 
    
    // Kirim pesan error spesifik ke frontend agar bisa dibaca di Network Tab
    res.status(500).json({ 
        error: e.message, 
        detail: "Cek terminal VS Code untuk log lengkap" 
    });
  }
});

// Menjalankan Server
const PORT = process.env.PORT || 3000; // [cite: 293]
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`)); // [cite: 294]