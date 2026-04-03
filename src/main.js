/* ═══════════════════════════════════════════
   PING. main.js — P2P Chat App
   ═══════════════════════════════════════════ */

'use strict';

// ── Constants ─────────────────────────────
const SESSION_KEY = 'ping_session_v1';
const USERS_KEY   = 'ping_users_v1';
const PRIV_KEY    = 'ping_priv_v1';
const CHAT_KEY    = 'ping_chats_v1';

const AVATARS = ['😎','🐧','🦊','🐸','🤖','👾','🧠','🦁','🐼','🐙','🐯','🦄','🦋','🐬','🌚'];
const GROUP_ICONS = ['🕸️','🔥','⚡','🌍','🎮','🎵','💎','🛸','🌀','🏴'];

const GUN_PEERS = [
  'https://gun-manhattan.herokuapp.com/gun',
  'https://peer.wallie.io/gun',
  'https://gundb-relay-mlmr.onrender.com/gun'
];

const LANG = {
  id: { noChat:'Pilih user untuk mulai chat', radar:'Menghubungkan...', online:'Online', offline:'Offline',
        msgPlaceholder:'Ketik pesan...', noPeers:'Belum ada teman terhubung.',
        copied:'ID disalin!', connected:'Terhubung!', disconnected:'Terputus',
        grpCreated:'Grup dibuat!', loggedOut:'Keluar...', saving:'Tersimpan',
        pubRoom:'Public Room', groupChat:'Grup: ' },
  en: { noChat:'Select a user to start chat', radar:'Connecting...', online:'Online', offline:'Offline',
        msgPlaceholder:'Type a message...', noPeers:'No friends connected.',
        copied:'ID copied!', connected:'Connected!', disconnected:'Disconnected',
        grpCreated:'Group created!', loggedOut:'Logged out', saving:'Saved',
        pubRoom:'Public Room', groupChat:'Group: ' }
};

// ── State ──────────────────────────────────
let myUser    = null;   // { name, avatar, photo, username }
let myPeerId  = null;
let peer      = null;   // PeerJS instance
let gun       = null;   // Gun instance
let map       = null;   // OpenLayers map
let myPos     = null;   // { lat, lon }
let isOnline  = true;
let lang      = 'id';

let peers     = {};     // { peerId: { name, avatar, photo, conn, lat, lon, marker, overlay } }
let groups    = {};     // { groupId: { name, icon, members[], messages[] } }
let chats     = {};     // { chatId: { messages[], name, avatar, type:'dm'|'group'|'pub' } }
let activeChat = null;  // current chatId open

let mapPopupOverlay = null;
let resizing = false;

// ── Init ───────────────────────────────────
document.addEventListener('DOMContentLoaded', init);

function init() {
  applyTheme(localStorage.getItem('pt') || 'dark');
  lang = localStorage.getItem('pl') || 'id';

  const params = new URLSearchParams(location.search);
  const authMode = params.get('auth');
  const connectTo = params.get('connect');

  // Check session
  try {
    const sess = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    if (sess && users[sess.user]) {
      myUser = users[sess.user];
      startApp(connectTo);
      return;
    }
  } catch(e) {}

  // Show auth
  setLoader(false);
  showAuth(authMode === 'signup' ? 'reg' : 'login');
  buildAvatarPicker('regAvs', null, 'reg');
}

// ── LOADER ──────────────────────────────────
function setLoader(show, txt) {
  const el = document.getElementById('loader');
  const tx = document.getElementById('ldTxt');
  if (txt && tx) tx.textContent = txt;
  el.style.display = show ? 'flex' : 'none';
}

// ── AUTH ────────────────────────────────────
function showAuth(tab) {
  document.getElementById('authScreen').classList.remove('hide');
  swTab(tab || 'login');
}

function swTab(t) {
  document.getElementById('fLogin').classList.toggle('hide', t !== 'login');
  document.getElementById('fReg').classList.toggle('hide', t !== 'reg');
  document.getElementById('tabLogin').classList.toggle('on', t === 'login');
  document.getElementById('tabReg').classList.toggle('on', t === 'reg');
}

