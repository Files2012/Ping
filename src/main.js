  function load(urls,i,done){
    if(i>=urls.length)return;
    var s=document.createElement('script');s.src=urls[i];
    s.onload=function(){if(done)done();};
    s.onerror=function(){load(urls,i+1,done);};
    document.head.appendChild(s);
  }
  load(['https://cdn.jsdelivr.net/npm/ol@9.2.4/dist/ol.js'],0,null);
  load(['https://unpkg.com/peerjs@1.5.2/dist/peerjs.min.js','https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.2/peerjs.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.2/dist/peerjs.min.js'],0,null);
  var g=document.createElement('script');g.src='https://cdn.jsdelivr.net/npm/gun/gun.js';document.head.appendChild(g);
  var q=document.createElement('script');q.src='https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';document.head.appendChild(q);
  var sb=document.createElement('script');sb.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';document.head.appendChild(sb);
  load(['https://unpkg.com/mqtt/dist/mqtt.min.js','https://cdn.jsdelivr.net/npm/mqtt/dist/mqtt.min.js'],0,null);

/* ═══════════════════════════════════
   PING. v3.1 — Full Build
   ═══════════════════════════════════ */
var AVTS=['😎','🐼','🦊','🐸','🤖','👾','🌙','⚡','🔥','💎','🎮','🎵','🚀','🌈','🎯','🦄','🐧','🎸','👻','😀'];
var CLRS=['#FF7A1A','#FF4757','#2ED573','#1E90FF','#FFA502','#A855F7','#EC4899','#14B8A6','#F59E0B','#8B5CF6'];
var GICONS=['🕸️','👥','🎯','🚀','💬','🔥','🌟','🎮','🎵','🏆','💡','🌍','🛡️','⚡','🎉'];
var CHUNK=12000;
var GUN_ROOM='ping_global_v33';
var GUN_RELAYS=['https://peer.wallie.io/gun','https://gun-relay.fastlane.nu/gun','https://gundb-relay-milsolutions.vercel.app/gun','https://gun.aitf.net/gun','https://pirateplay.online/gun','https://relay.peer.ooo/gun'];
/* ── SUPABASE ── */
var SUPA_URL='https://klekcbbeyvxltavjyofl.supabase.co';
var SUPA_KEY='sb_publishable_OmaHmt7SBdcPDNdMR9vzyA_HgDVgLoE';
var supaDb=null, _supaReady=false;
/* ── I18N ── */
var LANG='id';
var I18N={
  id:{ld:'Memeriksa sesi...',sIn:'Masuk',sUp:'Daftar',uname:'Username',pwd:'Password',remT:'Ingat Saya',remS:'Tetap login',lgBtn:'Masuk →',rgBtn:'Buat Akun →',bkHome:'Halaman utama',dspName:'Nama Tampilan',minPwd:'Min 4 karakter',chAv:'Pilih Avatar',noAcc:'Belum punya akun?',hasAcc:'Sudah punya akun?',toReg:'Daftar',toLgn:'Masuk',sub:'P2P Chat · Live Map · Tanpa Nomor HP',chatTab:'💬 Chat',setTab:'⚙ Settings',lgout:'↩ Keluar',ibTxt:'Belum ada chat',ibSub:'Tap user di peta untuk chat',noChatTxt:'Pilih user untuk mulai chat',pubBtn:'🌐 Public Room',grpBtn:'🕸️ Buat Grup',lApp:'Tampilan',sThm:'Tema',sLng:'Bahasa',lAcc:'Akun',sProf:'Profil',lConn:'Koneksi',sConn:'Hubungkan Teman',sConnS:'Masukkan atau bagikan ID',lInfo:'Info',sAbt:'Tentang',bk:'Kembali',chThm:'Pilih Tema',chLng:'Pilih Bahasa',lAv:'Emoji Avatar (jika tidak ada foto)',lNm:'Nama',sav:'Simpan',tapLogo:'Tap logo untuk surprise 🎵',playing:'▶ Diputar — tap untuk stop',grpMT:'Buat Grup',grpMS:'Pilih anggota, ikon, dan nama grup',lSelM:'Pilih Anggota',lGIcon:'Ikon Grup',lGName:'Nama Grup',cancel:'Batal',create:'🕸️ Buat',noPeers:'Belum ada teman terhubung.',lMyId:'ID Kamu',lFrId:'ID Teman',cp:'Salin',conn:'Hubungkan →',close:'Tutup',connSub:'Bagikan ID atau masukkan ID teman.',on:'Online',off:'Offline',stOnTip:'Online — klik untuk disconnect',stOffTip:'Offline — klik untuk reconnect',nearby:'ditemukan',tmsg:'Ketik pesan...',gmsg:'Pesan ke grup...',pmsg:'Broadcast pesan...',today:'Hari ini',rep:'↩ Balas',cpMsg:'📋 Salin',clrChat:'🗑️ Hapus Chat',clsChat:'✕ Tutup Chat',grpInfo:'ℹ️ Info Grup',delGrp:'🚫 Hapus Grup',admPanel:'👑 Admin Panel',mems:'anggota',adm:'Admin',you:'Kamu',noMsg:'Belum ada pesan',tCp:'📋 ID disalin!',tLocD:'📍 Akses lokasi ditolak',tLocN:'📍 Lokasi tidak tersedia',tRecS:'Rekaman terlalu pendek!',tMic:'❌ Tidak bisa akses mikrofon',tFile:'❌ File terlalu besar',tConn:'🔗 Berhasil terhubung!',tTO:'❌ Timeout',tOff:'🔴 Offline',tOn:'🟢 Online!',tSav:'✅ Profil disimpan',tGrpC:'✅ Grup dibuat',tGrpD:'🗑️ Grup dihapus',tKick:'👢 Dikeluarkan dari grup',tLang:'🇮🇩 Bahasa Indonesia aktif',photoHint:'Tap foto untuk upload',lPriv:'Privasi',sPriv:'Privasi',sPrivS:'Kelola izin',privTitle:'Pengaturan Privasi',privMapTitle:'Tampil di Peta',privMapSub:'Orang lain bisa melihat profilmu di peta',privChatTitle:'Terima Permintaan Chat',privChatSub:'Orang lain bisa memulai chat denganmu',tPrivMap:'🗺️ Lokasi di peta ',tPrivChat:'💬 Permintaan chat ',enabled:'aktif',disabled:'nonaktif',addMember:'Tambah Anggota',allKnown:'Semua pengguna dikenal',noneKnown:'Belum ada pengguna dikenal',swipeHint:'Swipe kiri untuk hapus'},
  en:{ld:'Checking session...',sIn:'Sign In',sUp:'Sign Up',uname:'Username',pwd:'Password',remT:'Remember Me',remS:'Stay signed in',lgBtn:'Sign In →',rgBtn:'Create Account →',bkHome:'Homepage',dspName:'Display Name',minPwd:'Min 4 characters',chAv:'Choose Avatar',noAcc:"Don't have an account?",hasAcc:'Already have an account?',toReg:'Sign Up',toLgn:'Sign In',sub:'P2P Chat · Live Map · No Phone Number',chatTab:'💬 Chat',setTab:'⚙ Settings',lgout:'↩ Logout',ibTxt:'No conversations yet',ibSub:'Tap a user on the map to chat',noChatTxt:'Select a user to start chatting',pubBtn:'🌐 Public Room',grpBtn:'🕸️ Create Group',lApp:'Appearance',sThm:'Theme',sLng:'Language',lAcc:'Account',sProf:'Profile',lConn:'Connection',sConn:'Connect Friend',sConnS:'Enter or share an ID',lInfo:'Info',sAbt:'About',bk:'Back',chThm:'Choose Theme',chLng:'Choose Language',lAv:'Emoji Avatar (if no photo)',lNm:'Name',sav:'Save',tapLogo:'Tap logo for a surprise 🎵',playing:'▶ Playing — tap to stop',grpMT:'Create Group',grpMS:'Select members, icon, and name',lSelM:'Select Members',lGIcon:'Group Icon',lGName:'Group Name',cancel:'Cancel',create:'🕸️ Create',noPeers:'No friends connected yet.',lMyId:'Your ID',lFrId:"Friend's ID",cp:'Copy',conn:'Connect →',close:'Close',connSub:'Share your ID or enter a friend\'s ID.',on:'Online',off:'Offline',stOnTip:'Online — click to disconnect',stOffTip:'Offline — click to reconnect',nearby:'nearby',tmsg:'Type a message...',gmsg:'Message to group...',pmsg:'Broadcast message...',today:'Today',rep:'↩ Reply',cpMsg:'📋 Copy',clrChat:'🗑️ Clear Chat',clsChat:'✕ Close Chat',grpInfo:'ℹ️ Group Info',delGrp:'🚫 Delete Group',admPanel:'👑 Admin Panel',mems:'members',adm:'Admin',you:'You',noMsg:'No messages yet',tCp:'📋 ID copied!',tLocD:'📍 Location access denied',tLocN:'📍 Location not available',tRecS:'Recording too short!',tMic:'❌ Cannot access microphone',tFile:'❌ File too large',tConn:'🔗 Connected!',tTO:'❌ Timeout',tOff:'🔴 Offline',tOn:'🟢 Online!',tSav:'✅ Profile saved',tGrpC:'✅ Group created',tGrpD:'🗑️ Group deleted',tKick:'👢 Kicked from group',tLang:'🇺🇸 English activated',photoHint:'Tap photo to upload',lPriv:'Privacy',sPriv:'Privacy',sPrivS:'Manage permissions',privTitle:'Privacy Settings',privMapTitle:'Show on Map',privMapSub:'Others can see your profile on the map',privChatTitle:'Accept Chat Requests',privChatSub:'Others can start a chat with you',tPrivMap:'🗺️ Map visibility ',tPrivChat:'💬 Chat requests ',enabled:'on',disabled:'off',addMember:'Add Member',allKnown:'All known users',noneKnown:'No known users yet',swipeHint:'Swipe left to delete'}
};
function T(k){return (I18N[LANG]||I18N.id)[k]||k;}
/* ── STATE ── */
var myPeer=null, myId='';
var myProfile={name:'User',avatar:'😎',color:CLRS[0],photo:''};
var conns={}, knownUsers={}, chatMsgs={}, groups={};
var activePid=null, activeChatType='dm';
var myLat=0, myLng=0, leafMap=null, myMarker=null, userMarkers={};
var replyTo=null, eggAudio=null, eggPlaying=false;
var connStatus=false, _online=true, _currUser='';
var gunInst=null, _gunSelf=null, _gunRoom=null, _gunReady=false;
var _connCooldown={};  // peer->timestamp, jangan reconnect < 60 detik
var DISC='ping_disc_v31', discInt=null, scanInt=null;
/* MQTT discovery */
var mqttClient=null, _mqttReady=false;
var MQTT_BROKER='wss://broker.hivemq.com:8884/mqtt';
var MQTT_TOPIC='ping/v33/';
var _admGid=null, _admIcon=null;
/* Privacy settings */
var privacy={map:true,chat:true};
function loadPrivacy(){
  var p=ls('privacy',{map:true,chat:true});
  privacy=p;
  var tm=$('togMap'),tc=$('togChat');
  if(tm)tm.classList.toggle('on',privacy.map);
  if(tc)tc.classList.toggle('on',privacy.chat);
}
function togglePriv(key,btn){
  privacy[key]=!privacy[key];
  btn.classList.toggle('on',privacy[key]);
  lsw('privacy',privacy);
  showToast(T('tPriv'+key.charAt(0).toUpperCase()+key.slice(1))+(privacy[key]?T('enabled'):T('disabled')));
  if(key==='map'){
    /* Re-publish or remove from Gun */
    if(privacy.map){gunPubSelf();}
    else if(_gunSelf){try{_gunSelf.put({id:myId,ts:0,lat:0,lng:0});}catch(e){}}
  }
}
/* ── STORAGE ── */
function ls(k,d){try{var v=localStorage.getItem('pg_'+k);return v!==null?JSON.parse(v):d;}catch(e){return d;}}
function lsw(k,v){try{localStorage.setItem('pg_'+k,JSON.stringify(v));}catch(e){}}
function uk(k){return k+'_'+_currUser;}
/* ── HELPERS ── */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function ea(s){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'\\"');}
function ft(ms){var d=ms?new Date(ms):new Date();return d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});}
function fd(ms){return new Date(ms).toLocaleDateString();}
function $(id){return document.getElementById(id);}
function show(id){var e=$(id);if(e)e.classList.remove('hide');}
function hide(id){var e=$(id);if(e)e.classList.add('hide');}
function genId(){var c='abcdefghijkmnpqrstuvwxyz23456789',id='pg-';for(var i=0;i<8;i++)id+=c[~~(Math.random()*c.length)];return id;}
/* ── TOAST ── */
var _tt=null;
function showToast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(_tt);_tt=setTimeout(function(){t.classList.remove('show');},2800);}
/* ── AVATAR HTML ── */
function avHTML(profile,size,extraCls){
  size=size||32; extraCls=extraCls||'';
  if(profile&&profile.photo){
    return '<img src="'+esc(profile.photo)+'" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover" class="'+extraCls+'">';
  }
  return '<span>'+esc(profile?profile.avatar||'👤':'👤')+'</span>';
}
/* ── LANG ── */
function setLang(lang,init){
  LANG=lang;lsw('lang',lang);
  $('loId').classList.toggle('sel',lang==='id');
  $('loEn').classList.toggle('sel',lang==='en');
  $('curLng').textContent=lang==='id'?'Indonesia':'English';
  var m={ldTxt:'ld',authSub:'sub',tabLogin:'sIn',tabReg:'sUp',lUsr:'uname',lPwd:'pwd',remT:'remT',remS:'remS',btnLgn:'lgBtn',btnReg:'rgBtn',bkHome:'bkHome',lNm:'dspName',lPwd2:'pwd',lUsr2:'uname',lAv:'chAv',tChat:'chatTab',tSet:'setTab',btnOut:'lgout',ibTxt:'ibTxt',ibSub:'ibSub',noChatTxt:'noChatTxt',btnPub:'pubBtn',btnGrp:'grpBtn',lApp:'lApp',sThm:'sThm',sLng:'sLng',lAcc:'lAcc',sProf:'sProf',lConn:'lConn',sConn:'sConn',sConnS:'sConnS',lInfo:'lInfo',sAbt:'sAbt',bkThm:'bk',bkLng:'bk',bkPrf:'bk',bkAbt:'bk',chThm:'chThm',chLng:'chLng',lPAv:'lAv',lPNm:'lNm',btnSav:'sav',abHint:'tapLogo',grpMT:'grpMT',grpMS:'grpMS',lSelM:'lSelM',lGIcon:'lGIcon',lGName:'lGName',btnGCancel:'cancel',btnGCreate:'create',noPeers:'noPeers',lMyId:'lMyId',lFrId:'lFrId',btnCp:'cp',btnConn:'conn',btnClose2:'close',connSub:'connSub',mapNrby:'nearby',photoHint:'photoHint'};
  Object.keys(m).forEach(function(id){var e=$(id);if(e)e.textContent=T(m[id]);});
  $('swReg').innerHTML=T('noAcc')+' <span onclick="swTab(\'reg\')" id="toReg">'+T('toReg')+'</span>';
  $('swLgn').innerHTML=T('hasAcc')+' <span onclick="swTab(\'login\')" id="toLgn">'+T('toLgn')+'</span>';
  if($('statusDot'))$('statusDot').title=_online?T('stOnTip'):T('stOffTip');
  if(!init)showToast(T('tLang'));
}
/* ── THEME ── */
function setTheme(t,init){
  document.documentElement.dataset.theme=t;lsw('theme',t);
  var nm={dark:'Dark',light:'Light',amoled:'AMOLED',midnight:'Midnight'};
  if($('curThm'))$('curThm').textContent=nm[t]||t;
  document.querySelectorAll('.tsw').forEach(function(el){el.classList.toggle('sel',el.dataset.t===t);});
  if(leafMap&&!init)setTimeout(function(){leafMap.updateSize();},100);
  if(!init)showToast('🎨 '+(nm[t]||t));
}
/* ── STATUS DOT ── */
function updDot(on){
  _online=on;
  var d=$('statusDot');if(!d)return;
  d.classList.toggle('offline',!on);
  d.title=on?T('stOnTip'):T('stOffTip');
}
function toggleOnline(){
  if(_online){
    showToast(T('tOff'));
    if(myPeer&&!myPeer.destroyed)try{myPeer.disconnect();}catch(e){}
    connStatus=false;updBadge();updDot(false);
  } else {
    showToast(T('tOn'));
    if(myPeer)try{if(myPeer.disconnected)myPeer.reconnect();else if(myPeer.destroyed)initPeer();}catch(e){initPeer();}
    else initPeer();
    updDot(true);
  }
}
function updBadge(){
  var el=$('connBadge');if(!el)return;
  if(connStatus&&myId){
    el.innerHTML='<div class="id-badge" onclick="showConnModal()" title="'+T('sConn')+'">'+myId+'</div>';
  } else {
    el.innerHTML='<div class="conn-badge"><div class="conn-spin"></div>...</div>';
  }
  updSbProf();
}
/* ── INIT ── */
window.addEventListener('load',function(){
  var th=ls('theme','dark'); setTheme(th,true);
  var lang=ls('lang','id'); setLang(lang,true);
  buildAvPickers(); buildIconRow();
  // Init Supabase seawal mungkin supaya siap saat login
  setTimeout(initSupabase,300);
  var su=ls('currentUser',null), rem=ls('remember',true);
  if(su&&rem){
    myProfile=su; _currUser=ls('currentUsername','guest');
    setTimeout(function(){
      $('loader').classList.add('out');
      setTimeout(function(){$('loader').style.display='none'; startApp();},500);
    },1000);
  } else {
    setTimeout(function(){
      $('loader').classList.add('out');
      setTimeout(function(){$('loader').style.display='none'; show('authScreen');},500);
    },1000);
  }
  var ap=new URLSearchParams(location.search).get('auth');
  if(ap==='reg')setTimeout(function(){swTab('reg');},200);
  /* Auto-connect from share link ?c=PEERID — hanya sekali */
  var _autoConnId=new URLSearchParams(location.search).get('c');
  if(_autoConnId){
    // Bersihkan URL supaya tidak loop saat refresh
    try{history.replaceState({},'',location.pathname);}catch(e){}
    var _autoTry=0;
    var _autoInt=setInterval(function(){
      _autoTry++;
      if(myPeer&&myPeer.id&&_autoConnId!==myId){
        clearInterval(_autoInt);
        if(conns[_autoConnId]&&conns[_autoConnId].open){showToast('✅ Sudah terhubung!'); return;}
        showToast('🔗 Menghubungkan ke teman...');
        setTimeout(function(){
          try{
            var c=myPeer.connect(_autoConnId,{reliable:true,serialization:'json'});
            var to=setTimeout(function(){if(!c.open){try{c.close();}catch(e){} showToast('❌ Gagal — coba Share Link lagi');}},20000);
            c.on('open',function(){clearTimeout(to); handleConn(c); showToast('✅ Terhubung!');});
            c.on('error',function(e){clearTimeout(to); showToast('❌ '+e.type);});
          }catch(e){showToast('❌ '+e.message);}
        },800);
      }
      if(_autoTry>40){clearInterval(_autoInt); showToast('❌ Timeout — coba Share Link lagi');}
    },500);
  }
  initResizeHandle();
});
/* ── AUTH ── */
function swTab(tab){
  document.querySelectorAll('.atab').forEach(function(t){t.classList.toggle('on',t.dataset.tab===tab);});
  $('fLogin').classList.toggle('hide',tab!=='login');
  $('fReg').classList.toggle('hide',tab!=='reg');
}
function buildAvPickers(){
  var r1=$('regAvs'), r2=$('profAvs');
  AVTS.forEach(function(a,i){
    var c=CLRS[i%CLRS.length];
    var b1=document.createElement('div'); b1.className='av-btn'+(i===0?' sel':''); b1.textContent=a; b1.style.background=c+'22';
    b1.onclick=function(){r1.querySelectorAll('.av-btn').forEach(function(x){x.classList.remove('sel');}); b1.classList.add('sel');};
    r1.appendChild(b1);
    var b2=document.createElement('div'); b2.className='av-o'+(myProfile.avatar===a?' sel':''); b2.textContent=a; b2.style.background=c+'22';
    b2.onclick=function(){r2.querySelectorAll('.av-o').forEach(function(x){x.classList.remove('sel');}); b2.classList.add('sel');};
    r2.appendChild(b2);
  });
}
function buildIconRow(){
  var row=$('iconRow');
  GICONS.forEach(function(ic,i){
    var d=document.createElement('div'); d.className='icon-opt'+(i===0?' sel':''); d.textContent=ic; d.dataset.ic=ic;
    d.onclick=function(){row.querySelectorAll('.icon-opt').forEach(function(x){x.classList.remove('sel');}); d.classList.add('sel');};
    row.appendChild(d);
  });
}
function doLogin(){
  var user=$('lgU').value.trim().toLowerCase(), pass=$('lgP').value, err=$('lgErr'), btn=$('btnLgn');
  if(!user||!pass){err.textContent='Isi semua field'; err.classList.add('show'); return;}
  err.classList.remove('show');
  btn.disabled=true; btn.textContent='Memeriksa...';
  function doIt(){
    if(!_supaReady){setTimeout(doIt,400); return;}
    supaDb.from('accounts').select('*').eq('username',user).single()
      .then(function(r){
        btn.disabled=false; btn.textContent=T('lgBtn');
        if(r.error||!r.data){err.textContent='Username tidak ditemukan'; err.classList.add('show'); return;}
        if(r.data.password!==pass){err.textContent='Password salah'; err.classList.add('show'); return;}
        var d=r.data;
        myProfile={name:d.name,avatar:d.avatar,color:d.color,photo:d.photo||''};
        _currUser=user;
        lsw('remember',$('remMe').checked); lsw('currentUser',myProfile); lsw('currentUsername',user);
        hide('authScreen'); startApp();
      }).catch(function(e){
        btn.disabled=false; btn.textContent=T('lgBtn');
        // Fallback ke localStorage kalau offline
        var accs=ls('accounts',{});
        if(accs[user]&&accs[user].password===pass){
          myProfile=accs[user].profile; _currUser=user;
          lsw('remember',$('remMe').checked); lsw('currentUser',myProfile); lsw('currentUsername',user);
          hide('authScreen'); startApp();
        } else {
          err.textContent='Gagal — cek koneksi internet'; err.classList.add('show');
        }
      });
  }
  doIt();
}
function doRegister(){
  var avEl=document.querySelector('#regAvs .av-btn.sel');
  var name=$('rgN').value.trim(), user=$('rgU').value.trim().toLowerCase(), pass=$('rgP').value, err=$('rgErr'), btn=$('btnReg');
  if(!name||!user||!pass){err.textContent='Isi semua field'; err.classList.add('show'); return;}
  if(pass.length<4){err.textContent=T('minPwd'); err.classList.add('show'); return;}
  if(!/^[a-z0-9_]+$/.test(user)){err.textContent='Username hanya huruf/angka/underscore'; err.classList.add('show'); return;}
  err.classList.remove('show');
  var av=avEl?avEl.textContent:'😎';
  var col=CLRS[AVTS.indexOf(av)%CLRS.length]||CLRS[0];
  btn.disabled=true; btn.textContent='Mendaftar...';
  function doIt(){
    if(!_supaReady){setTimeout(doIt,400); return;}
    // Cek username sudah ada
    supaDb.from('accounts').select('username').eq('username',user).single()
      .then(function(r){
        if(r.data){err.textContent='Username sudah dipakai'; err.classList.add('show'); btn.disabled=false; btn.textContent=T('rgBtn'); return;}
        // Insert akun baru
        return supaDb.from('accounts').insert({username:user,password:pass,name:name,avatar:av,color:col,photo:''});
      })
      .then(function(r){
        if(!r)return;
        if(r.error){err.textContent='Gagal daftar: '+r.error.message; err.classList.add('show'); btn.disabled=false; btn.textContent=T('rgBtn'); return;}
        myProfile={name:name,avatar:av,color:col,photo:''}; _currUser=user;
        // Simpan lokal juga
        var accs=ls('accounts',{}); accs[user]={password:pass,profile:myProfile}; lsw('accounts',accs);
        lsw('currentUser',myProfile); lsw('currentUsername',user); lsw('remember',true);
        btn.disabled=false; btn.textContent=T('rgBtn');
        hide('authScreen'); startApp();
      })
      .catch(function(e){
        btn.disabled=false; btn.textContent=T('rgBtn');
        // Fallback localStorage
        var accs=ls('accounts',{});
        if(accs[user]){err.textContent='Username sudah dipakai'; err.classList.add('show'); return;}
        myProfile={name:name,avatar:av,color:col,photo:''}; _currUser=user;
        accs[user]={password:pass,profile:myProfile};
        lsw('accounts',accs); lsw('currentUser',myProfile); lsw('currentUsername',user); lsw('remember',true);
        hide('authScreen'); startApp();
      });
  }
  doIt();
}
function doLogout(){
  lsw('currentUser',null); lsw('remember',false);
  if(supaDb&&myId){try{supaDb.from('presence').delete().eq('peer_id',myId).then(function(){});}catch(e){}}
  if(myPeer)try{myPeer.destroy();}catch(e){}
  if(discInt)clearInterval(discInt);
  location.reload();
}
/* ── SIDEBAR ── */
function openSb(){$('sidebar').classList.add('open'); $('sbOv').classList.add('open'); updSbProf(); updInbox();}
function closeSb(){$('sidebar').classList.remove('open'); $('sbOv').classList.remove('open');}
function updSbProf(){
  var pav=$('sbPav');
  if(pav){
    if(myProfile.photo){pav.innerHTML='<img src="'+esc(myProfile.photo)+'" style="width:38px;height:38px;border-radius:50%;object-fit:cover">';}
    else{pav.innerHTML=myProfile.avatar||'😎';}
  }
  if($('sbPname'))$('sbPname').textContent=myProfile.name;
  if($('sbPstat'))$('sbPstat').textContent=connStatus?T('on'):T('off');
  if($('profPrev'))$('profPrev').textContent=myProfile.name;
}
function swPanel(p){
  document.querySelectorAll('.stab').forEach(function(t){t.classList.toggle('on',t.dataset.p===p);});
  $('pInbox').classList.toggle('on',p==='inbox');
  $('pSettings').classList.toggle('on',p==='settings');
  if(p==='settings')closeSub();
}
function openSub(id){
  $('setMain').style.display='none';
  document.querySelectorAll('.sub').forEach(function(s){s.classList.remove('on');});
  $(id).classList.add('on');
}
function closeSub(){
  document.querySelectorAll('.sub').forEach(function(s){s.classList.remove('on');});
  $('setMain').style.display='';
}
/* ── PROFILE PHOTO ── */
function triggerPhotoUpload(){$('photoFileIn').click();}
function onPhotoFile(input){
  var file=input.files[0]; if(!file)return;
  if(file.size>2*1024*1024){showToast('❌ Foto max 2MB'); input.value=''; return;}
  var reader=new FileReader();
  reader.onload=function(e){
    var data=e.target.result;
    myProfile.photo=data;
    updPhotoRingUI(data);
  };
  reader.readAsDataURL(file);
  input.value='';
}
function updPhotoRingUI(src){
  var ring=$('profPhotoRing');
  if(!ring)return;
  if(src){
    ring.innerHTML='<img src="'+esc(src)+'" style="width:72px;height:72px;border-radius:50%;object-fit:cover"><div class="ph-overlay">📷</div>';
  } else {
    ring.innerHTML='<span id="profPhotoEmoji">'+myProfile.avatar+'</span><div class="ph-overlay">📷</div>';
  }
}
function saveProfile(){
  var ne=$('profName'), ae=document.querySelector('#profAvs .av-o.sel');
  if(ne&&ne.value.trim())myProfile.name=ne.value.trim();
  if(ae){myProfile.avatar=ae.textContent; myProfile.color=CLRS[AVTS.indexOf(myProfile.avatar)%CLRS.length]||CLRS[0];}
  lsw('currentUser',myProfile);
  var accs=ls('accounts',{}); if(accs[_currUser]){accs[_currUser].profile=myProfile; lsw('accounts',accs);}
  updSbProf(); broadcastPresence(); showToast(T('tSav'));
  // Sync profil ke Supabase
  if(supaDb&&_currUser){
    supaDb.from('accounts').update({name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,photo:myProfile.photo||''}).eq('username',_currUser).then(function(){});
  }
}
/* ── EASTER EGG ── */
function toggleEgg(){
  var w=$('abWrap'),d=$('abDt'),b=$('abBars'),h=$('abHint');
  if(!eggAudio){
    eggAudio=new Audio('arabic.mp3'); eggAudio.loop=true;
    eggAudio.onerror=function(){showToast('❌ arabic.mp3 not found'); eggPlaying=false; w.classList.remove('playing'); d.classList.remove('playing'); b.classList.remove('on'); if(h)h.textContent=T('tapLogo');};
  }
  eggPlaying=!eggPlaying;
  w.classList.toggle('playing',eggPlaying); d.classList.toggle('playing',eggPlaying); b.classList.toggle('on',eggPlaying);
  if(eggPlaying){eggAudio.play().then(function(){if(h)h.textContent=T('playing'); showToast('🎵 Surprise!');}).catch(function(){showToast('❌ Cannot play');});}
  else{eggAudio.pause(); eggAudio.currentTime=0; if(h)h.textContent=T('tapLogo');}
}
/* ── START APP ── */
function startApp(){
  show('appMain');
  updSbProf();
  if($('profName'))$('profName').value=myProfile.name;
  updPhotoRingUI(myProfile.photo||'');
  document.querySelectorAll('#profAvs .av-o').forEach(function(b){b.classList.toggle('sel',b.textContent===myProfile.avatar);});
  chatMsgs=ls(uk('chatHistory'),{});
  groups=ls(uk('groups'),{});
  knownUsers=ls(uk('knownUsers'),{});
  loadPrivacy(); updInbox(); initMap(); initPeer(); setTimeout(initMQTT,1500); setTimeout(supaPubSelf,3000);
}
/* ── MAP — OpenLayers ── */
var olPopupOverlay=null,olPopupEl=null;
function initMap(){
  if(typeof ol==='undefined'){setTimeout(initMap,400);return;}
  if(leafMap)return;
  leafMap=new ol.Map({
    target:'map',
    layers:[new ol.layer.Tile({source:new ol.source.XYZ({url:'https://{a-d}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',attributions:'',maxZoom:19})})],
    view:new ol.View({center:ol.proj.fromLonLat([0,0]),zoom:2,enableRotation:false}),
    controls:[]
  });
  leafMap.addControl(new ol.control.Zoom({zoomInLabel:'+',zoomOutLabel:'-',className:'ol-zoom'}));
  var locEl=document.createElement('div');
  locEl.className='ol-locate ol-unselectable ol-control';
  var locBtn=document.createElement('button');
  locBtn.innerHTML='&#128205;';locBtn.title='Ke lokasi saya';
  locBtn.onclick=function(){goToMyLocation(locEl);};
  locEl.appendChild(locBtn);
  leafMap.addControl(new ol.control.Control({element:locEl}));
  olPopupEl=document.createElement('div');olPopupEl.className='ol-popup';
  olPopupOverlay=new ol.Overlay({element:olPopupEl,positioning:'bottom-center',stopEvent:true,offset:[0,-42],autoPan:{animation:{duration:250}}});
  leafMap.addOverlay(olPopupOverlay);
  leafMap.on('singleclick',function(){closeOlPopup();});
  if(!navigator.geolocation){showToast(T('tLocN'));restoreMap();return;}
  navigator.geolocation.getCurrentPosition(function(pos){
    myLat=pos.coords.latitude;myLng=pos.coords.longitude;
    leafMap.getView().animate({center:ol.proj.fromLonLat([myLng,myLat]),zoom:13,duration:800});
    placeMyMarker();broadcastPresence();restoreMap();
    if(_gunReady)gunPubSelf();
    if(_mqttReady)mqttPubSelf();
  },function(){showToast(T('tLocD'));restoreMap();},{enableHighAccuracy:true});
  navigator.geolocation.watchPosition(function(pos){
    myLat=pos.coords.latitude;myLng=pos.coords.longitude;
    if(userMarkers['__me__'])userMarkers['__me__'].setPosition(ol.proj.fromLonLat([myLng,myLat]));
    broadcastPresence();
    if(_gunReady)gunPubSelf();
    if(_mqttReady)mqttPubSelf();
    if(_supaReady)supaPubSelf();
  },null,{enableHighAccuracy:true});
}
function mkMarkerEl(color,av,online,sz){
  sz=sz||36;
  var el=document.createElement('div');el.className='cm';
  el.style.cssText='background:'+color+';width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*.42)+'px;';
  if(online){var dot=document.createElement('span');dot.className='on-dot';el.appendChild(dot);}
  if(av&&(av.startsWith('data:')||av.startsWith('http'))){
    var img=document.createElement('img');img.src=av;img.alt='';el.appendChild(img);
  }else{el.appendChild(document.createTextNode(av||'\uD83D\uDC64'));}
  return el;
}
function placeMyMarker(){
  if(!leafMap||!myLat)return;
  var el=mkMarkerEl(myProfile.color,myProfile.photo||myProfile.avatar,true,40);
  el.title=myProfile.name+' (Kamu)';
  el.onclick=function(e){e.stopPropagation();showMyPopup();};
  if(userMarkers['__me__']){var oldEl=userMarkers['__me__'].getElement();if(oldEl&&oldEl.parentNode)oldEl.parentNode.replaceChild(el,oldEl);userMarkers['__me__'].setPosition(ol.proj.fromLonLat([myLng,myLat]));}
  else{var ov=new ol.Overlay({element:el,positioning:'center-center',stopEvent:true});ov.setPosition(ol.proj.fromLonLat([myLng,myLat]));leafMap.addOverlay(ov);userMarkers['__me__']=ov;}
}
function showMyPopup(){
  var av=myProfile.photo?'<img src="'+esc(myProfile.photo)+'">':myProfile.avatar;
  olPopupEl.innerHTML='<button class="ol-popup-x" onclick="closeOlPopup()">×</button>'+
    '<div class="user-popup"><div class="up-head">'+
    '<div class="up-av" style="background:'+myProfile.color+'22">'+av+'<div class="up-av-dot on"></div></div>'+
    '<div><div class="up-name">'+esc(myProfile.name)+'</div><div class="up-stat">'+T('you')+'</div></div>'+
    '</div></div>';
  olPopupOverlay.setPosition(ol.proj.fromLonLat([myLng,myLat]));
}
function closeOlPopup(){if(olPopupOverlay)olPopupOverlay.setPosition(undefined);}
function makePopup(uid){
  var u=knownUsers[uid]||{},on=!!conns[uid];
  var av=u.photo?'<img src="'+esc(u.photo)+'">':'<span>'+(u.avatar||'👤')+'</span>';
  var hasCh=!!(chatMsgs[uid]&&chatMsgs[uid].length>0);
  var btn=hasCh
    ?'<button class="up-chat-btn" onclick="window._uc(this)" data-uid="'+esc(uid)+'">&#128172; Chat</button>'
    :'<button class="up-conn-btn" onclick="window._uconn(this)" data-uid="'+esc(uid)+'">&#128279; Connect</button>';
  return '<button class="ol-popup-x" onclick="closeOlPopup()">×</button>'+
    '<div class="user-popup"><div class="up-head">'+
    '<div class="up-av" style="background:'+(u.color||'#888')+'22">'+av+
    '<div class="up-av-dot'+(on?' on':'')+'"></div></div>'+
    '<div><div class="up-name">'+esc(u.name||'User')+'</div>'+
    '<div class="up-stat">'+(on?'🟢 '+T('on'):'⚫ '+T('off'))+'</div></div>'+
    '</div><div class="up-id">'+esc(uid)+'</div>'+
    '<div class="up-actions">'+btn+'</div></div>';
}
window._uc=function(el){closeOlPopup();openChatWith(el.dataset.uid);};
window._uconn=function(el){closeOlPopup();$('connIn').value=el.dataset.uid;showConnModal();};
function updMarker(uid,data){
  if(!leafMap)return;
  knownUsers[uid]=Object.assign(knownUsers[uid]||{},data);lsw(uk('knownUsers'),knownUsers);
  if(!data.lat||!data.lng)return;
  var u=knownUsers[uid],on=!!conns[uid],lat=data.lat,lng=data.lng;
  var el=mkMarkerEl(u.color||'#888',u.photo||(u.avatar||'\uD83D\uDC64'),on,36);
  el.title=u.name||'User';
  el.onclick=(function(la,ln,id){return function(e){e.stopPropagation();olPopupEl.innerHTML=makePopup(id);olPopupOverlay.setPosition(ol.proj.fromLonLat([ln,la]));};})(lat,lng,uid);
  if(userMarkers[uid]){var oldEl2=userMarkers[uid].getElement();if(oldEl2&&oldEl2.parentNode)oldEl2.parentNode.replaceChild(el,oldEl2);userMarkers[uid].setPosition(ol.proj.fromLonLat([lng,lat]));}
  else{var ov=new ol.Overlay({element:el,positioning:'center-center',stopEvent:true});ov.setPosition(ol.proj.fromLonLat([lng,lat]));leafMap.addOverlay(ov);userMarkers[uid]=ov;}
  updRadarTxt();
}
function restoreMap(){Object.keys(knownUsers).forEach(function(uid){var u=knownUsers[uid];if(u&&u.lat)updMarker(uid,u);});}
function goToMyLocation(btn){
  if(!leafMap)return;
  if(myLat||myLng){
    leafMap.getView().animate({center:ol.proj.fromLonLat([myLng,myLat]),zoom:16,duration:1200});
    setTimeout(function(){showMyPopup();},1400);
    if(btn)btn.classList.add('locating');setTimeout(function(){if(btn)btn.classList.remove('locating');},2000);
  }else{
    showToast(T('tLocN'));
    if(navigator.geolocation){
      if(btn)btn.classList.add('locating');
      navigator.geolocation.getCurrentPosition(function(pos){
        myLat=pos.coords.latitude;myLng=pos.coords.longitude;
        if(btn)btn.classList.remove('locating');
        leafMap.getView().animate({center:ol.proj.fromLonLat([myLng,myLat]),zoom:16,duration:1200});
        placeMyMarker();broadcastPresence();
      },function(){if(btn)btn.classList.remove('locating');},{enableHighAccuracy:true,timeout:8000});
    }
  }
}
function updMapUI(){updRadarTxt();}
function updRadarTxt(){
  var txt=$('radarTxt');if(!txt)return;
  var online=Object.keys(conns).length;
  var total=Object.keys(knownUsers).length;
  var ready=_gunReady||_mqttReady;
  if(!ready){txt.textContent='📡 Menghubungkan...';return;}
  if(total===0){txt.textContent='📡 '+(_mqttReady?'MQTT':'Gun')+' aktif — menunggu...';}
  else if(online>0){txt.textContent='🔗 '+online+' chat · 🌍 '+total+' di peta';}
  else{txt.textContent='🌍 '+total+' user ditemukan';}
}
/* ── PEER ── */
function initPeer(){
  if(typeof Peer==='undefined'){setTimeout(initPeer,400); return;}
  if(myPeer&&!myPeer.destroyed&&myPeer.id)return;
  var ownId=ls(uk('peerId'),'')||genId();
  function tryCreate(id){
    myPeer=new Peer(id,{host:'0.peerjs.com',port:443,path:'/',secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},{urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},{urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'}]}});
    myPeer.on('open',function(id){
      myId=id; lsw(uk('peerId'),id);
      connStatus=true; updBadge(); updDot(true);
      $('myIdDisp').textContent=id;
      broadcastPresence(); startDiscovery();
      /* online toast dihapus agar tidak spam */
      setTimeout(function(){Object.keys(userMarkers).forEach(function(uid){updMarker(uid,knownUsers[uid]||{});});},600);
    });
    myPeer.on('connection',function(c){handleConn(c);});
    myPeer.on('disconnected',function(){connStatus=false; updBadge(); setTimeout(function(){if(myPeer&&!myPeer.destroyed&&_online)myPeer.reconnect();},3000);});
    myPeer.on('error',function(e){
      if(e.type==='unavailable-id'){lsw(uk('peerId'),''); try{myPeer.destroy();}catch(ex){} setTimeout(function(){tryCreate(genId());},500); return;}
      if(e.type==='peer-unavailable'){showToast('❌ Peer tidak ditemukan'); return;}
      if(e.type==='network'){setTimeout(function(){if(myPeer&&myPeer.disconnected&&_online)try{myPeer.reconnect();}catch(ex){};},2000);}
    });
  }
  tryCreate(ownId);
}
/* ── DISCOVERY ── */
/* ════════════════════════════════════════
   DISCOVERY — Gun.js live listener
   Semua user yang buka app muncul di peta
   ════════════════════════════════════════ */
var _gunRetry=0;
function startDiscovery(){
  if(typeof Gun==='undefined'){
    _gunRetry++;
    if(_gunRetry>15){console.warn('Gun.js gagal load, pakai localDisc'); localDisc(); return;}
    setTimeout(startDiscovery,800); return;
  }
  try{
    gunInst=Gun({peers:GUN_RELAYS,localStorage:false,radisk:false});
    _gunRoom=gunInst.get(GUN_ROOM);
    _gunSelf=_gunRoom.get(myId);
    _gunReady=true;
    // Publish diri (dengan lat/lng)
    gunPubSelf();
    // LIVE listener — langsung muncul di peta saat ada user baru/update
    _gunRoom.map().on(function(data,uid){
      onGunPeer(data,uid);
    });
    // Republish tiap 5 detik agar ts fresh
    discInt=setInterval(function(){
      gunPubSelf();
      if(_mqttReady)mqttPubSelf();
    },30000);
    // Radar pulse
    if(scanInt)clearInterval(scanInt);
    var ring=$('radarRing'), ov=$('radarOv');
    if(ov)ov.style.display='flex';
    scanInt=setInterval(function(){
      if(ring){ring.style.animation='none';ring.offsetHeight;ring.style.animation='radarRing 2.5s ease-out forwards';}
      updRadarTxt();
    },2500);
    showToast('📡 Gun.js aktif — mencari user...');
  }catch(e){
    console.warn('Gun.js error:',e);
    localDisc();
  }
}
/* ── MQTT DISCOVERY ── */
function initMQTT(){
  if(typeof mqtt==='undefined'){setTimeout(initMQTT,700);return;}
  if(mqttClient)return;
  try{
    var cid='ping_'+(myId||'x').replace(/[^a-z0-9]/g,'')+'_'+(Date.now()%99999);
    mqttClient=mqtt.connect(MQTT_BROKER,{
      clientId:cid,clean:true,reconnectPeriod:6000,connectTimeout:18000,
      keepalive:30,
      will:{topic:MQTT_TOPIC+myId,payload:JSON.stringify({id:myId,ts:0}),retain:true,qos:0}
    });
    mqttClient.on('connect',function(){
      _mqttReady=true;
      mqttClient.subscribe(MQTT_TOPIC+'#',{qos:0});
      mqttPubSelf();
      updRadarTxt();
    });
    mqttClient.on('message',function(topic,msg){
      try{var d=JSON.parse(msg.toString()); if(d&&d.id&&d.id!==myId)onGunPeer(d,d.id);}catch(e){}
    });
    mqttClient.on('error',function(e){console.warn('MQTT err',e);});
    mqttClient.on('offline',function(){_mqttReady=false;});
    mqttClient.on('reconnect',function(){updRadarTxt();});
    /* Republish every 60s */
    setInterval(function(){if(_mqttReady&&myId)mqttPubSelf();},60000);
  }catch(e){console.warn('MQTT init fail',e);}
}
function mqttPubSelf(){
  if(!mqttClient||!mqttClient.connected||!myId)return;
  if(!privacy.map){try{mqttClient.publish(MQTT_TOPIC+myId,JSON.stringify({id:myId,ts:0}),{retain:true,qos:0});}catch(e){} return;}
  try{
    mqttClient.publish(MQTT_TOPIC+myId,JSON.stringify({
      id:myId,name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,
      photo:myProfile.photo||'',lat:myLat||0,lng:myLng||0,ts:Date.now()
    }),{retain:true,qos:0});
  }catch(e){}
}
/* ── SUPABASE ── */
function initSupabase(){
  if(typeof supabase==='undefined'){setTimeout(initSupabase,600);return;}
  if(supaDb)return;
  supaDb=supabase.createClient(SUPA_URL,SUPA_KEY);
  _supaReady=true;
  // Load user dari Supabase ke localStorage sebagai cache
  if(_currUser){
    supaDb.from('accounts').select('*').eq('username',_currUser).single().then(function(r){
      if(r.data){
        var d=r.data;
        myProfile={name:d.name,avatar:d.avatar,color:d.color,photo:d.photo||''};
        lsw('currentUser',myProfile);
        updSbProf();
      }
    });
  }
  supaSubscribe();
}
function supaPubSelf(){
  if(!supaDb||!myId||!_currUser)return;
  if(!privacy.map){
    supaDb.from('presence').upsert({peer_id:myId,username:_currUser,name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,photo:myProfile.photo||'',lat:0,lng:0,updated_at:new Date().toISOString()},{onConflict:'peer_id'}).then(function(){});
    return;
  }
  supaDb.from('presence').upsert({
    peer_id:myId,username:_currUser,name:myProfile.name,avatar:myProfile.avatar,
    color:myProfile.color,photo:myProfile.photo||'',
    lat:myLat||0,lng:myLng||0,updated_at:new Date().toISOString()
  },{onConflict:'peer_id'}).then(function(){});
}
function supaSubscribe(){
  if(!supaDb)return;
  // Realtime — user baru/update langsung muncul
  supaDb.channel('presence-live')
    .on('postgres_changes',{event:'*',schema:'public',table:'presence'},function(payload){
      var d=payload.new||payload.old; if(!d||d.peer_id===myId)return;
      if(payload.eventType==='DELETE'||!d.lat)return;
      var stale=!d.updated_at||(Date.now()-new Date(d.updated_at).getTime()>180000);
      if(stale)return;
      onGunPeer({id:d.peer_id,name:d.name,avatar:d.avatar,color:d.color,photo:d.photo||'',lat:d.lat,lng:d.lng,ts:Date.now()},d.peer_id);
    })
    .subscribe();
  // Load semua user aktif (< 3 menit)
  var since=new Date(Date.now()-180000).toISOString();
  supaDb.from('presence').select('*').gte('updated_at',since).then(function(r){
    if(!r.data)return;
    r.data.forEach(function(d){
      if(d.peer_id!==myId&&d.lat&&d.lng)
        onGunPeer({id:d.peer_id,name:d.name,avatar:d.avatar,color:d.color,photo:d.photo||'',lat:d.lat,lng:d.lng,ts:Date.now()},d.peer_id);
    });
  });
  // Republish tiap 90 detik
  setInterval(function(){if(myId&&_supaReady)supaPubSelf();},90000);
}
function gunPubSelf(){
  if(!_gunSelf||!myId||!_gunReady)return;
  if(!privacy.map){
    // Hapus diri dari peta orang lain
    try{_gunSelf.put({id:myId,ts:0,lat:0,lng:0});}catch(e){}
    return;
  }
  try{
    _gunSelf.put({
      id:myId,
      name:myProfile.name,
      avatar:myProfile.avatar,
      color:myProfile.color,
      photo:myProfile.photo||'',
      lat:myLat||0,
      lng:myLng||0,
      ts:Date.now()
    });
  }catch(e){}
}
function onGunPeer(data,uid){
  if(!data||!data.id||data.id===myId)return;
  var now=Date.now();
  var STALE=180000; // 3 menit
  if(!data.ts||(now-data.ts>STALE)){
    // Stale — hapus dari peta
    if(userMarkers[uid]&&leafMap){
      try{leafMap.removeOverlay(userMarkers[uid]);}catch(e){}
      delete userMarkers[uid];
    }
    delete knownUsers[uid];
    lsw(uk('knownUsers'),knownUsers);
    updRadarTxt();
    return;
  }
  var isNew=!knownUsers[uid];
  // Update knownUsers
  knownUsers[uid]=Object.assign(knownUsers[uid]||{},{
    name:data.name||'User',
    avatar:data.avatar||'👤',
    color:data.color||CLRS[0],
    photo:data.photo||'',
    lat:data.lat||0,
    lng:data.lng||0
  });
  lsw(uk('knownUsers'),knownUsers);
  // Pasang/update marker di peta LANGSUNG tanpa perlu P2P dulu
  if(data.lat&&data.lng&&leafMap){
    updMarker(uid,knownUsers[uid]);
  }
  updRadarTxt();
  /* toast muncul di peta dihapus — terlalu sering karena MQTT */
  // P2P connect — cooldown 60 detik per peer supaya tidak spam
  var _now=Date.now();
  var _cd=_connCooldown[uid]||0;
  if(myPeer&&myPeer.id&&(!conns[uid]||!conns[uid].open)&&(_now-_cd>60000)){
    _connCooldown[uid]=_now;
    try{handleConn(myPeer.connect(uid,{reliable:true,serialization:'json'}));}catch(ex){}
  }
}
function localDisc(){
  function w(){if(!myId||!privacy.map)return; try{var s=JSON.parse(localStorage.getItem(DISC)||'{}'); s[myId]={name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,lat:myLat,lng:myLng,ts:Date.now()}; localStorage.setItem(DISC,JSON.stringify(s));}catch(e){}}
  function sc(){if(!myPeer||!myId)return; try{var s=JSON.parse(localStorage.getItem(DISC)||'{}'),now=Date.now(); Object.keys(s).forEach(function(pid){var e=s[pid]; if(now-e.ts>120000){delete s[pid]; return;} if(pid===myId||conns[pid])return; if(e.lat&&e.lng&&!knownUsers[pid]){knownUsers[pid]={name:e.name||'User',avatar:e.avatar||'👤',color:e.color||CLRS[0],lat:e.lat,lng:e.lng}; updMarker(pid,knownUsers[pid]);} try{handleConn(myPeer.connect(pid,{reliable:true,serialization:'json'}));}catch(ex){};});}catch(e){}}
  w();sc();if(!discInt)discInt=setInterval(function(){w();sc();},5000);
}
window.addEventListener('beforeunload',function(){
  if(_gunSelf&&myId){try{_gunSelf.put({id:myId,ts:0,lat:0,lng:0});}catch(e){}}
  if(mqttClient&&mqttClient.connected&&myId){try{mqttClient.publish(MQTT_TOPIC+myId,JSON.stringify({id:myId,ts:0}),{retain:true,qos:0});}catch(e){}}
  try{var s=JSON.parse(localStorage.getItem(DISC)||'{}');if(myId)delete s[myId];localStorage.setItem(DISC,JSON.stringify(s));}catch(e){}
  if(discInt)clearInterval(discInt);
  if(scanInt)clearInterval(scanInt);
  saveChatHistory();
});
/* ── CONNECTION ── */
function handleConn(conn){
  function afterOpen(){
    conns[conn.peer]=conn; connStatus=true; updBadge(); updSbProf();
    jsend(conn.peer,{type:'presence',name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,photo:myProfile.photo||'',lat:myLat,lng:myLng});
    jsend(conn.peer,{type:'reqPresence'});
    updInbox(); if(activePid===conn.peer)updChatHd();
  }
  if(conn.open)afterOpen(); else conn.on('open',afterOpen);
  conn.on('data',function(raw){var d=typeof raw==='string'?JSON.parse(raw):raw; handleMsg(conn.peer,d);});
  PingNotif.show({ from: data.name, text: data.text, chatId: conn.peer });
  conn.on('close',function(){delete conns[conn.peer]; if(userMarkers[conn.peer])updMarker(conn.peer,knownUsers[conn.peer]||{}); updInbox(); updSbProf(); if(activePid===conn.peer)updChatHd();});
  conn.on('error',function(){delete conns[conn.peer];});
}
function jsend(pid,msg){var c=conns[pid]; if(c&&c.open)try{c.send(JSON.stringify(msg));}catch(e){}}
function broadcast(msg){Object.keys(conns).forEach(function(pid){jsend(pid,msg);});}
function broadcastPresence(){
  if(!myId)return;
  broadcast({type:'presence',name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,photo:myProfile.photo||'',lat:myLat,lng:myLng});
  if(_gunReady)gunPubSelf();
  if(_mqttReady)mqttPubSelf();
  if(_supaReady)supaPubSelf();
  updRadarTxt();
}
function handleMsg(from,d){
  if(!d||!d.type)return;
  if(d.type==='presence'){
    knownUsers[from]={name:d.name||'User',avatar:d.avatar||'👤',color:d.color||'#888',photo:d.photo||'',lat:d.lat,lng:d.lng};
    lsw(uk('knownUsers'),knownUsers); updMarker(from,knownUsers[from]); updInbox(); if(activePid===from)updChatHd(); return;
  }
  if(d.type==='reqPresence'){jsend(from,{type:'presence',name:myProfile.name,avatar:myProfile.avatar,color:myProfile.color,photo:myProfile.photo||'',lat:myLat,lng:myLng}); return;}
  if(d.type==='chat'){if(!privacy.chat&&d.sub==='dm'&&!chatMsgs[from])return; rcvMsg(from,d); return;}
  if(d.type==='media_chunk'){onMediaChunk(from,d); return;}
  if(d.type==='vn_chunk'){onVNChunk(from,d); return;}
  if(d.type==='grp_update'){
    var g=groups[d.gid];
    if(g){if(d.name)g.name=d.name; if(d.icon)g.icon=d.icon; if(d.admins)g.admins=d.admins; if(d.members)g.members=d.members; lsw(uk('groups'),groups); if(activePid===d.gid&&activeChatType==='group')renderGrpChat(); updInbox(); showToast('⚙️ Grup "'+g.name+'" diperbarui');}
    return;
  }
  if(d.type==='grp_kick'){
    if(d.gid&&d.target===myId){
      var gname=(groups[d.gid]||{}).name||'grup';
      delete groups[d.gid]; delete chatMsgs[d.gid];
      lsw(uk('groups'),groups); saveChatHistory();
      if(activePid===d.gid)closeChat();
      updInbox(); showToast('👢 '+T('tKick')+': "'+gname+'"');
    } else if(d.gid&&groups[d.gid]){
      var g2=groups[d.gid];
      g2.members=g2.members.filter(function(m){return m!==d.target;});
      if(g2.admins)g2.admins=g2.admins.filter(function(m){return m!==d.target;});
      lsw(uk('groups'),groups);
      if(activePid===d.gid&&activeChatType==='group')renderGrpChat();
      updInbox();
    }
    return;
  }
}
/* ── CONNECT MODAL ── */
function myShareUrl(){return location.href.split('?')[0]+'?c='+encodeURIComponent(myId);}
function showConnModal(){
  $('myIdDisp').textContent=myId||'...';
  $('qrWrap').style.display='none';
  show('connModal');
}
function closeConnModal(){hide('connModal'); $('qrWrap').style.display='none';}
function cpId(){if(!myId)return; if(navigator.clipboard){navigator.clipboard.writeText(myId).then(function(){showToast(T('tCp'));});} else {var ta=document.createElement('textarea'); ta.value=myId; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); showToast(T('tCp'));}}
function shareMyLink(){
  if(!myId){showToast('Belum online!'); return;}
  var url=myShareUrl();
  if(navigator.share){
    navigator.share({title:'Ping. - Chat P2P',text:'Tap untuk connect denganku di Ping!',url:url}).catch(function(){});
  } else if(navigator.clipboard){
    navigator.clipboard.writeText(url).then(function(){showToast('🔗 Link disalin!');});
  } else {
    var ta=document.createElement('textarea'); ta.value=url; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); showToast('🔗 Link disalin!');
  }
}
function showQR(){
  if(!myId){showToast('Belum online!'); return;}
  var wrap=$('qrWrap'), canvas=$('qrCanvas');
  if(wrap.style.display!=='none'){wrap.style.display='none'; return;}
  canvas.innerHTML='';
  var url=myShareUrl();
  if(typeof QRCode!=='undefined'){
    new QRCode(canvas,{text:url,width:160,height:160,colorDark:'#000',colorLight:'#fff',correctLevel:QRCode.CorrectLevel.M});
  } else {
    canvas.innerHTML='<img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data='+encodeURIComponent(url)+'" style="width:160px;height:160px;border-radius:4px;">';
  }
  wrap.style.display='block';
}
function doConnect(){
  var id=$('connIn').value.trim();
  if(!id){showToast('Masukkan ID!'); return;}
  if(!myPeer||!myPeer.id){showToast('Belum siap...'); return;}
  if(id===myId){showToast('Tidak bisa ke diri sendiri!'); return;}
  showToast('🔄 Connecting...');
  try{
    var c=myPeer.connect(id,{reliable:true,serialization:'json'});
    var to=setTimeout(function(){if(!c.open){try{c.close();}catch(e){} showToast(T('tTO'));}},25000);
    c.on('open',function(){clearTimeout(to); handleConn(c); closeConnModal(); showToast(T('tConn'));});
    c.on('error',function(e){clearTimeout(to); showToast('❌ '+e.type);});
  }catch(e){showToast('❌ '+e.message);}
}
/* ── CHAT ── */
function openChatWith(uid){
  activePid=uid; activeChatType='dm'; closeSb(); renderChat();
  if(leafMap&&knownUsers[uid]&&knownUsers[uid].lat)setTimeout(function(){leafMap.getView().animate({center:ol.proj.fromLonLat([knownUsers[uid].lng,knownUsers[uid].lat]),zoom:14,duration:800});},300);
}
function updChatHd(){
  var on=!!conns[activePid];
  var sd=$('chatStatusDot'); if(sd)sd.style.background=on?'#3ddc84':'#999';
  var st=$('chatStatusTxt'); if(st)st.textContent=on?T('on'):T('off');
}
function inpHTML(ph){
  return '<div class="inp-sec" id="inpSec">'+
    '<input type="file" id="mediaIn" accept="image/*,video/*" style="display:none" onchange="onMediaFile(this)">'+
    '<div class="inp-extras">'+
    '<button class="ib-btn" onclick="$(\'mediaIn\').click()" title="Media">📎</button>'+
    '<button class="ib-btn" id="vBtn" onmousedown="startRec()" ontouchstart="startRec(event)" onmouseup="stopRec()" ontouchend="stopRec()" title="Voice">🎙️<span class="rec-timer" id="recT">0:00</span></button>'+
    '</div>'+
    '<div class="inp-wrap"><div class="rb-glow" id="rbG"></div>'+
    '<textarea id="msgIn" rows="1" placeholder="'+ph+'" '+
    'onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();sendMsg();}" '+
    'oninput="autoGrow(this);onType()"></textarea></div>'+
    '<button class="send-btn" onclick="sendMsg()">↑</button></div>';
}
function renderChat(){
  var cc=$('chatContent');
  if(!activePid){cc.innerHTML='<div class="no-chat"><div class="no-chat-icon">💬</div><div>'+T('noChatTxt')+'</div></div>'; return;}
  if(activeChatType==='group'){renderGrpChat(); return;}
  if(activeChatType==='public'){renderPubChat(); return;}
  var u=knownUsers[activePid]||{name:'User',avatar:'👤',color:'#FF7A1A'}, on=!!conns[activePid];
  var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:34px;height:34px;border-radius:50%;object-fit:cover">':u.avatar;
  cc.innerHTML=
    '<div class="chat-hd" style="position:relative;">'+
    '<div class="chat-av" style="background:'+u.color+'22;color:'+u.color+'">'+avHtml+'</div>'+
    '<div class="chat-hd-info" onclick="showUserPanel(\''+ea(activePid)+'\')">'+
    '<div class="chat-partner">'+esc(u.name)+'</div>'+
    '<div class="chat-status"><div class="chat-status-dot" id="chatStatusDot" style="background:'+(on?'#3ddc84':'#999')+'"></div><span id="chatStatusTxt">'+(on?T('on'):T('off'))+'</span></div></div>'+
    '<button class="chat-menu-btn" onclick="togMenu()">⋯</button>'+
    '<div class="chat-menu hide" id="chatMenu">'+
    '<button class="cm-item" onclick="clrChat();closeMenu()">'+T('clrChat')+'</button>'+
    '<button class="cm-item danger" onclick="delContact();closeMenu()">🗑️ Hapus Kontak</button>'+
    '<button class="cm-item danger" onclick="closeChat();closeMenu()">'+T('clsChat')+'</button>'+
    '</div></div>'+
    '<div class="reply-bar" id="replyBar"><div class="reply-bar-tx" id="replyTx"></div><button class="reply-bar-x" onclick="cancelReply()">✕</button></div>'+
    '<div class="msgs" id="msgList"></div>'+inpHTML(T('tmsg'));
  renderMsgs(); setTimeout(function(){var i=$('msgIn'); if(i)i.focus();},250);
}
function renderGrpChat(){
  var cc=$('chatContent'), g=groups[activePid];
  if(!g){cc.innerHTML='<div class="no-chat"><div class="no-chat-icon">🕸️</div><div>Group not found</div></div>'; return;}
  var mc=g.members?g.members.length:1;
  var isAdm=isAdmin(activePid);
  cc.innerHTML=
    '<div class="chat-hd" style="position:relative;">'+
    '<div class="chat-av" style="background:var(--adim);color:var(--a);border-radius:11px;font-size:17px">'+(g.icon||'🕸️')+'</div>'+
    '<div class="chat-hd-info" onclick="showGrpInfo(\''+ea(activePid)+'\')">'+
    '<div class="chat-partner">'+esc(g.name)+'</div>'+
    '<div class="chat-status">'+mc+' '+T('mems')+' · tap untuk info</div></div>'+
    '<button class="chat-menu-btn" onclick="togMenu()">⋯</button>'+
    '<div class="chat-menu hide" id="chatMenu">'+
    (isAdm?'<button class="cm-item" onclick="showAdmPanel(\''+ea(activePid)+'\');closeMenu()">'+T('admPanel')+'</button>':'')+
    '<button class="cm-item" onclick="showGrpInfo(\''+ea(activePid)+'\');closeMenu()">'+T('grpInfo')+'</button>'+
    '<button class="cm-item" onclick="clrChat();closeMenu()">'+T('clrChat')+'</button>'+
    '<button class="cm-item danger" onclick="delGroup(\''+ea(activePid)+'\');closeMenu()">'+T('delGrp')+'</button>'+
    '<button class="cm-item danger" onclick="closeChat();closeMenu()">'+T('clsChat')+'</button>'+
    '</div></div>'+
    '<div class="reply-bar" id="replyBar"><div class="reply-bar-tx" id="replyTx"></div><button class="reply-bar-x" onclick="cancelReply()">✕</button></div>'+
    '<div class="msgs" id="msgList"></div>'+inpHTML(T('gmsg'));
  renderMsgs(); setTimeout(function(){var i=$('msgIn'); if(i)i.focus();},250);
}
function renderPubChat(){
  var cc=$('chatContent');
  cc.innerHTML=
    '<div class="chat-hd">'+
    '<div class="chat-av" style="background:rgba(255,122,26,.15);color:var(--a)">🌐</div>'+
    '<div class="chat-hd-info"><div class="chat-partner">Public Room</div><div class="chat-status">Broadcast to all connections</div></div>'+
    '<button class="chat-menu-btn" onclick="closeChat()">✕</button></div>'+
    '<div class="msgs" id="msgList"></div>'+inpHTML(T('pmsg'));
  if(!chatMsgs['__pub__'])chatMsgs['__pub__']=[];
  renderMsgs(); setTimeout(function(){var i=$('msgIn'); if(i)i.focus();},250);
}
function renderMsgs(){
  var list=$('msgList'); if(!list)return;
  var pid=activeChatType==='public'?'__pub__':activePid;
  var msgs=chatMsgs[pid]||[]; list.innerHTML=''; var lastDate='';
  msgs.forEach(function(m,i){
    var ds=fd(m.time);
    if(ds!==lastDate){lastDate=ds; var de=document.createElement('div'); de.className='msg-day'; de.textContent=ds===fd(Date.now())?T('today'):ds; list.appendChild(de);}
    var el=document.createElement('div');
    if(m.system){el.className='msg msg-sys'; el.textContent=m.text;}
    else{
      var isMe=(m.from===myId);
      el.className='msg '+(isMe?'me':activeChatType==='dm'?'them':'pub');
      el.style.animationDelay=(i*.015)+'s';
      var html='';
      if(!isMe&&m.senderName&&activeChatType!=='dm')html+='<div class="msg-sender">'+esc(m.senderName)+'</div>';
      if(m.replyTo)html+='<div class="msg-reply-preview">'+esc(m.replyTo)+'</div>';
      if(m.mediaUrl){
        var sv=ea(m.mediaUrl), isVid=m.mediaType==='video';
        html+='<div class="msg-media" onclick="openLb(\''+sv+'\','+(isVid?1:0)+')">'+(isVid?'<video src="'+m.mediaUrl+'" preload="metadata" style="max-height:150px;width:100%;border-radius:9px;display:block;"></video>':'<img src="'+m.mediaUrl+'" style="max-height:150px;width:100%;border-radius:9px;display:block;"/>')+'</div>';
      } else if(m.vnUrl){
        var vs=ea(m.vnUrl), vid='vn'+i+Date.now();
        var bars=''; for(var b=0;b<14;b++)bars+='<div class="vn-bar" style="height:'+(20+~~(Math.random()*65))+'%"></div>';
        var d2=Math.floor(m.vnDur/60)+':'+(m.vnDur%60<10?'0':'')+m.vnDur%60;
        html+='<div class="msg-vn" id="'+vid+'"><button class="vn-play" onclick="playVN(\''+vid+'\',\''+vs+'\')">▶</button><div class="vn-bars">'+bars+'</div><span class="vn-dur">'+d2+'</span></div>';
      } else {html+='<div>'+esc(m.text)+'</div>';}
      html+='<div class="msg-time">'+ft(m.time)+'</div>';
      el.innerHTML=html;
      el.oncontextmenu=function(e){e.preventDefault(); showCtx(e,m);};
    }
    list.appendChild(el);
  });
  list.scrollTop=list.scrollHeight;
}
function sendMsg(){
  var inp=$('msgIn'); if(!inp)return;
  var text=inp.value.trim(); if(!text)return;
  var t=Date.now();
  var pid=activeChatType==='public'?'__pub__':activePid;
  var msg={text:text,from:myId,time:t,replyTo:replyTo,senderName:myProfile.name};
  if(!chatMsgs[pid])chatMsgs[pid]=[];
  chatMsgs[pid].push(msg); saveChatHistory();
  if(activeChatType==='group'){
    var g=groups[activePid];
    if(g&&g.members){
      g.members.forEach(function(mid){
        if(mid!==myId)jsend(mid,{type:'chat',sub:'group',gid:activePid,gname:g.name,gicon:g.icon||'🕸️',text:text,from:myId,time:t,senderName:myProfile.name,replyTo:replyTo});
      });
    }
  } else if(activeChatType==='public'){
    broadcast({type:'chat',sub:'pub',text:text,from:myId,time:t,senderName:myProfile.name});
  } else {
    jsend(activePid,{type:'chat',sub:'dm',text:text,from:myId,time:t,replyTo:replyTo});
  }
  inp.value=''; inp.style.height='auto'; cancelReply(); renderMsgs(); updInbox();
  var rb=$('rbG'); if(rb)rb.classList.remove('on');
}
function rcvMsg(from,d){
  var target, ctype;
  if(d.sub==='group'&&d.gid){
    target=d.gid; ctype='group';
    if(!groups[d.gid]){groups[d.gid]={name:d.gname||'Group',icon:d.gicon||'🕸️',members:[from,myId],admins:[from],created:Date.now()}; lsw(uk('groups'),groups);}
    if(groups[d.gid].members.indexOf(from)<0)groups[d.gid].members.push(from);
  } else if(d.sub==='pub'){target='__pub__'; ctype='public';}
  else{target=from; ctype='dm';}
  if(!chatMsgs[target])chatMsgs[target]=[];
  chatMsgs[target].push({text:d.text,from:from,time:d.time||Date.now(),replyTo:d.replyTo,senderName:d.senderName||(knownUsers[from]||{}).name||'User',mediaUrl:d.mediaUrl,mediaType:d.mediaType,vnUrl:d.vnUrl,vnDur:d.vnDur});
  saveChatHistory();
  if(activePid===target||(activeChatType==='public'&&target==='__pub__'))renderMsgs();
  updInbox();
  if(activePid!==target&&!(activeChatType==='public'&&target==='__pub__')){
    showToast('💬 '+(d.senderName||(knownUsers[from]||{}).name||'User')+': '+(d.text||'📎').substring(0,30));
  }
}
function autoGrow(el){el.style.height='auto'; el.style.height=Math.min(el.scrollHeight,80)+'px';}
function onType(){var rb=$('rbG'); if(rb)rb.classList.toggle('on',($('msgIn').value||'').length>0);}
function togMenu(){var m=$('chatMenu'); if(m)m.classList.toggle('hide');}
function closeMenu(){var m=$('chatMenu'); if(m)m.classList.add('hide');}
function clrChat(){var pid=activeChatType==='public'?'__pub__':activePid; if(pid){chatMsgs[pid]=[]; saveChatHistory(); renderMsgs();}}
function delContact(){
  var uid=activePid; if(!uid||activeChatType!=='dm')return;
  delete chatMsgs[uid]; saveChatHistory();
  delete knownUsers[uid]; lsw(uk('knownUsers'),knownUsers);
  if(conns[uid]){try{conns[uid].close();}catch(e){} delete conns[uid];}
  if(userMarkers[uid]&&leafMap){try{leafMap.removeOverlay(userMarkers[uid]);}catch(e){} delete userMarkers[uid];}
  closeMenu(); closeChat(); updInbox(); showToast('🗑️ Kontak dihapus');
}
function closeChat(){activePid=null; activeChatType='dm'; $('chatContent').innerHTML='<div class="no-chat"><div class="no-chat-icon">💬</div><div>'+T('noChatTxt')+'</div></div>';}
function setReply(t){replyTo=t; var b=$('replyBar'),x=$('replyTx'); if(b&&x){x.textContent=t; b.classList.add('show');}}
function cancelReply(){replyTo=null; var b=$('replyBar'); if(b)b.classList.remove('show');}
document.addEventListener('click',function(e){var m=$('chatMenu'); if(m&&!m.classList.contains('hide')&&!e.target.closest('.chat-menu-btn')&&!e.target.closest('.chat-menu'))m.classList.add('hide');});
function showCtx(e,msg){
  removeCtx();
  var ctx=document.createElement('div'); ctx.className='ctx-menu'; ctx.id='ctxMenu';
  ctx.style.left=Math.min(e.clientX,window.innerWidth-155)+'px'; ctx.style.top=Math.min(e.clientY,window.innerHeight-105)+'px';
  ctx.innerHTML='<button class="ctx-item" onclick="setReply(\''+ea(msg.text||'')+'\');removeCtx()">'+T('rep')+'</button>'+
    '<button class="ctx-item" onclick="if(navigator.clipboard)navigator.clipboard.writeText(\''+ea(msg.text||'')+'\').then(function(){showToast(T(\'tCp\'))});removeCtx()">'+T('cpMsg')+'</button>';
  document.body.appendChild(ctx);
  setTimeout(function(){document.addEventListener('click',removeCtx,{once:true});},10);
}
function removeCtx(){var c=$('ctxMenu'); if(c)c.remove();}
/* ── INBOX ── */
function updInbox(){
  var list=$('inboxList'), empty=$('ibEmpty');
  var gids=Object.keys(groups);
  var chatIds=Object.keys(chatMsgs).filter(function(k){return chatMsgs[k]&&chatMsgs[k].length>0&&gids.indexOf(k)<0&&k!=='__pub__';});
  var connIds=Object.keys(conns).filter(function(k){return (!chatMsgs[k]||chatMsgs[k].length===0)&&gids.indexOf(k)<0;});
  var allIds=chatIds.concat(connIds.filter(function(k){return chatIds.indexOf(k)<0;}));
  var hasItems=allIds.length>0||gids.length>0;
  if(!hasItems){if(empty)empty.style.display=''; return;}
  if(empty)empty.style.display='none';
  Array.from(list.children).forEach(function(c){if(c!==empty)c.remove();});
  var idx=0;
  gids.forEach(function(gid){
    var g=groups[gid], msgs=chatMsgs[gid]||[], last=msgs[msgs.length-1];
    var ci=document.createElement('div'); ci.className='ci'+(activePid===gid?' act':'');
    ci.style.animation='fadeInUp .25s '+(idx*.04)+'s both';
    ci.onclick=function(){activePid=gid; activeChatType='group'; closeSb(); renderGrpChat();};
    /* wrap in swipeable container */
    var wrap=document.createElement('div'); wrap.className='ci-wrap';
    var delBg=document.createElement('div'); delBg.className='ci-del-bg'; delBg.innerHTML='<div class="del-icon">🗑️</div><div class="del-lbl">HAPUS</div>';
    var delBgL=document.createElement('div'); delBgL.className='ci-del-bg-l'; delBgL.innerHTML='<div class="del-icon">🗑️</div><div class="del-lbl">HAPUS</div>';
    delBg.style.opacity='0'; delBgL.style.opacity='0';
    wrap.appendChild(delBgL); wrap.appendChild(delBg); wrap.appendChild(ci);
    addSwipeDelete(wrap,function(){delGroup(gid);});
    ci.innerHTML='<div class="ci-grp-av" style="background:var(--adim)">'+(g.icon||'🕸️')+'</div>'+
      '<div class="ci-info"><div class="ci-name">'+esc(g.name)+'</div>'+
      '<div class="ci-prev">'+(last?(last.text||'📎').substring(0,28):T('grpBtn'))+'</div></div>'+
      '<div class="ci-meta"><div class="ci-time">'+ft(last?last.time:g.created)+'</div><div class="ci-dot" style="background:var(--a)"></div></div>';
    list.appendChild(ci); idx++;
  });
  allIds.forEach(function(uid){
    var u=knownUsers[uid]||{name:'User',avatar:'👤',color:'#FF7A1A'};
    var msgs=chatMsgs[uid]||[], last=msgs[msgs.length-1], on=!!conns[uid];
    var ci=document.createElement('div'); ci.className='ci'+(activePid===uid&&activeChatType==='dm'?' act':'');
    ci.style.animation='fadeInUp .25s '+(idx*.04)+'s both';
    ci.onclick=function(){openChatWith(uid);};
    var wrap=document.createElement('div'); wrap.className='ci-wrap';
    var delBg=document.createElement('div'); delBg.className='ci-del-bg'; delBg.innerHTML='<div class="del-icon">🗑️</div><div class="del-lbl">HAPUS</div>';
    var delBgL=document.createElement('div'); delBgL.className='ci-del-bg-l'; delBgL.innerHTML='<div class="del-icon">🗑️</div><div class="del-lbl">HAPUS</div>';
    delBg.style.opacity='0'; delBgL.style.opacity='0';
    wrap.appendChild(delBgL); wrap.appendChild(delBg); wrap.appendChild(ci);
    addSwipeDelete(wrap,function(){
      delete chatMsgs[uid]; saveChatHistory();
      if(activePid===uid)closeChat();
      updInbox(); showToast('🗑️ Chat dihapus');
    });
    var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:36px;height:36px;border-radius:50%;object-fit:cover">':u.avatar;
    ci.innerHTML='<div class="ci-av" style="background:'+u.color+'22;color:'+u.color+'">'+avHtml+'</div>'+
      '<div class="ci-info"><div class="ci-name">'+esc(u.name)+'</div>'+
      '<div class="ci-prev">'+(last?(last.text||'📎').substring(0,28):T('noMsg'))+'</div></div>'+
      '<div class="ci-meta">'+(last?'<div class="ci-time">'+ft(last.time)+'</div>':'')+
      '<div class="ci-dot'+(on?'':' off')+'"></div></div>';
    list.appendChild(ci); idx++;
  });
}

