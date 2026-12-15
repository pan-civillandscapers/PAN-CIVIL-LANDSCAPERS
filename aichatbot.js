document.addEventListener('DOMContentLoaded', () => {
  const chatWindow = document.getElementById('chat-window');
  const chatHeader = document.querySelector('.chat-header');
  const closeButton = document.getElementById('chat-close-btn');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');
  const chatForm = document.getElementById('chat-form');
  const sendButton = document.getElementById('chat-send-btn');

  if (!chatWindow || !chatHeader || !chatInput || !chatBody || !chatForm) return;

  const messages = [];
  let sending = false;

  function appendMessage(message, sender) {
    const item = document.createElement('div');
    item.className = 'chat-message ' + sender;
    item.textContent = message;
    chatBody.appendChild(item);
    chatBody.scrollTop = chatBody.scrollHeight;
    return item;
  }

  async function sendMessage(message = chatInput.value) {
    const value = String(message || '').trim();
    if (!value || sending) return;

    messages.push({ role: 'user', content: value });
    appendMessage(value, 'user');
    chatInput.value = '';
    sending = true;
    chatInput.disabled = true;
    if (sendButton) sendButton.disabled = true;

    const pending = appendMessage('Thinking…', 'bot');

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messages.slice(-10) })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'The assistant could not respond. Please try again.');
      }
      if (typeof result.reply !== 'string' || !result.reply.trim()) {
        throw new Error('The assistant returned an empty response. Please try again.');
      }

      const reply = result.reply.trim();
      pending.textContent = reply;
      messages.push({ role: 'assistant', content: reply });
      chatBody.scrollTop = chatBody.scrollHeight;
    } catch (error) {
      pending.textContent = error.message || 'The assistant is temporarily unavailable. Please try again later.';
      pending.classList.add('error');
    } finally {
      sending = false;
      chatInput.disabled = false;
      if (sendButton) sendButton.disabled = false;
      chatInput.focus();
    }
  }

  chatForm.addEventListener('submit', event => {
    event.preventDefault();
    sendMessage();
  });

  chatHeader.addEventListener('click', event => {
    if (closeButton && event.target.closest('#chat-close-btn')) return;
    chatWindow.classList.toggle('minimized');
    if (closeButton) closeButton.textContent = chatWindow.classList.contains('minimized') ? '+' : '×';
  });

  if (closeButton) {
    closeButton.addEventListener('click', event => {
      event.stopPropagation();
      chatWindow.classList.toggle('minimized');
      closeButton.textContent = chatWindow.classList.contains('minimized') ? '+' : '×';
    });
  }

  window.sendQuickReply = sendMessage;
});