function doLogin() {
  const u = document.getElementById('lgU').value.trim();
  const p = document.getElementById('lgP').value;
  const err = document.getElementById('lgErr');
  if (!u || !p) { err.textContent = 'Isi semua field.'; return; }
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  const uu = users[u.toLowerCase()];
  if (!uu || uu.password !== hashPw(p)) { err.textContent = 'Username atau password salah.'; return; }
  err.textContent = '';
  myUser = uu;
  const rem = document.getElementById('remMe').checked;
  if (rem) localStorage.setItem(SESSION_KEY, JSON.stringify({ user: u.toLowerCase(), ts: Date.now() }));
  document.getElementById('authScreen').classList.add('hide');
  startApp(null);
}

function doRegister() {
  const name = document.getElementById('rgN').value.trim();
  const u    = document.getElementById('rgU').value.trim().toLowerCase();
  const p    = document.getElementById('rgP').value;
  const err  = document.getElementById('rgErr');
  if (!name || !u || !p) { err.textContent = 'Isi semua field.'; return; }
  if (p.length < 4) { err.textContent = 'Password min 4 karakter.'; return; }
  if (!/^[a-z0-9_]+$/.test(u)) { err.textContent = 'Username hanya huruf, angka, _'; return; }
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  if (users[u]) { err.textContent = 'Username sudah dipakai.'; return; }
  const selAv = document.querySelector('#regAvs .av-opt.sel');
  const avatar = selAv ? selAv.dataset.av : '😎';
  users[u] = { username: u, name, avatar, photo: null, password: hashPw(p) };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(SESSION_KEY, JSON.stringify({ user: u, ts: Date.now() }));
  err.textContent = '';
  myUser = users[u];
  document.getElementById('authScreen').classList.add('hide');
  startApp(null);
}

function doLogout() {
  localStorage.removeItem(SESSION_KEY);
  PingNotif.clearAll();
  if (peer) { try { peer.destroy(); } catch(e) {} }
  if (gun) { try { gun.off(); } catch(e) {} }
  showToast(t('loggedOut'));
  setTimeout(() => location.href = 'index.html', 600);
}

function hashPw(pw) {
  let h = 0;
  for (let i = 0; i < pw.length; i++) h = (Math.imul(31, h) + pw.charCodeAt(i)) | 0;
  return h.toString(36);
}

// ── APP START ────────────────────────────────
function startApp(connectTo) {
  setLoader(true, 'Memuat...');
  loadChats();
  renderSidebar();
  buildAvatarPicker('profAvs', myUser.avatar, 'prof');
  updatePrivUI();

  // Geolocation
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => { myPos = { lat: pos.coords.latitude, lon: pos.coords.longitude }; afterGeo(connectTo); },
      ()  => { myPos = { lat: -6.2088, lon: 106.8456 }; afterGeo(connectTo); }
    );
  } else {
    myPos = { lat: -6.2088, lon: 106.8456 };
    afterGeo(connectTo);
  }
}

function afterGeo(connectTo) {
  initMap();
  initPeer(connectTo);
  initGun();
  document.getElementById('appMain').classList.remove('hide');
  setLoader(false);
  initResize();
  PingNotif.requestPermission();
}

// ── MAP ──────────────────────────────────────
function initMap() {
  const popup = document.createElement('div');
  popup.className = 'ol-popup';
  popup.id = 'mapPopup';
  mapPopupOverlay = new ol.Overlay({ element: popup, positioning: 'bottom-center', stopEvent: true, autoPan: true });

  map = new ol.Map({
    target: 'map',
    layers: [new ol.layer.Tile({ source: new ol.source.XYZ({
      url: 'https://{a-d}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
      attributions: '© CartoDB'
    })})],
    view: new ol.View({ center: ol.proj.fromLonLat([myPos.lon, myPos.lat]), zoom: 14 }),
    overlays: [mapPopupOverlay],
    controls: ol.control.defaults.defaults({ attribution: false })
  });

  map.on('click', (e) => {
    const hit = map.hasFeatureAtPixel(e.pixel);
    if (!hit) { mapPopupOverlay.setPosition(undefined); }
  });

  addMyMarker();
}

function addMyMarker() {
  if (!myPos || !map) return;
  const el = document.createElement('div');
  el.className = 'map-marker me';
  el.textContent = myUser.avatar;
  if (myUser.photo) {
    const img = document.createElement('img');
    img.src = myUser.photo;
    el.innerHTML = '';
    el.appendChild(img);
  }
  const ov = new ol.Overlay({ element: el, positioning: 'center-center', position: ol.proj.fromLonLat([myPos.lon, myPos.lat]) });
  map.addOverlay(ov);
}