function addSwipeDelete(wrap,onDelete){
  var startX=0,startY=0,curX=0,dragging=false,confirmed=false,locked=false,dir=0;
  var ci=wrap.querySelector('.ci');
  var bgR=wrap.querySelector('.ci-del-bg'), bgL=wrap.querySelector('.ci-del-bg-l');
  var THRESHOLD=72, LOCK_ANGLE=30;
  function reset(){
    ci.style.transition='transform .3s cubic-bezier(.34,1.56,.64,1)';
    ci.style.transform='';
    if(bgR)bgR.style.opacity='';
    if(bgL)bgL.style.opacity='';
    wrap.classList.remove('swiping','confirming','confirming-l');
    setTimeout(function(){ci.style.transition='';},350);
  }
  function onStart(e){
    if(e.touches&&e.touches.length>1)return;
    var t=e.touches?e.touches[0]:e;
    startX=t.clientX; startY=t.clientY;
    dragging=true; confirmed=false; locked=false; dir=0; curX=0;
  }
  function onMove(e){
    if(!dragging)return;
    var t=e.touches?e.touches[0]:e;
    var dx=t.clientX-startX, dy=t.clientY-startY;
    if(!locked&&(Math.abs(dx)>8||Math.abs(dy)>8)){
      if(Math.abs(dy)>Math.abs(dx)*Math.tan(LOCK_ANGLE*Math.PI/180)){dragging=false;return;}
      locked=true; dir=dx<0?-1:1;
    }
    if(!locked)return;
    if(e.cancelable)e.preventDefault();
    curX=dx;
    // Clamp ke arah yang sudah dikunci
    if(dir<0)curX=Math.min(0,curX);
    else curX=Math.max(0,curX);
    ci.style.transform='translateX('+curX+'px)';
    var abs=Math.abs(curX);
    var progress=Math.min(abs/THRESHOLD,1);
    if(dir<0){
      if(bgR)bgR.style.opacity=progress;
      if(bgL)bgL.style.opacity='';
      wrap.classList.toggle('swiping',abs>8);
      if(abs>THRESHOLD&&!confirmed){confirmed=true;wrap.classList.add('confirming');if(navigator.vibrate)navigator.vibrate(40);}
      if(abs<=THRESHOLD&&confirmed){confirmed=false;wrap.classList.remove('confirming');}
    } else {
      if(bgL)bgL.style.opacity=progress;
      if(bgR)bgR.style.opacity='';
      wrap.classList.toggle('swiping',abs>8);
      if(abs>THRESHOLD&&!confirmed){confirmed=true;wrap.classList.add('confirming-l');if(navigator.vibrate)navigator.vibrate(40);}
      if(abs<=THRESHOLD&&confirmed){confirmed=false;wrap.classList.remove('confirming-l');}
    }
  }
  function onEnd(){
    if(!dragging)return; dragging=false; locked=false;
    if(confirmed){
      var slideDir=dir<0?'-100%':'100%';
      ci.style.transition='transform .25s ease-in';
      ci.style.transform='translateX('+slideDir+')';
      wrap.style.transition='max-height .3s ease .15s,opacity .25s ease .1s,margin .3s ease .15s';
      wrap.style.overflow='hidden'; wrap.style.opacity='0';
      wrap.style.maxHeight=wrap.offsetHeight+'px';
      setTimeout(function(){wrap.style.maxHeight='0';wrap.style.margin='0';},10);
      setTimeout(onDelete,420);
    } else {
      reset();
    }
  }
  wrap.addEventListener('touchstart',onStart,{passive:true});
  wrap.addEventListener('touchmove',onMove,{passive:false});
  wrap.addEventListener('touchend',onEnd);
  wrap.addEventListener('touchcancel',function(){dragging=false;reset();});
  wrap.addEventListener('mousedown',onStart);
  document.addEventListener('mousemove',function(e){if(dragging)onMove(e);});
  document.addEventListener('mouseup',function(e){if(dragging)onEnd(e);});
}
function saveChatHistory(){lsw(uk('chatHistory'),chatMsgs);}
function openPub(){closeSb(); activePid='__pub__'; activeChatType='public'; renderPubChat();}
/* ── GROUP CREATE ── */
function showCreateGroup(){
  var list=$('peerList'); list.innerHTML='';
  /* Merge: connected peers + all known users (even offline) */
  var seen={}, allPids=[];
  Object.keys(conns).forEach(function(pid){if(!seen[pid]){seen[pid]=true;allPids.push(pid);}});
  Object.keys(knownUsers).forEach(function(pid){if(!seen[pid]&&pid!==myId){seen[pid]=true;allPids.push(pid);}});
  if(allPids.length===0){
    list.innerHTML='<div style="font-size:12px;color:var(--txd);text-align:center;padding:14px">'+T('noneKnown')+'</div>';
  }else{
    /* Sort: online first */
    allPids.sort(function(a,b){return (!!conns[b])-(!!conns[a]);});
    allPids.forEach(function(pid){
      var u=knownUsers[pid]||{name:pid.substring(0,12),avatar:'👤',color:'#888',photo:''};
      var on=!!conns[pid];
      var item=document.createElement('div'); item.className='peer-item'; item.dataset.pid=pid;
      var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:30px;height:30px;border-radius:50%;object-fit:cover">':u.avatar;
      item.innerHTML='<div class="peer-item-av" style="background:'+u.color+'22;color:'+u.color+'">'+avHtml+'</div>'+
        '<div class="peer-item-name">'+esc(u.name||pid.substring(0,12))+'</div>'+
        '<div class="peer-item-dot'+(on?'':' off')+'"></div><div class="peer-check"></div>';
      item.onclick=function(){item.classList.toggle('sel'); item.querySelector('.peer-check').textContent=item.classList.contains('sel')?'✓':'';};
      list.appendChild(item);
    });
  }
  $('grpNameIn').value='';
  document.querySelectorAll('#iconRow .icon-opt').forEach(function(x,i){x.classList.toggle('sel',i===0);});
  show('grpModal');
}
function closeGrpModal(){hide('grpModal');}
function createGroupDo(){
  var selPeers=[];
  document.querySelectorAll('#peerList .peer-item.sel').forEach(function(el){selPeers.push(el.dataset.pid);});
  var name=$('grpNameIn').value.trim();
  if(!name){showToast('Masukkan nama grup!'); return;}
  var iconEl=document.querySelector('#iconRow .icon-opt.sel');
  var icon=iconEl?iconEl.dataset.ic:'🕸️';
  var gid='g'+Date.now();
  var members=[myId].concat(selPeers);
  groups[gid]={name:name,icon:icon,members:members,admins:[myId],created:Date.now()};
  lsw(uk('groups'),groups);
  selPeers.forEach(function(pid){jsend(pid,{type:'chat',sub:'group',gid:gid,gname:name,gicon:icon,text:icon+' Grup "'+name+'" dibuat',from:myId,time:Date.now(),senderName:myProfile.name});});
  closeGrpModal(); showToast(T('tGrpC')); updInbox();
  activePid=gid; activeChatType='group'; closeSb();
  if(!chatMsgs[gid])chatMsgs[gid]=[];
  chatMsgs[gid].push({text:icon+' Grup "'+name+'" dibuat',from:'sys',time:Date.now(),system:true});
  saveChatHistory(); renderGrpChat();
}
function delGroup(gid){
  var g=groups[gid];
  if(g&&g.members)g.members.filter(function(m){return m!==myId;}).forEach(function(m){jsend(m,{type:'grp_kick',gid:gid,target:m,by:myId});});
  delete groups[gid]; delete chatMsgs[gid];
  lsw(uk('groups'),groups); saveChatHistory();
  closeChat(); updInbox(); showToast(T('tGrpD'));
}

