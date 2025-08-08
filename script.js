const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const recordBtn = document.getElementById('record-btn');

let mediaRecorder;
let audioChunks = [];

// Dodawanie wiadomości tekstowych
function appendMessage(text, isAudio = false) {
  const message = document.createElement('div');
  message.className = 'message';
  
  if (isAudio) {
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.src = text;
    message.appendChild(audio);
  } else {
    message.textContent = text;
  }
  
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  const text = messageInput.value.trim();
  if (!text) return;
  appendMessage(text);
  messageInput.value = '';
});

// Obsługa nagrywania głosu
recordBtn.addEventListener('pointerdown', async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    
    mediaRecorder.ondataavailable = e => {
      if (e.data.size > 0) {
        audioChunks.push(e.data);
      }
    };
    
    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      const audioUrl = URL.createObjectURL(audioBlob);
      appendMessage(audioUrl, true);
    };
    
    mediaRecorder.start();
    recordBtn.textContent = '⏺ Nagrywam...';
  } catch (err) {
    alert('Brak dostępu do mikrofonu.');
    console.error(err);
  }
});

recordBtn.addEventListener('pointerup', () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    recordBtn.textContent = '🎤';
  }
});