function addPeerMarker(peerId, info) {
  if (!map || !info.lat || !info.lon) return;
  // Remove old
  if (peers[peerId] && peers[peerId].overlay) map.removeOverlay(peers[peerId].overlay);

  const el = document.createElement('div');
  el.className = 'map-marker';
  el.textContent = info.avatar || '👤';
  if (info.photo) { el.innerHTML = `<img src="${info.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`; }
  el.onclick = () => showMapPopup(peerId, ol.proj.fromLonLat([info.lon, info.lat]));

  const ov = new ol.Overlay({ element: el, positioning: 'center-center', position: ol.proj.fromLonLat([info.lon, info.lat]) });
  map.addOverlay(ov);
  if (peers[peerId]) peers[peerId].overlay = ov;
}

function showMapPopup(peerId, coord) {
  const p = peers[peerId];
  if (!p) return;
  const popup = document.getElementById('mapPopup');
  popup.innerHTML = `
    <div class="map-popup">
      <div class="map-popup-name">${esc(p.name || peerId.slice(0,8))}</div>
      <button class="map-popup-btn" onclick="openChatById('${peerId}');mapPopupOverlay.setPosition(undefined)">💬 Chat</button>
    </div>`;
  mapPopupOverlay.setPosition(coord);
}

// ── PEERJS ───────────────────────────────────
function initPeer(connectTo) {
  peer = new Peer({ debug: 0 });

  peer.on('open', id => {
    myPeerId = id;
    document.getElementById('myIdDisp').textContent = id;
    document.getElementById('connBadge').textContent = '0 peers';
    publishPresence();
    if (connectTo) setTimeout(() => connectToPeer(connectTo), 1000);
  });

  peer.on('connection', conn => handleConn(conn));
  peer.on('error', e => console.warn('PeerJS:', e.type));
}

function connectToPeer(peerId) {
  peerId = peerId.trim();
  if (!peerId || peerId === myPeerId) return;
  if (peers[peerId] && peers[peerId].conn && peers[peerId].conn.open) { showToast('Sudah terhubung!'); return; }
  const conn = peer.connect(peerId, { reliable: true });
  handleConn(conn);
}

function handleConn(conn) {
  conn.on('open', () => {
    const pid = conn.peer;
    if (!peers[pid]) peers[pid] = {};
    peers[pid].conn = conn;
    // Send my info
    conn.send({ type: 'hello', name: myUser.name, avatar: myUser.avatar, photo: myUser.photo, lat: myPos?.lat, lon: myPos?.lon });
    updateConnBadge();
    if (!chats[pid]) {
      chats[pid] = { type: 'dm', name: peers[pid].name || pid.slice(0,8), avatar: peers[pid].avatar || '👤', messages: [] };
      saveChats();
    }
    renderInbox();
    showToast(t('connected'));
  });

  conn.on('data', data => onData(conn.peer, data));

  conn.on('close', () => {
    const pid = conn.peer;
    if (peers[pid]) { peers[pid].conn = null; if (peers[pid].overlay) map && map.removeOverlay(peers[pid].overlay); }
    updateConnBadge();
    renderInbox();
    showToast((peers[pid]?.name || conn.peer.slice(0,8)) + ' ' + t('disconnected'));
  });
}