/* Add member to existing group (online or offline) */
function showAddMember(gid){
  var g=groups[gid]; if(!g)return;
  var old=document.getElementById('addMembPanel'); if(old)old.remove();
  var panel=document.createElement('div'); panel.className='gi-panel'; panel.id='addMembPanel';
  panel.onclick=function(e){if(e.target===panel)panel.remove();};
  /* Build card */
  var card=document.createElement('div'); card.className='gi-card';
  /* Header */
  var hd=document.createElement('div'); hd.className='gi-hd';
  hd.innerHTML='<div class="gi-av">\uD83D\uDC64</div>'+
    '<div class="gi-info"><div class="gi-name">Tambah Anggota</div><div class="gi-meta">'+esc(g.name)+'</div></div>';
  var xBtn=document.createElement('button'); xBtn.className='gi-x'; xBtn.textContent='\u00d7';
  xBtn.onclick=function(){panel.remove();};
  hd.appendChild(xBtn); card.appendChild(hd);
  /* Member list */
  var sec=document.createElement('div'); sec.className='gi-sec'; sec.style.paddingTop='8px';
  var seen={};g.members.forEach(function(m){seen[m]=true;});
  var allPids=[];
  Object.keys(conns).forEach(function(pid){if(!seen[pid])allPids.push(pid);});
  Object.keys(knownUsers).forEach(function(pid){if(!seen[pid]&&allPids.indexOf(pid)<0&&pid!==myId)allPids.push(pid);});
  if(allPids.length===0){
    var empty=document.createElement('div');
    empty.style.cssText='font-size:12px;color:var(--txd);text-align:center;padding:14px';
    empty.textContent='Tidak ada pengguna lain';
    sec.appendChild(empty);
  }else{
    allPids.sort(function(a,b){return (!!conns[b])-(!!conns[a]);});
    allPids.forEach(function(pid){
      var u=knownUsers[pid]||{name:pid.substring(0,12),avatar:'\uD83D\uDC64',color:'#888'};
      var on=!!conns[pid];
      var row=document.createElement('div');
      row.className='adm-member'; row.style.cursor='pointer';
      var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:28px;height:28px;border-radius:50%;object-fit:cover">':(u.avatar||'\uD83D\uDC64');
      row.innerHTML='<div class="adm-m-av" style="background:'+esc(u.color||'#888')+'22">'+avHtml+'</div>'+
        '<div class="adm-m-info"><div class="adm-m-name">'+esc(u.name||'User')+'</div>'+
        '<div class="adm-m-sub"><span class="adm-m-dot'+(on?' on':'')+'"></span>'+(on?T('on'):T('off'))+'</div></div>'+
        '<div style="font-size:18px;color:var(--a)">+</div>';
      row.onclick=(function(p,r){return function(){doAddMember(gid,p,r);};})(pid,row);
      sec.appendChild(row);
    });
  }
  card.appendChild(sec);
  panel.appendChild(card);
  document.body.appendChild(panel);
}
function doAddMember(gid,pid,row){
  var g=groups[gid]; if(!g)return;
  if(g.members.indexOf(pid)>=0){showToast('Sudah ada di grup'); return;}
  g.members.push(pid);
  lsw(uk('groups'),groups);
  /* Notify if online */
  jsend(pid,{type:'chat',sub:'group',gid:gid,gname:g.name,gicon:g.icon||'🕸️',
    text:'👥 Kamu ditambahkan ke grup "'+g.name+'"',
    from:myId,time:Date.now(),senderName:myProfile.name});
  /* Broadcast to existing members */
  g.members.filter(function(m){return m!==myId&&m!==pid;}).forEach(function(m){
    jsend(m,{type:'grp_update',gid:gid,name:g.name,icon:g.icon,admins:g.admins,members:g.members});
  });
  var u=knownUsers[pid]||{name:pid.substring(0,12)};
  showToast('✅ '+esc(u.name)+' ditambahkan!');
  if(row)row.style.opacity='0.35';
  /* Refresh admin panel if open */
  var adm=document.getElementById('admPanel');
  if(adm){adm.remove(); showAdmPanel(gid);}
}

