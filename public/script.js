const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// FUNGSI BARU: Mengubah simbol Markdown menjadi HTML
function parseMarkdown(text) {
    return text
        // 1. Ubah **teks** menjadi <strong>teks</strong> (Bold)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // 2. Ubah *teks* menjadi <em>teks</em> (Italic)
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        // 3. Ubah baris baru (\n) menjadi <br> agar paragraf rapi
        .replace(/\n/g, '<br>');
}

// Fungsi untuk menambahkan bubble chat ke layar
function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);

    if (sender === 'bot') {
        // Jika dari Bot: Render sebagai HTML agar efek bold/paragraf muncul
        msgDiv.innerHTML = parseMarkdown(text);
    } else {
        // Jika dari User: Tetap text biasa demi keamanan (mencegah kode jahat/XSS)
        msgDiv.textContent = text;
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv; 
}

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const userMessage = input.value.trim();
    if (!userMessage) return;

    // 1. Tampilkan pesan user
    appendMessage('user', userMessage);
    input.value = '';

    // 2. Tampilkan placeholder "Gemini is thinking..."
    // Kita simpan elemen ini di variabel agar bisa di-update nanti
    const botMessageElement = appendMessage('bot', 'Gemini is thinking...');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                conversation: [{ role: 'user', text: userMessage }]
            })
        });

        const data = await response.json();

        if (response.ok && data.result) {
            // UPDATE: Gunakan innerHTML + parseMarkdown untuk menampilkan jawaban rapi
            botMessageElement.innerHTML = parseMarkdown(data.result);
        } else {
            botMessageElement.textContent = 'Sorry, no response received.';
        }

    } catch (error) {
        console.error('Error:', error);
        botMessageElement.textContent = 'Failed to get response from server.';
    } finally {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});