function onData(peerId, data) {
  if (!data || !data.type) return;

  if (data.type === 'hello') {
    if (!peers[peerId]) peers[peerId] = {};
    peers[peerId] = { ...peers[peerId], name: data.name, avatar: data.avatar, photo: data.photo, lat: data.lat, lon: data.lon };
    if (!chats[peerId]) {
      chats[peerId] = { type: 'dm', name: data.name, avatar: data.avatar, messages: [] };
      saveChats();
    } else {
      chats[peerId].name = data.name;
      chats[peerId].avatar = data.avatar;
    }
    addPeerMarker(peerId, peers[peerId]);
    renderInbox();
    return;
  }

  if (data.type === 'msg') {
    const chatId = data.group || peerId;
    if (!chats[chatId]) chats[chatId] = { type: data.group ? 'group' : 'dm', name: peers[peerId]?.name || 'Unknown', avatar: peers[peerId]?.avatar || '👤', messages: [] };
    const msg = { from: peerId, name: peers[peerId]?.name || 'Unknown', text: data.text, media: data.media, mediaType: data.mediaType, ts: data.ts || Date.now(), out: false };
    chats[chatId].messages.push(msg);
    chats[chatId].lastText = data.media ? '📎 Media' : data.text;
    chats[chatId].lastTs = msg.ts;
    saveChats();
    renderInbox();

    if (activeChat === chatId) {
      appendMessage(msg, chatId);
      scrollToBottom();
    } else {
      PingNotif.show({ from: peers[peerId]?.name || 'Unknown', text: data.media ? '📎 Media' : data.text, chatId });
    }
    return;
  }

  if (data.type === 'pub') {
    const chatId = 'public';
    if (!chats[chatId]) chats[chatId] = { type: 'pub', name: t('pubRoom'), avatar: '🌐', messages: [] };
    const msg = { from: peerId, name: peers[peerId]?.name || 'Unknown', text: data.text, media: data.media, mediaType: data.mediaType, ts: data.ts || Date.now(), out: false };
    chats[chatId].messages.push(msg);
    chats[chatId].lastText = data.media ? '📎 Media' : data.text;
    chats[chatId].lastTs = msg.ts;
    saveChats();
    renderInbox();
    if (activeChat === 'public') { appendMessage(msg, 'public'); scrollToBottom(); }
    else PingNotif.show({ from: peers[peerId]?.name || 'Unknown', text: data.media ? '📎 Media' : data.text, chatId: 'public' });
    return;
  }

  if (data.type === 'group_invite') {
    const gid = data.groupId;
    if (!chats[gid]) {
      chats[gid] = { type: 'group', name: data.groupName, avatar: data.groupIcon, messages: [], members: data.members };
      saveChats();
      renderInbox();
    }
    return;
  }
}

function sendMsg(chatId, text, mediaData, mediaType) {
  if (!chatId) return;
  const chat = chats[chatId];
  if (!chat) return;

  const msg = { from: myPeerId, name: myUser.name, text: text || '', media: mediaData, mediaType, ts: Date.now(), out: true };
  chats[chatId].messages.push(msg);
  chats[chatId].lastText = mediaData ? '📎 Media' : text;
  chats[chatId].lastTs = msg.ts;
  saveChats();
  appendMessage(msg, chatId);
  scrollToBottom();
  renderInbox();

  if (chat.type === 'pub') {
    // Broadcast to all connected peers
    Object.values(peers).forEach(p => {
      if (p.conn && p.conn.open) p.conn.send({ type: 'pub', text, media: mediaData, mediaType, ts: msg.ts });
    });
  } else if (chat.type === 'dm') {
    const p = peers[chatId];
    if (p && p.conn && p.conn.open) p.conn.send({ type: 'msg', text, media: mediaData, mediaType, ts: msg.ts });
  } else if (chat.type === 'group') {
    const members = chat.members || [];
    members.forEach(mid => {
      if (mid === myPeerId) return;
      const p = peers[mid];
      if (p && p.conn && p.conn.open) p.conn.send({ type: 'msg', group: chatId, text, media: mediaData, mediaType, ts: msg.ts });
    });
  }
}

// ── GUN.JS ───────────────────────────────────
function initGun() {
  try {
    gun = Gun(GUN_PEERS);
    publishPresence();
    subscribePresence();
  } catch(e) { console.warn('Gun init failed', e); }
}

function publishPresence() {
  if (!gun || !myPeerId || !myPos) return;
  const priv = getPriv();
  if (!priv.map) return;
  gun.get('ping_presence').get(myPeerId).put({
    name: myUser.name, avatar: myUser.avatar, photo: myUser.photo || '',
    lat: myPos.lat, lon: myPos.lon, peerId: myPeerId, ts: Date.now()
  });
}

function subscribePresence() {
  if (!gun) return;
  gun.get('ping_presence').map().on((data, key) => {
    if (!data || key === myPeerId) return;
    if (Date.now() - (data.ts || 0) > 120000) return; // ignore >2min old
    if (!peers[key]) peers[key] = {};
    peers[key] = { ...peers[key], name: data.name, avatar: data.avatar, photo: data.photo, lat: data.lat, lon: data.lon };
    addPeerMarker(key, peers[key]);
  });
}

// ── INBOX & SIDEBAR ───────────────────────────
function renderSidebar() {
  document.getElementById('sbPav').textContent = myUser.avatar;
  if (myUser.photo) {
    document.getElementById('sbPav').innerHTML = `<img src="${myUser.photo}">`;
  }
  document.getElementById('sbPname').textContent = myUser.name;
  document.getElementById('sbPstat').textContent = isOnline ? t('online') : t('offline');
  document.getElementById('profPrev').textContent = myUser.name;
  document.getElementById('profName').value = myUser.name;
  document.getElementById('profPhotoEmoji').textContent = myUser.avatar;
  if (myUser.photo) {
    document.getElementById('profPhotoRing').innerHTML = `<img src="${myUser.photo}" style="width:100%;height:100%;object-fit:cover"><div class="ph-overlay">📷</div>`;
  }
  renderInbox();
}