/* ── GROUP INFO (read-only for non-admins) ── */
function showGrpInfo(gid){
  if(isAdmin(gid)){showAdmPanel(gid); return;}
  var g=groups[gid]; if(!g)return;
  var mems=g.members||[], mHtml='';
  mems.forEach(function(mid){
    var u=mid===myId?myProfile:(knownUsers[mid]||{name:'User',avatar:'👤',color:'#888'});
    var on=mid===myId||!!conns[mid], isAdm=g.admins&&g.admins.indexOf(mid)>=0;
    var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:30px;height:30px;border-radius:50%;object-fit:cover">':u.avatar;
    mHtml+='<div class="gi-member"><div class="gi-m-av" style="background:'+(u.color||'#888')+'22">'+avHtml+'</div>'+
      '<div class="gi-m-name">'+esc(u.name||'User')+(mid===myId?' ('+T('you')+')':'')+'</div>'+
      (isAdm?'<div class="gi-m-role">👑 Admin</div>':'')+
      '<div class="gi-m-dot'+(on?' on':'')+'"></div></div>';
  });
  var panel=document.createElement('div'); panel.className='gi-panel';
  panel.onclick=function(e){if(e.target===panel)panel.remove();};
  panel.innerHTML='<div class="gi-card"><div class="gi-hd"><div class="gi-av">'+(g.icon||'🕸️')+'</div>'+
    '<div class="gi-info"><div class="gi-name">'+esc(g.name)+'</div><div class="gi-meta">'+mems.length+' '+T('mems')+'</div></div>'+
    '<button class="gi-x" onclick="this.closest(\'.gi-panel\').remove()">✕</button></div>'+
    '<div class="gi-sec"><div class="gi-sec-lbl">'+T('mems').toUpperCase()+'</div>'+mHtml+'</div>'+
    '<div class="gi-acts"><button class="gi-btn danger" onclick="delGroup(\''+ea(gid)+'\');this.closest(\'.gi-panel\').remove()">'+T('delGrp')+'</button></div></div>';
  document.body.appendChild(panel);
}
/* ── USER INFO PANEL ── */
function showUserPanel(uid){
  var u=knownUsers[uid]||{name:'User',avatar:'👤',color:'#888'}, on=!!conns[uid];
  var panel=document.createElement('div'); panel.className='gi-panel';
  panel.onclick=function(e){if(e.target===panel)panel.remove();};
  var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:46px;height:46px;border-radius:50%;object-fit:cover">':u.avatar;
  panel.innerHTML='<div class="gi-card"><div class="gi-hd"><div class="gi-av" style="border-radius:50%;background:'+u.color+'22">'+avHtml+'</div>'+
    '<div class="gi-info"><div class="gi-name">'+esc(u.name)+'</div><div class="gi-meta">'+(on?'🟢 '+T('on'):'⚫ '+T('off'))+'</div></div>'+
    '<button class="gi-x" onclick="this.closest(\'.gi-panel\').remove()">✕</button></div>'+
    '<div class="gi-sec"><div class="gi-sec-lbl">ID</div><div style="font-size:11px;font-family:monospace;color:var(--txd);word-break:break-all">'+esc(uid)+'</div></div>'+
    '<div class="gi-acts"><button class="gi-btn primary" onclick="openChatWith(\''+ea(uid)+'\');this.closest(\'.gi-panel\').remove()">💬 Chat</button></div></div>';
  document.body.appendChild(panel);
}
/* ── ADMIN CHECK ── */
function isAdmin(gid){
  var g=groups[gid]; if(!g)return false;
  if(!g.admins||g.admins.length===0)return g.members&&g.members[0]===myId;
  return g.admins.indexOf(myId)>=0;
}
/* ── ADMIN PANEL ── */
function showAdmPanel(gid){
  var g=groups[gid]; if(!g)return;
  _admGid=gid; _admIcon=g.icon||'🕸️';
  var old=document.getElementById('admPanel'); if(old)old.remove();
  var mems=g.members||[];
  var iconOpts='';
  GICONS.forEach(function(ic){iconOpts+='<div class="adm-icon-opt'+(ic===_admIcon?' sel':'')+'" onclick="admPickIcon(this,\''+ic+'\')" data-ic="'+ic+'">'+ic+'</div>';});
  var mRows='';
  mems.forEach(function(mid){
    var u=mid===myId?myProfile:(knownUsers[mid]||{name:mid.substring(0,10),avatar:'👤',color:'#888'});
    var on=mid===myId||!!conns[mid], isAdm=g.admins&&g.admins.indexOf(mid)>=0;
    var avHtml=u.photo?'<img src="'+esc(u.photo)+'" style="width:34px;height:34px;border-radius:50%;object-fit:cover">':u.avatar;
    var btns='';
    if(mid!==myId){
      btns='<div class="adm-m-acts">'+
        '<button class="adm-m-btn promote" id="admPromo_'+mid+'" onclick="admToggleAdmin(\''+ea(gid)+'\',\''+ea(mid)+'\')">'+(!isAdm?'⬆️ Jadikan Admin':'👑 Cabut Admin')+'</button>'+
        '<button class="adm-m-btn kick" onclick="admKick(\''+ea(gid)+'\',\''+ea(mid)+'\')">👢 Kick</button>'+
        '</div>';
    }
    mRows+='<div class="adm-member" id="admRow_'+mid+'">'+
      '<div class="adm-m-av">'+avHtml+'</div>'+
      '<div class="adm-m-info"><div class="adm-m-name">'+esc(u.name||'User')+(mid===myId?' <span style="opacity:.5;font-size:10px">('+T('you')+')</span>':'')+'</div>'+
      '<div class="adm-m-sub"><span class="adm-m-dot'+(on?' on':'')+'"></span>'+(on?T('on'):T('off'))+
      (isAdm?' <span class="adm-badge" id="admBadge_'+mid+'">👑 Admin</span>':'<span id="admBadge_'+mid+'"></span>')+'</div></div>'+btns+'</div>';
  });
  var panel=document.createElement('div'); panel.className='adm-panel'; panel.id='admPanel';
  panel.onclick=function(e){if(e.target===panel)panel.remove();};
  panel.innerHTML=
    '<div class="adm-card">'+
    '<div class="adm-hd"><div class="adm-crown">👑</div>'+
    '<div><div class="adm-title">Admin Panel</div><div class="adm-sub" id="admSubTxt">'+esc(g.name)+'</div></div>'+
    '<button class="adm-x" onclick="document.getElementById(\'admPanel\').remove()">✕</button></div>'+
    /* Section 1: Profil grup */
    '<div class="adm-sec">'+
    '<div class="adm-sec-lbl">🖼️ Profil Grup</div>'+
    '<div class="adm-prof-row">'+
    '<div class="adm-icon-big" id="admIconBig" onclick="admToggleIconPicker()" title="Ganti ikon">'+_admIcon+'</div>'+
    '<input class="adm-name-in" id="admNameIn" value="'+esc(g.name)+'" placeholder="Nama grup...">'+
    '</div>'+
    '<div class="adm-icon-picker" id="admIconPicker">'+iconOpts+'</div>'+
    '<button class="adm-save-btn" onclick="admSaveProfile(\''+ea(gid)+'\')">💾 Simpan Perubahan</button>'+
    '</div>'+
    /* Section 2: Kelola Anggota */
    '<div class="adm-sec">'+
    '<div class="adm-sec-lbl" style="display:flex;align-items:center;justify-content:space-between">\uD83D\uDC65 Kelola Anggota ('+mems.length+')<button id="addMemBtn" data-gid="'+esc(gid)+'" style="font-size:10px;background:var(--adim);border:1px solid var(--aglow);color:var(--a);border-radius:7px;padding:3px 9px;cursor:pointer;font-weight:600">+ Tambah</button></div>'+
    mRows+
    '</div>'+
    /* Section 3: Danger Zone */
    '<div class="adm-sec">'+
    '<div class="adm-sec-lbl">⚠️ Danger Zone</div>'+
    '<button onclick="delGroup(\''+ea(gid)+'\');document.getElementById(\'admPanel\').remove()" style="width:100%;padding:10px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;background:rgba(255,60,60,.1);border:1.5px solid rgba(255,60,60,.25);color:#ff6b6b;font-family:\'DM Sans\',sans-serif;transition:background .2s" onmouseover="this.style.background=\'rgba(255,60,60,.2)\'" onmouseout="this.style.background=\'rgba(255,60,60,.1)\'">🗑️ Hapus Grup</button>'+
    '</div>'+
    '</div>';
  document.body.appendChild(panel);
  var addBtn=document.getElementById('addMemBtn');
  if(addBtn){
    var _gid=gid;
    addBtn.onclick=function(){showAddMember(_gid);};
  }
}
function admPickIcon(el,ic){
  _admIcon=ic;
  document.querySelectorAll('.adm-icon-opt').forEach(function(x){x.classList.remove('sel');});
  el.classList.add('sel');
  var big=$('admIconBig'); if(big)big.textContent=ic;
}
function admToggleIconPicker(){var p=$('admIconPicker'); if(p)p.classList.toggle('open');}
function admSaveProfile(gid){
  var g=groups[gid]; if(!g)return;
  var ni=$('admNameIn'); var newName=ni?ni.value.trim():'';
  if(!newName){showToast('Nama tidak boleh kosong!'); return;}
  var newIcon=_admIcon||g.icon;
  if(newName===g.name&&newIcon===g.icon){showToast('Tidak ada perubahan'); return;}
  g.name=newName; g.icon=newIcon; lsw(uk('groups'),groups);
  var pay={type:'grp_update',gid:gid,name:newName,icon:newIcon,admins:g.admins};
  g.members.forEach(function(mid){if(mid!==myId)jsend(mid,pay);});
  if(!chatMsgs[gid])chatMsgs[gid]=[];
  chatMsgs[gid].push({text:'⚙️ Grup diperbarui: "'+newName+'" '+newIcon,from:'sys',time:Date.now(),system:true});
  saveChatHistory();
  if(activePid===gid&&activeChatType==='group')renderGrpChat();
  updInbox();
  var sub=$('admSubTxt'); if(sub)sub.textContent=newName;
  var picker=$('admIconPicker'); if(picker)picker.classList.remove('open');
  showToast('✅ Profil grup disimpan!');
}
function admToggleAdmin(gid,mid){
  var g=groups[gid]; if(!g)return;
  if(!g.admins)g.admins=[g.members[0]];
  var idx=g.admins.indexOf(mid);
  if(idx>=0){
    if(g.admins.length<=1){showToast('Minimal 1 admin!'); return;}
    g.admins.splice(idx,1);
    var btn=$('admPromo_'+mid); if(btn)btn.textContent='⬆️ Jadikan Admin';
    var badge=$('admBadge_'+mid); if(badge)badge.textContent='';
  } else {
    g.admins.push(mid);
    var btn2=$('admPromo_'+mid); if(btn2)btn2.textContent='👑 Cabut Admin';
    var badge2=$('admBadge_'+mid); if(badge2)badge2.innerHTML='👑 Admin';
  }
  lsw(uk('groups'),groups);
  var pay={type:'grp_update',gid:gid,admins:g.admins};
  g.members.forEach(function(m){if(m!==myId)jsend(m,pay);});
  var u=knownUsers[mid]||{name:mid.substring(0,10)};
  showToast((g.admins.indexOf(mid)>=0?'👑 ':' 🔽 ')+u.name+(g.admins.indexOf(mid)>=0?' dijadikan admin':' diturunkan dari admin'));
}
function admKick(gid,mid){
  var g=groups[gid]; if(!g)return;
  var u=knownUsers[mid]||{name:mid.substring(0,10)};
  if(!confirm('Kick '+u.name+' dari grup?'))return;
  /* Play kick animation then remove row */
  var row=$('admRow_'+mid);
  if(row){
    row.style.animation='groupKick .45s ease-in-out forwards';
    setTimeout(function(){if(row.parentNode)row.remove();},460);
  }
  /* Send kick to the member and broadcast to others */
  jsend(mid,{type:'grp_kick',gid:gid,target:mid,by:myId});
  g.members.filter(function(m){return m!==myId&&m!==mid;}).forEach(function(m){jsend(m,{type:'grp_kick',gid:gid,target:mid,by:myId});});
  g.members=g.members.filter(function(m){return m!==mid;});
  if(g.admins)g.admins=g.admins.filter(function(m){return m!==mid;});
  lsw(uk('groups'),groups);
  /* System message */
  if(!chatMsgs[gid])chatMsgs[gid]=[];
  chatMsgs[gid].push({text:'👢 '+u.name+' telah dikeluarkan dari grup',from:'sys',time:Date.now(),system:true});
  saveChatHistory();
  if(activePid===gid&&activeChatType==='group')renderGrpChat();
  updInbox();
  /* Update member count label */
  var lbl=document.querySelector('#admPanel .adm-sec-lbl');
  if(lbl&&lbl.textContent&&lbl.textContent.indexOf('Anggota')>=0)lbl.innerHTML='👥 Kelola Anggota ('+g.members.length+')&nbsp;<span style="flex:1;height:1px;display:inline-block;background:var(--bd);vertical-align:middle"></span>';
  showToast('👢 '+u.name+' dikeluarkan dari grup');
}
/* ── MEDIA ── */
function onMediaFile(input){
  var file=input.files[0]; if(!file)return;
  var max=file.type.startsWith('video')?8:4;
  if(file.size>max*1024*1024){showToast(T('tFile')+' (max '+max+'MB)'); input.value=''; return;}
  var reader=new FileReader();
  reader.onload=function(e){
    var data=e.target.result, isVid=file.type.startsWith('video');
    var pid=activeChatType==='public'?'__pub__':activePid;
    var msg={from:myId,time:Date.now(),mediaUrl:data,mediaType:isVid?'video':'image',text:'',senderName:myProfile.name};
    if(!chatMsgs[pid])chatMsgs[pid]=[];
    chatMsgs[pid].push(msg); saveChatHistory(); renderMsgs(); updInbox();
    var tgts=getTgts(), id='m'+Date.now(), total=Math.ceil(data.length/CHUNK);
    tgts.forEach(function(ptid){for(var i=0;i<total;i++)jsend(ptid,{type:'media_chunk',mtype:isVid?'video':'image',id:id,idx:i,total:total,chunk:data.slice(i*CHUNK,(i+1)*CHUNK),pid:pid,senderName:myProfile.name});});
  };
  reader.readAsDataURL(file); input.value='';
}
var _mc={};
function onMediaChunk(from,d){
  if(!_mc[d.id])_mc[d.id]={chunks:new Array(d.total),recv:0,mtype:d.mtype,pid:d.pid,sname:d.senderName};
  var mc=_mc[d.id]; if(!mc.chunks[d.idx]){mc.chunks[d.idx]=d.chunk; mc.recv++;}
  if(mc.recv>=d.total){
    var url=mc.chunks.join(''), target=mc.pid||from;
    var msg={from:from,time:Date.now(),mediaUrl:url,mediaType:mc.mtype,text:'',senderName:mc.sname};
    if(!chatMsgs[target])chatMsgs[target]=[];
    chatMsgs[target].push(msg); saveChatHistory();
    if(activePid===target||(activeChatType==='public'&&target==='__pub__'))renderMsgs();
    updInbox(); delete _mc[d.id];
  }
}
function openLb(src,isVid){var img=$('lbImg'),vid=$('lbVid'); if(isVid){img.style.display='none'; vid.style.display=''; vid.src=src; vid.load();}else{vid.style.display='none'; img.style.display=''; img.src=src;} $('lightbox').classList.add('open');}
function closeLb(){$('lightbox').classList.remove('open'); $('lbVid').pause(); $('lbVid').src='';}
$('lightbox').addEventListener('click',function(e){if(e.target===$('lightbox'))closeLb();});
/* ── VOICE NOTE ── */
var _mr=null,_rc=[],_rto=null,_rs=0,_ri=null;
function startRec(e){
  if(e&&e.preventDefault)e.preventDefault();
  if(_mr&&_mr.state==='recording')return;
  if(!navigator.mediaDevices){showToast(T('tMic')); return;}
  if(!getTgts().length){showToast('Belum terhubung!'); return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    _rc=[]; _rs=0;
    var vb=$('vBtn'),rt=$('recT'); if(rt)rt.textContent='0:00'; if(vb)vb.classList.add('recording');
    _mr=new MediaRecorder(stream);
    _mr.ondataavailable=function(ev){if(ev.data.size>0)_rc.push(ev.data);};
    _mr.onstop=function(){
      stream.getTracks().forEach(function(t){t.stop();});
      var vb2=$('vBtn'); if(vb2)vb2.classList.remove('recording'); clearInterval(_ri);
      if(_rs<1){showToast(T('tRecS')); return;}
      var blob=new Blob(_rc,{type:'audio/webm'});
      var reader=new FileReader();
      reader.onload=function(ev){
        var url=ev.target.result, dur=_rs;
        var pid=activeChatType==='public'?'__pub__':activePid;
        var msg={from:myId,time:Date.now(),vnUrl:url,vnDur:dur,text:'',senderName:myProfile.name};
        if(!chatMsgs[pid])chatMsgs[pid]=[];
        chatMsgs[pid].push(msg); saveChatHistory(); renderMsgs(); updInbox();
        var tgts=getTgts(), id2='vn'+Date.now(), total=Math.ceil(url.length/CHUNK);
        tgts.forEach(function(ptid){for(var i=0;i<total;i++)jsend(ptid,{type:'vn_chunk',id:id2,idx:i,total:total,chunk:url.slice(i*CHUNK,(i+1)*CHUNK),dur:dur,pid:pid,senderName:myProfile.name});});
      };
      reader.readAsDataURL(blob);
    };
    _mr.start();
    _ri=setInterval(function(){_rs++; var m=Math.floor(_rs/60),s=_rs%60; var rt2=$('recT'); if(rt2)rt2.textContent=m+':'+(s<10?'0':'')+s;},1000);
    _rto=setTimeout(stopRec,60000);
  }).catch(function(){showToast(T('tMic'));});
}
function stopRec(){clearTimeout(_rto); if(_mr&&_mr.state==='recording')_mr.stop(); clearInterval(_ri);}
var _vc={};
function onVNChunk(from,d){
  if(!_vc[d.id])_vc[d.id]={chunks:new Array(d.total),recv:0,dur:d.dur,pid:d.pid,sname:d.senderName};
  var vc=_vc[d.id]; if(!vc.chunks[d.idx]){vc.chunks[d.idx]=d.chunk; vc.recv++;}
  if(vc.recv>=d.total){
    var url=vc.chunks.join(''), target=vc.pid||from;
    var msg={from:from,time:Date.now(),vnUrl:url,vnDur:vc.dur,text:'',senderName:vc.sname};
    if(!chatMsgs[target])chatMsgs[target]=[];
    chatMsgs[target].push(msg); saveChatHistory();
    if(activePid===target||(activeChatType==='public'&&target==='__pub__'))renderMsgs();
    updInbox(); delete _vc[d.id];
  }
}
var _cva=null,_cvi=null;
function playVN(id,url){
  var btn=document.querySelector('#'+id+' .vn-play');
  if(_cva&&_cvi===id){if(!_cva.paused){_cva.pause(); if(btn)btn.textContent='▶'; return;}else{_cva.play(); if(btn)btn.textContent='⏸'; return;}}
  if(_cva){_cva.pause(); var ob=document.querySelector('#'+_cvi+' .vn-play'); if(ob)ob.textContent='▶';}
  _cva=new Audio(url); _cvi=id;
  _cva.onended=function(){if(btn)btn.textContent='▶'; _cva=null; _cvi=null;};
  _cva.play(); if(btn)btn.textContent='⏸';
}
function getTgts(){
  if(activeChatType==='group'){var g=groups[activePid]; return g&&g.members?g.members.filter(function(m){return m!==myId&&conns[m]&&conns[m].open;}):[]}
  if(activeChatType==='public')return Object.keys(conns).filter(function(p){return conns[p]&&conns[p].open;});
  return conns[activePid]&&conns[activePid].open?[activePid]:[];
}
/* ── RESIZE HANDLE ── */
function initResizeHandle(){
  var h=$('resizeH'),ma=$('mainArea'),ms=$('mapSec'),cs=$('chatSec');
  var drag=false,sp=0,sm=0,tot=0,isH=false;
  function down(e){
    e.preventDefault(); drag=true; h.classList.add('active'); isH=window.innerWidth>=600;
    var r=ma.getBoundingClientRect();
    sp=isH?(e.clientX||(e.touches&&e.touches[0]?e.touches[0].clientX:0)||0):(e.clientY||(e.touches&&e.touches[0]?e.touches[0].clientY:0)||0);
    sm=isH?ms.getBoundingClientRect().width:ms.getBoundingClientRect().height;
    tot=isH?(r.width-h.getBoundingClientRect().width-10):(r.height-h.getBoundingClientRect().height-10);
    document.body.style.cursor=isH?'ew-resize':'ns-resize'; document.body.style.userSelect='none';
    document.addEventListener('pointermove',mv,{passive:false}); document.addEventListener('pointerup',up);
    document.addEventListener('touchmove',tmv,{passive:false}); document.addEventListener('touchend',up);
  }
  function move(pos){if(!drag)return; var ns=Math.max(80,Math.min(tot-80,sm+(pos-sp))); ms.style.flex='0 0 '+(ns/tot*100)+'%'; cs.style.flex='1 1 0%'; if(leafMap)leafMap.updateSize();}
  function mv(e){e.preventDefault(); move(isH?e.clientX:e.clientY);}
  function tmv(e){e.preventDefault(); move(isH?e.touches[0].clientX:e.touches[0].clientY);}
  function up(){drag=false; h.classList.remove('active'); document.body.style.cursor=''; document.body.style.userSelect=''; document.removeEventListener('pointermove',mv); document.removeEventListener('pointerup',up); document.removeEventListener('touchmove',tmv); document.removeEventListener('touchend',up); if(leafMap)setTimeout(function(){leafMap.updateSize();},100);}
  h.addEventListener('pointerdown',down);
  h.addEventListener('touchstart',function(e){e.preventDefault(); var t=e.touches[0]; down({clientX:t.clientX,clientY:t.clientY,preventDefault:function(){},touches:e.touches});},{passive:false});
  h.addEventListener('dblclick',function(){ms.style.transition='flex .45s'; cs.style.transition='flex .45s'; ms.style.flex='0 0 45%'; cs.style.flex='1 1 0%'; setTimeout(function(){ms.style.transition=''; cs.style.transition=''; if(leafMap)leafMap.updateSize();},500);});
}
