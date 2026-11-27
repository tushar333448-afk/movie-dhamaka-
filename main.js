<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Movie Dhamaka - Cinema Box</title>
<style>
  :root{--p:#ffbd00;--a:#ef4444;--bg:#07080d;--card:#131622;--sf:#1c2133;--txt:#f8fafc;--mut:#94a3b8;--bd:rgba(255,255,255,.09)}
  *{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif}
  body{background:radial-gradient(circle at top,#1b2238,var(--bg) 65%);color:var(--txt);min-height:100vh;padding-bottom:80px}
  .wrap{max-width:780px;margin:0 auto;padding:12px}
  .nav{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:rgba(19,22,34,.92);border:1px solid var(--bd);border-radius:14px;margin-bottom:14px;position:sticky;top:8px;z-index:99}
  .brand{display:flex;align-items:center;gap:9px;cursor:pointer}
  .logo{width:34px;height:34px;background:linear-gradient(135deg,var(--p),#ff7b00);color:#000;border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px}
  .brand h1{font-size:16px;color:var(--p);line-height:1.1}
  .brand small{font-size:10px;color:var(--mut)}
  .nav-btns{display:flex;gap:7px}
  .ibtn{background:var(--sf);color:#fff;border:1px solid var(--bd);width:36px;height:36px;border-radius:9px;font-size:16px;cursor:pointer}
  .hero{position:relative;height:210px;border-radius:18px;overflow:hidden;margin-bottom:14px;border:1px solid rgba(255,189,0,.25);cursor:pointer;background:#111}
  .hero img{width:100%;height:100%;object-fit:cover;filter:brightness(.62)}
  .hero-in{position:absolute;inset:0;background:linear-gradient(to top,#07080d 12%,transparent 85%);padding:16px;display:flex;flex-direction:column;justify-content:flex-end}
  .tag{background:var(--a);color:#fff;font-size:10px;font-weight:700;padding:2px 9px;border-radius:99px;width:fit-content;margin-bottom:5px}
  .hero-in h2{font-size:20px;margin-bottom:4px}
  .meta{font-size:11.5px;color:#cbd5e1;margin-bottom:10px;display:flex;gap:10px}
  .btn{background:var(--p);color:#000;border:none;padding:9px 15px;border-radius:9px;font-weight:700;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;text-decoration:none}
  .btn2{background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.2);padding:9px 14px;border-radius:9px;font-weight:600;font-size:12.5px;cursor:pointer}
  .ad{display:none;background:linear-gradient(135deg,#1c2133,#111420);border:1px dashed var(--p);border-radius:12px;padding:11px;margin:12px 0;text-align:center;cursor:pointer}
  .ad.on{display:block}.ad p{color:var(--p);font-size:13px;font-weight:700}.ad small{color:var(--mut);font-size:11px}
  .search{position:relative;margin-bottom:13px}
  .search input{width:100%;padding:12px 14px 12px 38px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:#fff;font-size:14px;outline:none}
  .search input:focus{border-color:var(--p)}
  .search span{position:absolute;left:12px;top:50%;transform:translateY(-50%)}
  .cats{display:flex;gap:7px;overflow-x:auto;padding-bottom:10px;scrollbar-width:none}
  .cats::-webkit-scrollbar{display:none}
  .cats button{background:var(--card);color:var(--mut);border:1px solid var(--bd);padding:7px 14px;border-radius:99px;font-size:12px;white-space:nowrap;cursor:pointer}
  .cats button.on{background:var(--p);color:#000;font-weight:700;border-color:var(--p)}
  .head{display:flex;justify-content:space-between;align-items:center;margin:10px 0}
  .head h3{color:var(--p);font-size:15px}.head span{font-size:12px;color:var(--mut)}
  .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
  @media(min-width:540px){.grid{grid-template-columns:repeat(3,1fr)}}
  .card{background:var(--card);border-radius:14px;overflow:hidden;border:1px solid var(--bd);cursor:pointer}
  .pwrap{position:relative;aspect-ratio:2/3;background:#1c2133}
  .pwrap img{width:100%;height:100%;object-fit:cover}
  .b-q,.b-r,.b-c{position:absolute;padding:2px 6px;border-radius:5px;font-size:10px;font-weight:700}
  .b-q{top:6px;left:6px;background:var(--a);color:#fff}
  .b-r{top:6px;right:6px;background:rgba(0,0,0,.8);color:var(--p)}
  .b-c{bottom:6px;left:6px;background:var(--p);color:#000}
  .cinfo{padding:9px 8px}
  .cinfo h4{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px}
  .cinfo p{font-size:11px;color:var(--mut)}
  .empty{display:none;text-align:center;padding:28px 16px;background:var(--card);border:1px solid var(--bd);border-radius:16px}
  .empty p{color:var(--mut);font-size:13px;margin:8px 0 14px}
  #detView{display:none}
  .dcard{background:var(--card);border:1px solid var(--bd);border-radius:18px;overflow:hidden;margin-top:12px}
  .dtop{display:flex;gap:14px;padding:15px;flex-wrap:wrap}
  .dposter{width:115px;height:170px;border-radius:12px;object-fit:cover;border:2px solid rgba(255,189,0,.35)}
  .dmeta{flex:1;min-width:170px}
  .pills{display:flex;flex-wrap:wrap;gap:5px;margin:7px 0}
  .pills span{background:var(--sf);color:var(--p);font-size:11px;padding:2px 8px;border-radius:5px;font-weight:600}
  .ddesc{font-size:12.5px;color:#cbd5e1;line-height:1.5}
  .player{display:none;margin:0 15px 14px;border-radius:12px;overflow:hidden;background:#000;aspect-ratio:16/9;border:1px solid var(--p)}
  .player video,.player iframe{width:100%;height:100%;border:none}
  .acts{display:flex;gap:8px;padding:0 15px 15px}
  .dlbox{padding:14px 15px;border-top:1px solid var(--bd);background:rgba(0,0,0,.2)}
  .dlbox h4{color:var(--p);font-size:13.5px;margin-bottom:9px}
  .dlgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
  .dlbtn{background:#10b981;color:#fff;border:none;padding:10px;border-radius:9px;font-weight:700;font-size:12px;cursor:pointer}
  .bnav{position:fixed;bottom:0;left:0;right:0;background:rgba(13,16,26,.96);border-top:1px solid var(--bd);display:flex;justify-content:space-around;padding:8px 0;z-index:150}
  .bnav button{background:none;border:none;color:var(--mut);display:flex;flex-direction:column;align-items:center;font-size:11px;cursor:pointer}
  .bnav button.on{color:var(--p);font-weight:700}
  .bnav span{font-size:18px}
  .mbg{position:fixed;inset:0;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;padding:14px;z-index:500}
  .mbg.on{display:flex}
  .modal{background:var(--card);border:1px solid rgba(255,189,0,.3);border-radius:18px;width:100%;max-width:480px;max-height:88vh;overflow-y:auto;padding:16px}
  .mhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid var(--bd)}
  .mhead h3{color:var(--p);font-size:16px}
  .fg{margin-bottom:10px}
  .fg label{display:block;font-size:11.5px;color:var(--mut);margin-bottom:4px}
  .fg input,.fg select,.fg textarea{width:100%;background:var(--bg);border:1px solid var(--bd);color:#fff;padding:9px 10px;border-radius:9px;font-size:13px;outline:none}
  .atabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px}
  .atabs button{background:var(--sf);color:var(--mut);border:none;padding:7px 11px;border-radius:7px;font-size:11.5px;font-weight:600;white-space:nowrap;cursor:pointer}
  .atabs button.on{background:var(--p);color:#000}
  .asec{display:none}.asec.on{display:block}
  .item{display:flex;justify-content:space-between;align-items:center;background:var(--sf);padding:9px 11px;border-radius:9px;margin-bottom:7px;gap:8px}
  .item h5{font-size:13px}.item small{font-size:11px;color:var(--mut)}
  .bdel{background:var(--a);color:#fff;border:none;padding:5px 9px;border-radius:6px;font-size:11px;cursor:pointer}
  .bedt{background:#3b82f6;color:#fff;border:none;padding:5px 9px;border-radius:6px;font-size:11px;cursor:pointer}
  #toast{position:fixed;top:16px;left:50%;transform:translateX(-50%) translateY(-90px);background:var(--p);color:#000;padding:9px 18px;border-radius:99px;font-size:12.5px;font-weight:700;z-index:999;transition:.3s}
  #toast.on{transform:translateX(-50%) translateY(0)}
</style>
</head>
<body>
<div id="toast"></div>

<div class="wrap">
  <nav class="nav">
    <div class="brand" onclick="goHome()">
      <div class="logo">M</div>
      <div><h1>Movie Dhamaka</h1><small>FREE CINEMA BOX</small></div>
    </div>
    <div class="nav-btns">
      <button class="ibtn" onclick="openM('reqM')" title="রিকোয়েস্ট">📩</button>
      <button class="ibtn" onclick="openM('loginM')" title="অ্যাডমিন">🔐</button>
    </div>
  </nav>

  <!-- HOME -->
  <div id="homeView">
    <div id="hero" class="hero" onclick="openFeat()"></div>
    <div id="ad1" class="ad" onclick="adClick()"><p id="adT1"></p><small>Sponsored • বিস্তারিত দেখতে ক্লিক করুন</small></div>

    <div class="search">
      <span>🔍</span>
      <input id="q" type="text" placeholder="মুভির নাম বা ক্যাটাগরি খুঁজুন..." oninput="render()">
    </div>

    <div class="cats" id="cats"></div>
    <div class="head"><h3 id="gTitle">🎬 জনপ্রিয় মুভি</h3><span id="cnt"></span></div>
    <div class="grid" id="grid"></div>

    <div class="empty" id="empty">
      <div style="font-size:36px">🎥</div>
      <h3>দুঃখিত! মুভিটি পাওয়া যায়নি</h3>
      <p>নিচের বাটনে ক্লিক করে রিকোয়েস্ট করুন, আমরা দ্রুত আপলোড করে দেব!</p>
      <button class="btn" onclick="reqMissing()">📩 মুভি রিকোয়েস্ট করুন</button>
    </div>
  </div>

  <!-- DETAILS -->
  <div id="detView">
    <button class="btn2" onclick="goHome()">← হোমে ফিরে যান</button>
    <div class="dcard">
      <div class="dtop">
        <img id="dImg" class="dposter" src="">
        <div class="dmeta">
          <h2 id="dTitle" style="font-size:19px"></h2>
          <div class="pills"><span id="dRat"></span><span id="dYr"></span><span id="dCat"></span><span id="dQual"></span></div>
          <p id="dDesc" class="ddesc"></p>
        </div>
      </div>
      <div id="pBox" class="player"></div>
      <div class="acts">
        <button class="btn" style="flex:1" onclick="playVid()">▶ অনলাইনে দেখুন (ফ্রি)</button>
        <button class="btn2" id="wlBtn" onclick="toggleWL()">🤍 সেভ</button>
      </div>
      <div style="padding:0 15px"><div id="ad2" class="ad" onclick="adClick()"><p id="adT2"></p><small>Sponsored</small></div></div>
      <div class="dlbox">
        <h4>⬇ ফ্রি হাই-স্পিড ডাউনলোড</h4>
        <div id="dlBtns" class="dlgrid"></div>
      </div>
    </div>
  </div>
</div>

<!-- BOTTOM NAV -->
<div class="bnav">
  <button id="nHome" class="on" onclick="setTab('home')"><span>🏠</span>হোম</button>
  <button id="nTrend" onclick="setTab('trend')"><span>🔥</span>ট্রেন্ডিং</button>
  <button id="nSaved" onclick="setTab('saved')"><span>❤️</span>সেভ করা</button>
  <button onclick="openM('reqM')"><span>📩</span>রিকোয়েস্ট</button>
</div>

<!-- REQUEST MODAL -->
<div class="mbg" id="reqM"><div class="modal">
  <div class="mhead"><h3>📩 মুভি রিকোয়েস্ট</h3><button class="ibtn" onclick="closeM('reqM')">✕</button></div>
  <form onsubmit="addReq(event)">
    <div class="fg"><label>মুভির নাম *</label><input id="rName" required placeholder="যেমন: Toofan, Pushpa 2"></div>
    <div class="fg"><label>ক্যাটাগরি</label><select id="rCat"><option>Bangla</option><option>Bollywood</option><option>South</option><option>Hollywood</option><option>Web Series</option></select></div>
    <div class="fg"><label>সাল</label><input id="rYr" placeholder="2026"></div>
    <button class="btn" style="width:100%">রিকোয়েস্ট পাঠান</button>
  </form>
</div></div>

<!-- DOWNLOAD MODAL -->
<div class="mbg" id="dlM"><div class="modal" style="text-align:center">
  <div class="mhead"><h3 id="dlTit">⬇ ডাউনলোড</h3><button class="ibtn" onclick="closeDL()">✕</button></div>
  <p id="dlMsg" style="font-size:13px;color:var(--mut)">অপেক্ষা করুন...</p>
  <div id="dlNum" style="font-size:38px;font-weight:800;color:var(--p);margin:10px 0">0</div>
  <div id="ad3" class="ad" onclick="adClick()"><p id="adT3"></p><small>Sponsored Ad</small></div>
  <a id="dlGo" href="#" target="_blank" class="btn" style="display:none;width:100%;margin-top:10px">✅ এখনই ডাউনলোড করুন</a>
</div></div>

<!-- ADMIN LOGIN -->
<div class="mbg" id="loginM"><div class="modal" style="max-width:350px">
  <div class="mhead"><h3>🔐 অ্যাডমিন লগইন</h3><button class="ibtn" onclick="closeM('loginM')">✕</button></div>
  <form onsubmit="doLogin(event)">
    <div class="fg"><label>পাসওয়ার্ড (ডিফল্ট: admin123)</label><input type="password" id="aPass" required placeholder="পাসওয়ার্ড লিখুন"></div>
    <button class="btn" style="width:100%">লগইন করুন</button>
  </form>
</div></div>

<!-- ADMIN PANEL -->
<div class="mbg" id="admM"><div class="modal">
  <div class="mhead"><h3>👑 অ্যাডমিন প্যানেল</h3><button class="ibtn" onclick="closeM('admM')">✕</button></div>
  <div class="atabs">
    <button class="on" onclick="aTab('tAdd',this)">➕ মুভি যুক্ত</button>
    <button onclick="aTab('tList',this)">🎬 লিস্ট</button>
    <button onclick="aTab('tReq',this)">📩 রিকোয়েস্ট</button>
    <button onclick="aTab('tSet',this)">💰 আয় ও সেটিংস</button>
  </div>

  <div id="tAdd" class="asec on">
    <form onsubmit="saveMov(event)">
      <input type="hidden" id="eId">
      <div class="fg"><label>মুভির নাম *</label><input id="mT" required></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="fg"><label>ক্যাটাগরি</label><select id="mC"><option>Bangla</option><option>Bollywood</option><option>South</option><option>Hollywood</option><option>Action</option><option>Web Series</option></select></div>
        <div class="fg"><label>রেটিং</label><input id="mR" value="8.5"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="fg"><label>সাল</label><input id="mY" value="2026"></div>
        <div class="fg"><label>কোয়ালিটি</label><input id="mQ" value="1080p HD"></div>
      </div>
      <div class="fg"><label>পোস্টার URL *</label><input id="mP" type="url" required placeholder="https://..."></div>
      <div class="fg"><label>ওয়াচ লিংক (MP4 বা YouTube)</label><input id="mW" type="url" placeholder="https://..."></div>
      <div class="fg"><label>ডাউনলোড 480p URL</label><input id="mD1" type="url"></div>
      <div class="fg"><label>ডাউনলোড 720p URL</label><input id="mD2" type="url"></div>
      <div class="fg"><label>ডাউনলোড 1080p URL</label><input id="mD3" type="url"></div>
      <div class="fg"><label>গল্প</label><textarea id="mD" rows="2"></textarea></div>
      <div class="fg" style="display:flex;align-items:center;gap:7px"><input type="checkbox" id="mF" style="width:auto"><label style="margin:0;color:#fff">বড় ব্যানারে (Featured) দেখান</label></div>
      <button class="btn" style="width:100%" id="mBtn">💾 সেভ করুন</button>
    </form>
  </div>

  <div id="tList" class="asec"><div id="aList"></div></div>
  <div id="tReq" class="asec"><div id="aReq"></div></div>

  <div id="tSet" class="asec">
    <form onsubmit="saveSet(event)">
      <div class="fg" style="display:flex;align-items:center;gap:8px;background:var(--sf);padding:10px;border-radius:9px">
        <input type="checkbox" id="sAd" style="width:auto"><label style="margin:0;color:var(--p);font-weight:700">অ্যাড (Ads) চালু করুন (আয়ের জন্য)</label>
      </div>
      <div class="fg"><label>অ্যাড ব্যানার লেখা</label><input id="sTxt"></div>
      <div class="fg"><label>অ্যাড / Direct Link URL</label><input id="sLnk" type="url"></div>
      <div class="fg"><label>ডাউনলোড টাইমার (সেকেন্ড, এখন 0 দিন)</label><input id="sTim" type="number" min="0" max="20"></div>
      <div class="fg"><label>নতুন অ্যাডমিন পাসওয়ার্ড</label><input id="sPas" type="password" placeholder="না বদলালে ফাঁকা রাখুন"></div>
      <button class="btn" style="width:100%">✅ সেটিংস সেভ করুন</button>
    </form>
  </div>
</div></div>

<script>
// Safe Storage (Programiz / Sandbox Error-Free)
const mem={};
const sGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return mem[k]||d}};
const sSet=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

const DEF_MOV=[
  {id:1,t:"Big Buck Bunny (Demo)",c:"Hollywood",r:"8.9",y:"2026",q:"1080p HD",p:"https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",w:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",d1:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",d2:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",d3:"",desc:"ফ্রি ডেমো মুভি। অ্যাডমিন প্যানেল (🔐) থেকে নতুন মুভি যুক্ত করতে পারবেন।",f:true},
  {id:2,t:"অগ্নিপথ এক্সপ্রেস",c:"Bangla",r:"9.1",y:"2026",q:"4K HD",p:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",w:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",d1:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",d2:"",d3:"",desc:"সুপারহিট বাংলা অ্যাকশন ধামাকা সিনেমা। একদম ফ্রিতে দেখুন।",f:false},
  {id:3,t:"Midnight Shadow",c:"Action",r:"8.5",y:"2025",q:"1080p",p:"https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=600&q=80",w:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",d1:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",d2:"",d3:"",desc:"রহস্য ও অ্যাকশনে ভরপুর দারুণ একটি মুভি।",f:false},
  {id:4,t:"Cyber Warriors",c:"South",r:"8.7",y:"2025",q:"WEB-DL",p:"https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80",w:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",d1:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",d2:"",d3:"",desc:"দুর্দান্ত সাউথ ইন্ডিয়ান সাই-ফাই অ্যাকশন মুভি।",f:false}
];
const DEF_SET={pass:"admin123",ads:false,txt:"🔥 আমাদের টেলিগ্রাম চ্যানেলে জয়েন করুন!",lnk:"https://example.com",tim:0};

let movs=sGet("md_m",DEF_MOV), reqs=sGet("md_r",[]), wl=sGet("md_w",[]), cfg=sGet("md_s",DEF_SET);
let cat="All", tab="home", cur=null, tmr=null;
const CATS=["All","Bangla","Bollywood","South","Hollywood","Action","Web Series"];
const esc=s=>String(s||"").replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const toast=m=>{const t=document.getElementById("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2400)};
const persist=()=>{sSet("md_m",movs);sSet("md_r",reqs);sSet("md_w",wl);sSet("md_s",cfg)};

function applyAds(){
  [1,2,3].forEach(i=>{
    const el=document.getElementById("ad"+i);
    el.classList.toggle("on",!!cfg.ads);
    document.getElementById("adT"+i).textContent=cfg.txt||"Sponsored Ad";
  });
}
function adClick(){if(cfg.lnk)window.open(cfg.lnk,"_blank")}

function renderCats(){
  document.getElementById("cats").innerHTML=CATS.map(c=>`<button class="${c===cat?'on':''}" onclick="cat='${c}';renderCats();render()">${c==='All'?'সবগুলো':c}</button>`).join("");
}

function render(){
  const q=document.getElementById("q").value.trim().toLowerCase();
  const h=document.getElementById("hero");
  const feat=movs.find(x=>x.f)||movs[0];
  if(feat && tab==="home" && !q){
    h.style.display="block";
    h.innerHTML=`<img src="${esc(feat.p)}"><div class="hero-in"><span class="tag">🔥 Featured Free</span><h2>${esc(feat.t)}</h2><div class="meta"><span>⭐ ${esc(feat.r)}</span><span>📅 ${esc(feat.y)}</span><span>🎬 ${esc(feat.c)}</span></div><div style="display:flex;gap:8px"><button class="btn">▶ দেখুন</button><button class="btn2">⬇ ডাউনলোড</button></div></div>`;
  } else h.style.display="none";

  let list=[...movs];
  if(tab==="trend"){list.sort((a,b)=>parseFloat(b.r)-parseFloat(a.r));document.getElementById("gTitle").textContent="🔥 ট্রেন্ডিং মুভি"}
  else if(tab==="saved"){list=list.filter(x=>wl.includes(x.id));document.getElementById("gTitle").textContent="❤️ সেভ করা মুভি"}
  else document.getElementById("gTitle").textContent=cat==="All"?"🎬 সকল মুভি (ফ্রি)":`🎬 ${cat} মুভি`;

  if(cat!=="All" && tab!=="saved") list=list.filter(x=>x.c===cat);
  if(q) list=list.filter(x=>x.t.toLowerCase().includes(q)||x.c.toLowerCase().includes(q)||String(x.y).includes(q));

  document.getElementById("cnt").textContent=list.length+" টি";
  const g=document.getElementById("grid"), em=document.getElementById("empty");
  if(!list.length){g.innerHTML="";em.style.display="block";return}
  em.style.display="none";
  g.innerHTML=list.map(m=>`<div class="card" onclick="openDet(${m.id})"><div class="pwrap"><img src="${esc(m.p)}" loading="lazy"><span class="b-q">${esc(m.q)}</span><span class="b-r">⭐ ${esc(m.r)}</span><span class="b-c">${esc(m.c)}</span></div><div class="cinfo"><h4>${esc(m.t)}</h4><p>${esc(m.y)} • ফ্রি ওয়াচ</p></div></div>`).join("");
}

function openFeat(){const f=movs.find(x=>x.f)||movs[0];if(f)openDet(f.id)}
function openDet(id){
  cur=movs.find(x=>x.id===id);if(!cur)return;
  document.getElementById("homeView").style.display="none";
  document.getElementById("detView").style.display="block";
  document.getElementById("pBox").style.display="none";
  document.getElementById("pBox").innerHTML="";
  document.getElementById("dImg").src=cur.p;
  document.getElementById("dTitle").textContent=cur.t;
  document.getElementById("dRat").textContent="⭐ "+cur.r;
  document.getElementById("dYr").textContent=cur.y;
  document.getElementById("dCat").textContent=cur.c;
  document.getElementById("dQual").textContent=cur.q;
  document.getElementById("dDesc").textContent=cur.desc||"";
  document.getElementById("wlBtn").textContent=wl.includes(cur.id)?"❤️ সেভড":"🤍 সেভ";
  let b="";
  if(cur.d1)b+=`<button class="dlbtn" onclick="goDL('${esc(cur.d1)}','480p')">⬇ 480p</button>`;
  if(cur.d2)b+=`<button class="dlbtn" onclick="goDL('${esc(cur.d2)}','720p HD')">⬇ 720p HD</button>`;
  if(cur.d3)b+=`<button class="dlbtn" onclick="goDL('${esc(cur.d3)}','1080p')">⬇ 1080p</button>`;
  document.getElementById("dlBtns").innerHTML=b||"<small style='color:var(--mut)'>লিংক শীঘ্রই আসছে</small>";
  window.scrollTo(0,0);
}

function playVid(){
  if(!cur||!cur.w)return toast("প্লেয়ার লিংক যুক্ত করা হয়নি!");
  const box=document.getElementById("pBox");box.style.display="block";
  if(/\.(mp4|webm|ogg)(\?.*)?$/i.test(cur.w)) box.innerHTML=`<video controls autoplay playsinline src="${esc(cur.w)}"></video>`;
  else{
    let u=cur.w, m=u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    if(m)u=`https://www.youtube.com/embed/${m[1]}?autoplay=1`;
    box.innerHTML=`<iframe src="${esc(u)}" allowfullscreen allow="autoplay"></iframe>`;
  }
}

function toggleWL(){
  if(!cur)return;
  wl=wl.includes(cur.id)?wl.filter(x=>x!==cur.id):[...wl,cur.id];
  persist();
  document.getElementById("wlBtn").textContent=wl.includes(cur.id)?"❤️ সেভড":"🤍 সেভ";
  toast(wl.includes(cur.id)?"সেভ করা হয়েছে ❤️":"সরানো হয়েছে");
}

function goHome(){
  document.getElementById("detView").style.display="none";
  document.getElementById("pBox").innerHTML="";
  document.getElementById("homeView").style.display="block";
  render();
}
function setTab(t){
  tab=t;goHome();
  ["nHome","nTrend","nSaved"].forEach(id=>document.getElementById(id).classList.remove("on"));
  document.getElementById(t==="home"?"nHome":t==="trend"?"nTrend":"nSaved").classList.add("on");
  render();
}

function goDL(u,q){
  const s=parseInt(cfg.tim)||0;
  document.getElementById("dlTit").textContent="⬇ ডাউনলোড ("+q+")";
  const go=document.getElementById("dlGo"), num=document.getElementById("dlNum"), msg=document.getElementById("dlMsg");
  go.href=u;openM("dlM");
  if(tmr)clearInterval(tmr);
  if(s<=0){num.style.display="none";msg.textContent="আপনার ফ্রি ডাউনলোড প্রস্তুত!";go.style.display="inline-flex";return}
  let left=s;num.style.display="block";num.textContent=left;go.style.display="none";msg.textContent="লিংক তৈরি হচ্ছে...";
  tmr=setInterval(()=>{left--;num.textContent=left;if(left<=0){clearInterval(tmr);num.style.display="none";msg.textContent="✅ প্রস্তুত!";go.style.display="inline-flex"}},1000);
}
function closeDL(){if(tmr)clearInterval(tmr);closeM("dlM")}

function reqMissing(){document.getElementById("rName").value=document.getElementById("q").value.trim();openM("reqM")}
function addReq(e){
  e.preventDefault();
  reqs.unshift({id:Date.now(),n:document.getElementById("rName").value.trim(),c:document.getElementById("rCat").value,y:document.getElementById("rYr").value||"N/A"});
  persist();e.target.reset();closeM("reqM");toast("✅ রিকোয়েস্ট পাঠানো হয়েছে!");
}

function doLogin(e){
  e.preventDefault();
  if(document.getElementById("aPass").value===cfg.pass){
    closeM("loginM");document.getElementById("aPass").value="";openM("admM");refAdm();toast("👑 স্বাগতম অ্যাডমিন!");
  } else toast("❌ ভুল পাসওয়ার্ড!");
}
function aTab(id,btn){
  document.querySelectorAll(".asec").forEach(x=>x.classList.remove("on"));
  document.querySelectorAll(".atabs button").forEach(x=>x.classList.remove("on"));
  document.getElementById(id).classList.add("on");btn.classList.add("on");
}
function refAdm(){
  document.getElementById("sAd").checked=!!cfg.ads;
  document.getElementById("sTxt").value=cfg.txt||"";
  document.getElementById("sLnk").value=cfg.lnk||"";
  document.getElementById("sTim").value=cfg.tim||0;
  document.getElementById("aList").innerHTML=movs.map(m=>`<div class="item"><div><h5>${esc(m.t)}</h5><small>${esc(m.c)} • ${esc(m.y)}</small></div><div style="display:flex;gap:5px"><button class="bedt" onclick="edtMov(${m.id})">এডিট</button><button class="bdel" onclick="delMov(${m.id})">ডিলিট</button></div></div>`).join("");
  document.getElementById("aReq").innerHTML=reqs.map(r=>`<div class="item"><div><h5>${esc(r.n)}</h5><small>${esc(r.c)} • ${esc(r.y)}</small></div><button class="bdel" onclick="delReq(${r.id})">মুছুন</button></div>`).join("")||"<small style='color:var(--mut)'>কোনো রিকোয়েস্ট নেই</small>";
}
function saveMov(e){
  e.preventDefault();
  const id=document.getElementById("eId").value, f=document.getElementById("mF").checked;
  if(f)movs.forEach(x=>x.f=false);
  const o={id:id?Number(id):Date.now(),t:document.getElementById("mT").value.trim(),c:document.getElementById("mC").value,r:document.getElementById("mR").value,y:document.getElementById("mY").value,q:document.getElementById("mQ").value,p:document.getElementById("mP").value.trim(),w:document.getElementById("mW").value.trim(),d1:document.getElementById("mD1").value.trim(),d2:document.getElementById("mD2").value.trim(),d3:document.getElementById("mD3").value.trim(),desc:document.getElementById("mD").value.trim(),f};
  movs=id?movs.map(x=>x.id===Number(id)?o:x):[o,...movs];
  e.target.reset();document.getElementById("eId").value="";document.getElementById("mBtn").textContent="💾 সেভ করুন";
  persist();refAdm();render();toast("✅ মুভি সেভ হয়েছে!");
}
function edtMov(id){
  const m=movs.find(x=>x.id===id);if(!m)return;
  document.getElementById("eId").value=m.id;document.getElementById("mT").value=m.t;document.getElementById("mC").value=m.c;document.getElementById("mR").value=m.r;document.getElementById("mY").value=m.y;document.getElementById("mQ").value=m.q;document.getElementById("mP").value=m.p;document.getElementById("mW").value=m.w||"";document.getElementById("mD1").value=m.d1||"";document.getElementById("mD2").value=m.d2||"";document.getElementById("mD3").value=m.d3||"";document.getElementById("mD").value=m.desc||"";document.getElementById("mF").checked=!!m.f;
  document.getElementById("mBtn").textContent="✏ আপডেট করুন";
  aTab("tAdd",document.querySelector(".atabs button"));
}
function delMov(id){movs=movs.filter(x=>x.id!==id);persist();refAdm();render();toast("🗑 ডিলিট হয়েছে")}
function delReq(id){reqs=reqs.filter(x=>x.id!==id);persist();refAdm()}
function saveSet(e){
  e.preventDefault();
  cfg.ads=document.getElementById("sAd").checked;
  cfg.txt=document.getElementById("sTxt").value.trim();
  cfg.lnk=document.getElementById("sLnk").value.trim();
  cfg.tim=parseInt(document.getElementById("sTim").value)||0;
  const np=document.getElementById("sPas").value.trim();
  if(np.length>=4){cfg.pass=np;document.getElementById("sPas").value=""}
  persist();applyAds();toast("✅ সেটিংস সেভ হয়েছে!");
}
const openM=id=>document.getElementById(id).classList.add("on");
const closeM=id=>document.getElementById(id).classList.remove("on");

renderCats();applyAds();render();
</script>
</body>
</html>