function renderInbox() {
  const list = document.getElementById('inboxList');
  const empty = document.getElementById('ibEmpty');
  const sorted = Object.entries(chats).sort((a, b) => (b[1].lastTs || 0) - (a[1].lastTs || 0));
  if (sorted.length === 0) { list.innerHTML = ''; list.appendChild(empty); return; }

  list.innerHTML = '';
  sorted.forEach(([cid, chat]) => {
    const item = document.createElement('div');
    item.className = 'ib-item' + (activeChat === cid ? ' active' : '');
    item.dataset.id = cid;

    const avEl = chat.photo ? `<div class="ib-av"><img src="${chat.photo}"></div>`
      : `<div class="ib-av">${esc(chat.avatar || '💬')}</div>`;
    const ts = chat.lastTs ? fmtTime(chat.lastTs) : '';

    item.innerHTML = `${avEl}
      <div class="ib-info">
        <div class="ib-name">${esc(chat.name || cid.slice(0,10))}</div>
        <div class="ib-last">${esc(chat.lastText || '')}</div>
      </div>
      <div class="ib-meta">
        <div class="ib-time">${ts}</div>
      </div>`;
    item.onclick = () => openChatById(cid);
    list.appendChild(item);

    // Restore badge if unread
    // (PingNotif tracks this internally, badge already updated)
  });
}

// ── CHAT VIEW ────────────────────────────────
function openChatById(chatId) {
  if (!chatId || !chats[chatId]) {
    // Create DM chat if peer known
    if (peers[chatId]) {
      chats[chatId] = { type: 'dm', name: peers[chatId].name || chatId.slice(0,8), avatar: peers[chatId].avatar || '👤', messages: [] };
      saveChats();
      renderInbox();
    } else return;
  }
  activeChat = chatId;
  PingNotif.setActiveChat(chatId);
  closeSb();
  renderChatView(chatId);
  // Update inbox active
  document.querySelectorAll('.ib-item').forEach(el => el.classList.toggle('active', el.dataset.id === chatId));
}

function renderChatView(chatId) {
  const chat = chats[chatId];
  if (!chat) return;
  const content = document.getElementById('chatContent');

  const isConnected = chat.type === 'dm' ? (peers[chatId]?.conn?.open || false) : true;
  const statusColor = isConnected ? '#3ddc84' : '#ff5555';

  content.innerHTML = `
    <div class="chat-header">
      <div class="chat-hav">${esc(chat.avatar || '💬')}</div>
      <div>
        <div class="chat-hname">${esc(chat.name || chatId.slice(0,10))}</div>
        <div class="chat-hstat" style="color:${statusColor}">${isConnected ? t('online') : t('offline')}</div>
      </div>
      <button class="chat-hback" onclick="closeChat()" title="Tutup">✕</button>
    </div>
    <div class="messages" id="messagesEl"></div>
    <div class="chat-input-area">
      <button class="attach-btn" onclick="triggerAttach('${chatId}')">📎</button>
      <input type="file" id="attachIn" style="display:none" accept="image/*,video/*" onchange="onAttach(this,'${chatId}')">
      <textarea class="chat-input" id="chatIn" placeholder="${t('msgPlaceholder')}" rows="1" onkeydown="onKey(event,'${chatId}')"></textarea>
      <button class="send-btn" onclick="doSend('${chatId}')">➤</button>
    </div>`;

  const msgs = document.getElementById('messagesEl');
  (chat.messages || []).forEach(m => appendMessage(m, chatId, false));
  scrollToBottom();
}

