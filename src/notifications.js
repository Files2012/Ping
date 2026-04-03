/**
 * notifications.js — Ping. Notification System
 * 
 * Cara pakai di main.js:
 *   PingNotif.show({ from: 'Nama / ID', text: 'isi pesan', chatId: 'peer_id_atau_group_id' });
 * 
 * Panggil ini setiap kali pesan masuk (di dalam conn.on('data', ...) atau Gun listener).
 * PingNotif.setActiveChat(id) dipanggil saat user buka chat tertentu.
 * PingNotif.setActiveChat(null) saat tidak ada chat yang terbuka.
 */

const PingNotif = (() => {
  let _activeChatId = null;
  let _unread = {};       // { chatId: count }
  let _permGranted = false;

  // ── Request Browser Notification Permission ──────────────────────────────
  function requestPermission() {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'granted') { _permGranted = true; return; }
    if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(p => { _permGranted = p === 'granted'; });
    }
  }

  // ── In-app Toast Banner ───────────────────────────────────────────────────
  function _showBanner({ from, text, chatId }) {
    // Hapus banner lama kalau ada
    const old = document.getElementById('pn-banner');
    if (old) old.remove();

    const el = document.createElement('div');
    el.id = 'pn-banner';
    el.className = 'pn-banner';
    el.innerHTML = `
      <div class="pn-b-left">
        <div class="pn-b-dot"></div>
      </div>
      <div class="pn-b-body">
        <div class="pn-b-from">${_esc(from)}</div>
        <div class="pn-b-text">${_esc(text)}</div>
      </div>
      <button class="pn-b-close" onclick="this.parentElement.remove()">✕</button>
    `;

    // Klik banner → buka chat yang bersangkutan
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('pn-b-close')) return;
      el.remove();
      // Trigger buka chat — fungsi ini perlu ada di main.js
      if (typeof openChatById === 'function') openChatById(chatId);
    });

    document.body.appendChild(el);

    // Auto-dismiss setelah 4 detik
    setTimeout(() => { el.classList.add('pn-banner-out'); setTimeout(() => el.remove(), 350); }, 4000);
  }

  // ── Browser Notification (hanya saat tab tidak aktif) ─────────────────────
  function _browserNotif({ from, text }) {
    if (!_permGranted || document.hasFocus()) return;
    try {
      const n = new Notification(`Ping. — ${from}`, {
        body: text,
        icon: 'picture.png',
        tag: 'ping-msg',
        renotify: true,
        silent: false,
      });
      n.onclick = () => { window.focus(); n.close(); };
    } catch (_) {}
  }

  // ── Badge Count di Inbox ──────────────────────────────────────────────────
  function _updateBadge(chatId) {
    const count = _unread[chatId] || 0;

    // Cari inbox item dengan data-id matching
    const item = document.querySelector(`.ib-item[data-id="${chatId}"]`);
    if (!item) return;

    let badge = item.querySelector('.pn-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'pn-badge';
      item.appendChild(badge);
    }

    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : count;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }

  // ── Escape HTML ───────────────────────────────────────────────────────────
  function _esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Public API ────────────────────────────────────────────────────────────

  /**
   * Panggil ini setiap ada pesan baru masuk.
   * @param {object} opts
   * @param {string} opts.from   — nama / label pengirim
   * @param {string} opts.text   — preview teks pesan
   * @param {string} opts.chatId — peer ID / group ID (buat nge-track unread)
   */
  function show({ from, text, chatId }) {
    // Jangan notif kalau chat yang bersangkutan lagi aktif & window fokus
    if (_activeChatId === chatId && document.hasFocus()) return;

    // Tambah unread count
    _unread[chatId] = (_unread[chatId] || 0) + 1;
    _updateBadge(chatId);

    // Tampilkan banner in-app
    _showBanner({ from, text: text.length > 60 ? text.slice(0, 57) + '…' : text, chatId });

    // Browser notification (kalau tab tidak aktif)
    _browserNotif({ from, text });

    // Update judul tab dengan total unread
    _updateTabTitle();
  }

  /**
   * Panggil ini saat user membuka / berpindah chat.
   * @param {string|null} chatId
   */
  function setActiveChat(chatId) {
    _activeChatId = chatId;
    if (chatId) {
      _unread[chatId] = 0;
      _updateBadge(chatId);
    }
    _updateTabTitle();
  }

  /**
   * Reset semua unread (misal saat logout / reconnect)
   */
  function clearAll() {
    _unread = {};
    _activeChatId = null;
    document.querySelectorAll('.pn-badge').forEach(b => b.remove());
    _updateTabTitle();
  }

  // ── Update judul tab browser ───────────────────────────────────────────────
  function _updateTabTitle() {
    const total = Object.values(_unread).reduce((a, b) => a + b, 0);
    document.title = total > 0 ? `(${total}) Ping.` : 'Ping.';
  }

  // Init: request permission saat module di-load
  requestPermission();

  return { show, setActiveChat, clearAll, requestPermission };
})();
