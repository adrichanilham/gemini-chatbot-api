# 🤖 Gemini AI Chatbot Integration

Simple AI Chatbot built with **Node.js (Express)** and **Vanilla JavaScript**, integrated with Google's **Gemini 2.5 Flash Model**.

## 📸 Screenshots

### Tampilan Antarmuka (Frontend)
Chatbot mampu merender format Markdown (Bold, Italic, Paragraf) untuk respons yang lebih rapi.
![Tampilan Chatbot](Dokumentasi-hasil/demo-chat.png)

### Pengujian Backend (Postman)
Endpoint API berjalan sukses dan terhubung ke Google Server.
![Tes Postman](Dokumentasi-hasil/demo-postman.png)

## ✨ Fitur
* **Integrasi Gemini API:** Menggunakan model `gemini-2.5-flash` untuk respon cepat dan cerdas.
* **Markdown Parsing:** Mengubah format teks AI (seperti `**bold**`) menjadi HTML yang enak dibaca.
* **Express Backend:** Menangani request API secara aman (API Key tersimpan di server).
* **Responsive UI:** Tampilan chat yang bersih dan responsif.

## 🛠️ Tech Stack
* **Backend:** Node.js, Express.js
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **AI:** Google Generative AI SDK (`@google/genai`)

## 🚀 Cara Menjalankan Project

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/username-anda/gemini-chatbot-api.git](https://github.com/username-anda/gemini-chatbot-api.git)
    cd gemini-chatbot-api
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**
    Buat file `.env` di root folder dan masukkan API Key Gemini Anda:
    ```env
    GEMINI_API_KEY=masukkan_api_key_anda_disini
    PORT=3000
    ```

4.  **Jalankan Server**
    ```bash
    node index.js
    ```
    Buka browser dan kunjungi `http://localhost:3000`.

## 📂 Struktur Folder