function appendMessage(msg, chatId, scroll) {
  const msgs = document.getElementById('messagesEl');
  if (!msgs) return;

  const out = msg.out || msg.from === myPeerId;
  const div = document.createElement('div');
  div.className = 'msg-group ' + (out ? 'out' : 'in');

  let content = '';
  if (!out && chats[chatId]?.type !== 'dm') {
    content += `<div class="msg-sender">${esc(msg.name || 'Unknown')}</div>`;
  }

  let bubbleInner = '';
  if (msg.text) bubbleInner += esc(msg.text).replace(/\n/g, '<br>');
  if (msg.media) {
    if (msg.mediaType && msg.mediaType.startsWith('video')) {
      bubbleInner += `<video src="${msg.media}" onclick="openLb('${msg.media}','video')" style="max-width:180px;border-radius:10px;display:block;margin-top:${msg.text?'6px':'0'};cursor:pointer"></video>`;
    } else {
      bubbleInner += `<img src="${msg.media}" onclick="openLb('${msg.media}','img')" style="max-width:180px;border-radius:10px;display:block;margin-top:${msg.text?'6px':'0'};cursor:pointer">`;
    }
  }

  content += `<div class="bubble">${bubbleInner}</div>`;
  content += `<div class="msg-time">${fmtTime(msg.ts)}</div>`;
  div.innerHTML = content;
  msgs.appendChild(div);

  if (scroll !== false) scrollToBottom();
}

function scrollToBottom() {
  const msgs = document.getElementById('messagesEl');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function closeChat() {
  activeChat = null;
  PingNotif.setActiveChat(null);
  document.getElementById('chatContent').innerHTML = `<div class="no-chat"><div class="no-chat-icon">💬</div><div>${t('noChat')}</div></div>`;
  document.querySelectorAll('.ib-item').forEach(el => el.classList.remove('active'));
}

function doSend(chatId) {
  const inp = document.getElementById('chatIn');
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  inp.style.height = 'auto';
  sendMsg(chatId, text, null, null);
}

function onKey(e, chatId) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(chatId); }
  // Auto-resize textarea
  const ta = e.target;
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 100) + 'px';
}

function triggerAttach(chatId) {
  document.getElementById('attachIn').click();
}

function onAttach(input, chatId) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const isVideo = file.type.startsWith('video');
    sendMsg(chatId, null, e.target.result, file.type);
  };
  reader.readAsDataURL(file);
  input.value = '';
}

// ── PUBLIC ROOM ──────────────────────────────
function openPub() {
  const chatId = 'public';
  if (!chats[chatId]) chats[chatId] = { type: 'pub', name: t('pubRoom'), avatar: '🌐', messages: [] };
  openChatById(chatId);
}

// ── GROUPS ───────────────────────────────────
function showCreateGroup() {
  const list = document.getElementById('peerList');
  const connected = Object.entries(peers).filter(([, p]) => p.conn && p.conn.open);
  if (connected.length === 0) {
    list.innerHTML = `<div style="font-size:12px;color:var(--txd);text-align:center;padding:14px">${t('noPeers')}</div>`;
  } else {
    list.innerHTML = connected.map(([pid, p]) =>
      `<div class="peer-item"><input type="checkbox" id="pc_${pid}" value="${pid}">
       <label for="pc_${pid}" style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1">
       <span class="peer-item-av">${esc(p.avatar||'👤')}</span>
       <span class="peer-item-name">${esc(p.name||pid.slice(0,8))}</span></label></div>`
    ).join('');
  }
  // Icons
  const iconRow = document.getElementById('iconRow');
  iconRow.innerHTML = GROUP_ICONS.map((ic, i) =>
    `<div class="icon-opt${i===0?' sel':''}" onclick="selGroupIcon(this)" data-ic="${ic}">${ic}</div>`
  ).join('');
  document.getElementById('grpNameIn').value = '';
  document.getElementById('grpModal').classList.remove('hide');
}

function selGroupIcon(el) {
  document.querySelectorAll('.icon-opt').forEach(x => x.classList.remove('sel'));
  el.classList.add('sel');
}

function closeGrpModal() { document.getElementById('grpModal').classList.add('hide'); }

function createGroupDo() {
  const members = [...document.querySelectorAll('#peerList input:checked')].map(i => i.value);
  if (members.length === 0) { showToast('Pilih minimal 1 anggota.'); return; }
  const name = document.getElementById('grpNameIn').value.trim() || 'Grup';
  const icon = document.querySelector('.icon-opt.sel')?.dataset.ic || '🕸️';
  const groupId = 'grp_' + Date.now() + '_' + Math.random().toString(36).slice(2,6);
  const allMembers = [myPeerId, ...members];

  chats[groupId] = { type: 'group', name, avatar: icon, members: allMembers, messages: [] };
  saveChats();

  // Invite members
  members.forEach(mid => {
    const p = peers[mid];
    if (p && p.conn && p.conn.open) {
      p.conn.send({ type: 'group_invite', groupId, groupName: name, groupIcon: icon, members: allMembers });
    }
  });

  closeGrpModal();
  renderInbox();
  openChatById(groupId);
  showToast(t('grpCreated'));
}

// ── CONNECT MODAL ────────────────────────────
function showConnModal() {
  closeSb();
  document.getElementById('myIdDisp').textContent = myPeerId || '...';
  document.getElementById('connModal').classList.remove('hide');
}
function closeConnModal() { document.getElementById('connModal').classList.add('hide'); }

function cpId() {
  navigator.clipboard.writeText(myPeerId || '').then(() => showToast(t('copied')));
}

function doConnect() {
  const id = document.getElementById('connIn').value.trim();
  if (!id) return;
  connectToPeer(id);
  document.getElementById('connIn').value = '';
  closeConnModal();
}

function shareMyLink() {
  const url = location.origin + location.pathname + '?connect=' + myPeerId;
  if (navigator.share) {
    navigator.share({ title: 'Ping.', text: 'Chat dengan aku di Ping!', url });
  } else {
    navigator.clipboard.writeText(url).then(() => showToast('Link disalin!'));
  }
}

function showQR() {
  const wrap = document.getElementById('qrWrap');
  const canvas = document.getElementById('qrCanvas');
  wrap.style.display = wrap.style.display === 'none' ? 'block' : 'none';
  if (wrap.style.display === 'block') {
    const url = location.origin + location.pathname + '?connect=' + myPeerId;
    // Simple QR using QR API
    canvas.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}" style="display:block">`;
  }
}

// ── SETTINGS ─────────────────────────────────
function swPanel(p) {
  document.querySelectorAll('.stab').forEach(t => t.classList.toggle('on', t.dataset.p === p));
  document.getElementById('pInbox').classList.toggle('on', p === 'inbox');
  document.getElementById('pSettings').classList.toggle('on', p === 'settings');
}

function openSub(id) {
  document.querySelectorAll('.sub').forEach(s => s.classList.remove('show'));
  document.getElementById(id).classList.add('show');
}
function closeSub() {
  document.querySelectorAll('.sub').forEach(s => s.classList.remove('show'));
}

function setTheme(th, el) {
  applyTheme(th);
  document.querySelectorAll('.tsw').forEach(x => x.classList.toggle('sel', x.dataset.t === th));
  document.getElementById('curThm').textContent = el?.querySelector('.tsw-n')?.textContent || th;
}

function applyTheme(th) {
  document.documentElement.setAttribute('data-theme', th);
  localStorage.setItem('pt', th);
  // Sync map layer for light theme
  if (map) {
    map.getLayers().item(0).getSource().setUrl(
      th === 'light'
        ? 'https://{a-d}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
        : 'https://{a-d}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
    );
  }
}

function setLang(l, el) {
  lang = l;
  localStorage.setItem('pl', l);
  document.querySelectorAll('.lang-opt').forEach(x => x.classList.toggle('sel', x.id === (l==='id'?'loId':'loEn')));
  document.getElementById('curLng').textContent = l === 'id' ? 'Indonesia' : 'English';
}

function saveProfile() {
  const name = document.getElementById('profName').value.trim();
  if (!name) return;
  const selAv = document.querySelector('#profAvs .av-opt.sel');
  const avatar = selAv ? selAv.dataset.av : myUser.avatar;

  myUser.name = name;
  myUser.avatar = avatar;
  // Save to users store
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  users[myUser.username] = myUser;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  renderSidebar();
  publishPresence();
  showToast(t('saving'));
  closeSub();
}

function triggerPhotoUpload() { document.getElementById('photoFileIn').click(); }

function onPhotoFile(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    myUser.photo = e.target.result;
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    users[myUser.username] = myUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    renderSidebar();
    publishPresence();
  };
  reader.readAsDataURL(file);
}

// ── PRIVACY ───────────────────────────────────
function getPriv() {
  try { return JSON.parse(localStorage.getItem(PRIV_KEY) || '{"map":true,"chat":true}'); }
  catch { return { map: true, chat: true }; }
}
function setPriv(k, v) {
  const p = getPriv();
  p[k] = v;
  localStorage.setItem(PRIV_KEY, JSON.stringify(p));
}
function togglePriv(k, btn) {
  const cur = getPriv()[k];
  setPriv(k, !cur);
  btn.classList.toggle('on', !cur);
}
function updatePrivUI() {
  const p = getPriv();
  document.getElementById('togMap').classList.toggle('on', p.map);
  document.getElementById('togChat').classList.toggle('on', p.chat);
}

// ── ONLINE STATUS ─────────────────────────────
function toggleOnline() {
  isOnline = !isOnline;
  document.querySelector('.dot-inner').classList.toggle('off', !isOnline);
  document.getElementById('sbPstat').textContent = isOnline ? t('online') : t('offline');
  if (isOnline) publishPresence();
}

// ── EASTER EGG ────────────────────────────────
let eggAudio = null;
let eggOn = false;
function toggleEgg() {
  eggOn = !eggOn;
  document.getElementById('abDt').style.color = eggOn ? '#ff3366' : 'var(--a)';
  const bars = document.querySelectorAll('.ab-b');
  bars.forEach(b => b.classList.toggle('on', eggOn));
  if (eggOn) {
    try {
      if (!eggAudio) eggAudio = new Audio('arabic.mp3');
      eggAudio.loop = true;
      eggAudio.play();
    } catch(e) {}
  } else {
    if (eggAudio) { eggAudio.pause(); eggAudio.currentTime = 0; }
  }
}

// ── LIGHTBOX ──────────────────────────────────
function openLb(src, type) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const vid = document.getElementById('lbVid');
  lb.classList.remove('hide');
  if (type === 'video') { img.style.display='none'; vid.style.display='block'; vid.src=src; }
  else { vid.style.display='none'; img.style.display='block'; img.src=src; }
}
function closeLb() {
  document.getElementById('lightbox').classList.add('hide');
  document.getElementById('lbVid').pause();
}

// ── AVATAR PICKER ─────────────────────────────
function buildAvatarPicker(containerId, selected, mode) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = AVATARS.map(av =>
    `<div class="av-opt${(selected||AVATARS[0])===av?' sel':''}" data-av="${av}" onclick="selAv(this,'${mode}')">${av}</div>`
  ).join('');
}
function selAv(el, mode) {
  const container = el.closest('.av-row, .av-pick');
  container.querySelectorAll('.av-opt').forEach(x => x.classList.remove('sel'));
  el.classList.add('sel');
}

// ── RESIZE MAP/CHAT ───────────────────────────
function initResize() {
  const handle = document.getElementById('resizeH');
  const mapSec = document.getElementById('mapSec');
  const main   = document.getElementById('mainArea');
  let startY, startH;
  handle.addEventListener('pointerdown', e => {
    resizing = true; startY = e.clientY; startH = mapSec.getBoundingClientRect().height;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e => {
    if (!resizing) return;
    const dy = e.clientY - startY;
    const tot = main.getBoundingClientRect().height;
    const nH = Math.max(120, Math.min(tot - 120, startH + dy));
    mapSec.style.flex = 'none';
    mapSec.style.height = nH + 'px';
  });
  handle.addEventListener('pointerup', () => { resizing = false; });
}

// ── SIDEBAR OPEN/CLOSE ────────────────────────
function openSb() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sbOv').classList.add('show');
}
function closeSb() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sbOv').classList.remove('show');
}

// ── CONN BADGE ────────────────────────────────
function updateConnBadge() {
  const n = Object.values(peers).filter(p => p.conn && p.conn.open).length;
  const el = document.getElementById('connBadge');
  if (el) el.textContent = n + ' peer' + (n !== 1 ? 's' : '');
}

// ── CHAT PERSISTENCE ──────────────────────────
function saveChats() {
  try {
    // Save only metadata + last 100 msgs per chat to avoid localStorage bloat
    const toSave = {};
    Object.entries(chats).forEach(([id, c]) => {
      toSave[id] = { ...c, messages: (c.messages || []).slice(-100) };
    });
    localStorage.setItem(CHAT_KEY + '_' + myUser.username, JSON.stringify(toSave));
  } catch(e) {}
}
function loadChats() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_KEY + '_' + myUser.username) || '{}');
    chats = saved;
  } catch(e) { chats = {}; }
}

// ── TOAST ─────────────────────────────────────
let _toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// ── UTILS ─────────────────────────────────────
function t(k) { return (LANG[lang] || LANG['id'])[k] || k; }

function esc(str) {
  return String(str || '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function fmtTime(ts) {
  const d = new Date(ts);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return d.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
  return d.toLocaleDateString('id-ID', { day:'numeric', month:'short' });
}
