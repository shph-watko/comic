const DEFAULT_SETTINGS = {
  authorName: "คิมมี่ซมโตย",
  penName: "คิมมี่กินแกลบ/zxch",
  teacherName: "ชื่ออาจารย์",
  comicTitle: "ล่าแม่มด: เงาแห่งความกลัว",
  comicTag: "คอมมิคประวัติศาสตร์ · 5 ตอนจบ",
  comicTimeline: "ค.ศ. 1484 – ปัจจุบัน · ยุโรปกลาง",
  comicDescription: "เรื่องราวในยุคที่ความเชื่อและความหวาดกลัวกลายเป็นอาวุธ และผู้บริสุทธิ์อาจถูกตราหน้าเพียงเพราะแตกต่าง",
  heroEyebrow: "A STORY BEYOND THE SHADOW",
  homeIntro: "ผลงานคอมมิคสำหรับการนำเสนอ",
  teaserTitle: "ตัวอย่างเรื่องราว",
  teaserDescription: "รับชมตัวอย่างก่อนเข้าสู่เรื่องราว"
};
const enc = new TextEncoder();

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }, headers || {}) });
}
function icon(name, size) {
  const s = size || 18;
  const common = 'width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v4m5-4v4m5-4v4M7 16v4m5-4v4m5-4v4"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2z"/>',
    trash: '<path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    external: '<path d="M14 3h7v7m-1-6-9 9"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',\n    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',\n    close: '<path d="m6 6 12 12M18 6 6 18"/>',\n    warning: '<path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>'
  };
  return '<svg ' + common + '>' + (paths[name] || paths.arrow) + '</svg>';
}

function cssResponse() {
  const css = "\n:root{color-scheme:light;--bg:#f4f5f3;--surface:#fff;--surface-2:#eaeeeb;--ink:#242a29;--muted:#737c79;--line:#dce2de;--accent:#42665e;--accent-strong:#294c45;--accent-soft:#dce8e2;--warm:#c47d63;--danger:#b64f49;--max:1280px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--bg)}body{margin:0;background:var(--bg);color:var(--ink);font-family:\"Noto Sans Thai\",\"Manrope\",sans-serif;font-size:15px;line-height:1.75;overflow-x:hidden;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#cbdcd3;color:#1c302a}.wrap{width:min(calc(100% - 56px),var(--max));margin-inline:auto}\n.topbar{height:78px;width:100%;padding:0 max(28px,calc((100vw - var(--max))/2));display:flex;align-items:center;justify-content:space-between;gap:25px;background:rgba(250,251,249,.94);border-bottom:1px solid var(--line);position:relative;z-index:20;backdrop-filter:blur(16px)}.brand{display:flex;align-items:center;gap:11px;width:max-content;font-size:12px;font-weight:800;letter-spacing:.19em;color:var(--ink)}.brand-mark{width:36px;height:36px;display:grid;place-items:center;background:var(--accent-strong);color:#fff;font-family:\"Manrope\",sans-serif;font-size:18px;font-weight:600;border-radius:10px}.brand span:last-child{line-height:1.2}.brand span:last-child span{display:block;font-family:\"Manrope\",sans-serif;font-size:8px;color:#8b9490;font-weight:600;letter-spacing:.15em;margin-top:5px}.navlinks{display:flex;align-items:center;gap:31px;color:#66716d;font-size:10px;font-weight:700;letter-spacing:.1em}.navlinks a{position:relative;padding:10px 0;transition:color .2s}.navlinks a:after{content:\"\";position:absolute;left:0;right:100%;bottom:3px;height:2px;background:var(--accent);transition:right .2s}.navlinks a:hover,.navlinks a.active{color:var(--ink)}.navlinks a:hover:after,.navlinks a.active:after{right:0}.nav-cta{display:inline-flex;align-items:center;gap:11px;color:var(--accent-strong);font-size:11px;font-weight:700}.nav-cta .nav-index{width:36px;height:36px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-strong);border-radius:10px;transition:background .2s,color .2s,transform .2s}.nav-cta:hover .nav-index{background:var(--accent-strong);color:#fff;transform:translateX(2px)}\n.home-hero{padding:61px 0 58px}.home-topline{display:flex;align-items:center;justify-content:space-between;gap:15px;color:#7c8580;font:600 9px \"Manrope\",sans-serif;letter-spacing:.15em;text-transform:uppercase}.home-topline span:first-child{display:flex;align-items:center;gap:9px}.home-topline span:first-child:before{content:\"\";width:22px;height:2px;background:var(--warm)}.home-heading{display:grid;grid-template-columns:1.15fr .85fr;align-items:end;gap:40px;margin:24px 0 34px}.home-title{font-size:clamp(65px,9vw,118px);line-height:.98;letter-spacing:-.085em;font-weight:700;margin:0;color:#242c29}.home-title span{color:var(--accent);font-weight:500}.home-deck{max-width:410px;margin:0 0 8px;color:#717a75;font-size:14px;line-height:2}.home-art{height:440px;position:relative;overflow:hidden;background:#d7dfd7;border-radius:8px;isolation:isolate}.home-art:after{content:\"\";position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,rgba(21,37,31,.02),transparent 45%),linear-gradient(0deg,rgba(22,39,31,.55),transparent 47%);pointer-events:none}.landscape-art{width:100%;height:100%;display:block}.art-note{position:absolute;z-index:4;top:20px;left:22px;background:rgba(250,251,247,.86);color:#40574a;padding:7px 10px;border-radius:4px;font:700 8px \"Manrope\",sans-serif;letter-spacing:.14em}.art-index{position:absolute;z-index:4;right:22px;top:20px;color:#40574a;font:700 9px \"Manrope\",sans-serif;letter-spacing:.13em}.art-title{position:absolute;z-index:4;left:27px;right:27px;bottom:24px;color:#fff;display:flex;align-items:end;justify-content:space-between;gap:20px}.art-title small{display:block;font:600 9px \"Manrope\",sans-serif;letter-spacing:.14em;color:#e3e9df;margin-bottom:8px}.art-title strong{display:block;font-size:clamp(21px,3vw,34px);font-weight:600;line-height:1.2;letter-spacing:-.035em}.art-title span{font-size:10px;color:#e0e7df;text-align:right}.home-actions{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin-top:28px}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:13px 18px;background:var(--accent-strong);color:#fff;border:1px solid var(--accent-strong);border-radius:7px;font-size:12px;font-weight:600;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s}.btn-primary:hover{background:#203f39;transform:translateY(-2px);box-shadow:0 7px 18px rgba(41,76,69,.14)}.text-link{display:inline-flex;align-items:center;gap:9px;color:#566a60;font-size:12px;font-weight:600;transition:color .2s}.text-link:hover{color:var(--warm)}\n.credit-strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#eaeeeb;padding:21px 0}.credit-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.credit-cell{padding-left:15px;border-left:2px solid #a9bbb0}.credit-cell small{display:block;color:#85918a;font-size:9px;margin-bottom:5px}.credit-cell strong{display:block;color:#303a35;font-size:12px;font-weight:600}\n.intro-section{padding:88px 0;display:grid;grid-template-columns:.9fr 1.1fr;gap:9%;align-items:start}.section-kicker{font:700 9px \"Manrope\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--warm)}.intro-title{font-size:clamp(36px,4.6vw,60px);font-weight:600;line-height:1.14;letter-spacing:-.06em;margin:13px 0}.intro-copy{color:#68736d;font-size:14px;line-height:2;max-width:650px;margin-top:20px}.intro-copy p{margin:0 0 23px}.intro-link{display:inline-flex;align-items:center;gap:10px;color:var(--accent-strong);font-size:12px;font-weight:700;border-bottom:1px solid #9eafa5;padding-bottom:8px}\n.feature-links{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:0 0 74px}.feature-link{min-height:120px;padding:23px 24px;background:var(--surface);border:1px solid var(--line);border-radius:8px;display:flex;align-items:center;justify-content:space-between;gap:18px;transition:transform .2s,border-color .2s,box-shadow .2s}.feature-link:hover{transform:translateY(-3px);border-color:#a8b9af;box-shadow:0 10px 24px rgba(42,61,50,.06)}.feature-link small{display:block;font:700 9px \"Manrope\",sans-serif;color:var(--warm);letter-spacing:.13em}.feature-link strong{display:block;font-size:18px;font-weight:600;margin-top:7px}.feature-arrow{width:39px;height:39px;display:grid;place-items:center;background:#edf2ed;color:var(--accent-strong);border-radius:11px;flex:none}\n.page-hero{padding:73px 0 54px;background:#e9eeea;position:relative;overflow:hidden;border-bottom:1px solid #dce3de}.page-hero:after{content:\"\";position:absolute;right:7%;top:-100%;height:280%;width:37vw;border:1px solid rgba(66,102,94,.14);border-radius:50%;box-shadow:0 0 0 30px rgba(66,102,94,.025),0 0 0 66px rgba(66,102,94,.02)}.page-hero h1{font-size:clamp(41px,6.5vw,78px);font-weight:700;letter-spacing:-.07em;line-height:1.1;margin:14px 0}.page-hero .lead{max-width:730px;color:#68756e;font-size:14px;line-height:1.95}.eyebrow{font:700 9px \"Manrope\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}\n.section{padding:70px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:28px}.section-title{font-size:clamp(30px,4.2vw,49px);font-weight:700;letter-spacing:-.06em;line-height:1.14;margin:8px 0 0}.muted{color:var(--muted)}\n.comic-grid{display:grid;grid-template-columns:.86fr 1.14fr;gap:7%;align-items:center;padding:66px 0 76px}.comic-art{height:460px;position:relative;overflow:hidden;background:#d7dfd7;border-radius:8px;box-shadow:12px 12px 0 #dfe6df}.comic-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,38,29,.58),transparent 53%)}.comic-art .landscape-art{width:100%;height:100%}.comic-art .cover-top{position:absolute;z-index:3;top:22px;left:22px;background:rgba(250,251,247,.85);color:#40574a;padding:7px 9px;font:700 8px \"Manrope\",sans-serif;letter-spacing:.13em;border-radius:3px}.comic-art .cover-word{position:absolute;z-index:3;bottom:23px;left:24px;right:20px;color:white;font-size:clamp(29px,4vw,47px);font-weight:700;letter-spacing:-.06em;line-height:1.08}.comic-info h2{font-size:clamp(31px,4vw,52px);font-weight:700;letter-spacing:-.06em;line-height:1.14;margin:12px 0 18px}.comic-info .desc{color:#68736d;font-size:14px;line-height:2;max-width:650px}.comic-facts{display:flex;gap:24px;flex-wrap:wrap;margin:24px 0 29px;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.meta-label{display:block;font-size:9px;color:#859089;margin-bottom:5px}.meta-value{display:block;color:#344039;font-size:12px;font-weight:600}\n.episode-list{border-top:1px solid #cfd8d1}.episode-row{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:17px;padding:20px 13px;border-bottom:1px solid #dce3de;transition:background .2s,padding .2s}.episode-row:hover{background:#ebf0eb;padding-left:19px}.episode-no{font:600 25px \"Manrope\",sans-serif;color:#799084}.episode-title{font-size:15px;font-weight:600}.episode-description{color:#7d8780;font-size:11px;margin-top:4px}.episode-open{display:flex;align-items:center;gap:9px;color:var(--accent-strong);font-size:10px;font-weight:700}.empty-state{border:1px dashed #c5d0c7;padding:48px 22px;text-align:center;color:#78847a;background:rgba(255,255,255,.4);border-radius:8px}.empty-state strong{display:block;color:#303c34;font-size:17px;font-weight:600;margin:10px 0 5px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding:55px 0}.teaser-card{background:var(--surface);border:1px solid var(--line);border-radius:8px;overflow:hidden;transition:transform .2s,box-shadow .2s}.teaser-card:hover{transform:translateY(-3px);box-shadow:0 12px 25px rgba(45,59,50,.07)}.video-wrap{aspect-ratio:16/9;background:#1c2a25;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#d1ded5;font:600 9px \"Manrope\",sans-serif;letter-spacing:.16em}.teaser-content{padding:19px 21px}.teaser-content h3{font-size:18px;font-weight:600;margin-bottom:6px}.teaser-content p{font-size:12px;color:#778079;margin:0;line-height:1.85}\n.reader-page{background:#f1f3f0;min-height:100vh;padding-bottom:45px}.reader-head{padding:24px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}.reader-head h1{font-size:24px;font-weight:700;margin:4px 0}.reader-head .section-kicker{color:var(--accent)}.reader-head .muted{color:#7d8780}.reader-images{max-width:920px;margin:38px auto 65px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#fff;box-shadow:0 8px 22px rgba(33,42,37,.06)}.reader-empty{max-width:680px;margin:55px auto;text-align:center;padding:49px 24px;border:1px dashed #c5d0c7;color:#7d877c;border-radius:8px}\n.footer{border-top:1px solid var(--line);padding:26px 0;color:#7d8780;font-size:10px;letter-spacing:.04em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;grid-template-columns:.92fr 1.08fr;background:#f4f5f3;color:var(--ink)}.login-aside{background:#304c44;color:#f4f6f1;padding:52px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}.login-aside:before{content:\"\";position:absolute;width:630px;height:630px;border:1px solid rgba(240,245,238,.18);border-radius:50%;right:-43%;top:8%;box-shadow:0 0 0 35px rgba(240,245,238,.035),0 0 0 75px rgba(240,245,238,.025)}.login-aside h2{position:relative;z-index:1;font-size:clamp(45px,6vw,78px);line-height:1.02;letter-spacing:-.075em;margin:82px 0 18px}.login-aside h2 span{color:#d9ad94}.login-aside p{position:relative;z-index:1;color:#d1ded5;font-size:13px}.login-aside .brand-mark{background:#edf1ea;color:#304c44;box-shadow:none}.login-aside .brand span:last-child span{color:#c2d1c4}.login-aside small{position:relative;z-index:1;color:#b9c9bd}.login-card{width:min(100%,440px);margin:auto;padding:48px 42px}.login-card .brand{margin-bottom:52px}.login-card h1{font-size:32px;font-weight:700;letter-spacing:-.05em;margin:0 0 6px}.login-card p{color:#78817a;font-size:13px;margin-bottom:27px}.login-card .home-label{color:var(--accent);font:700 9px \"Manrope\",sans-serif;letter-spacing:.15em;margin-bottom:10px}\n.field{display:flex;flex-direction:column;gap:7px;margin:0 0 17px}.field label{font-size:12px;color:#424b45;font-weight:600}.field input,.field textarea,.field select{width:100%;background:#fff;color:#252a29;border:1px solid #d6ded8;padding:12px 13px;outline:none;border-radius:7px;transition:border-color .2s,box-shadow .2s}.field input:focus,.field textarea:focus,.field select:focus{border-color:#78968a;box-shadow:0 0 0 3px rgba(66,102,94,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:10px;color:#818b83}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 17px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:19px}.alert{padding:11px 13px;border:1px solid rgba(187,114,88,.32);background:rgba(187,114,88,.08);color:#8f563f;font-size:12px;margin:0 0 18px;border-radius:7px}.alert.success{border-color:rgba(81,130,93,.32);background:rgba(81,130,93,.08);color:#3f704b}\n.dash-shell{min-height:100vh;background:#f4f5f3;color:var(--ink)}.dash-top{height:70px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 30px;position:sticky;top:0;background:rgba(250,251,249,.96);backdrop-filter:blur(13px);z-index:4}.dash-body{display:grid;grid-template-columns:230px minmax(0,1fr);max-width:1500px;margin:auto;min-height:calc(100vh - 70px)}.dash-side{border-right:1px solid var(--line);padding:30px 17px;background:#e9eeea}.dash-side .side-title{font:700 9px \"Manrope\",sans-serif;color:#87928a;letter-spacing:.16em;margin:0 12px 17px}.dash-side a{display:flex;align-items:center;gap:12px;padding:11px 12px;color:#65716a;font-size:12px;font-weight:600;margin:4px 0;border:1px solid transparent;border-radius:7px;transition:background .18s,color .18s}.dash-side a:hover,.dash-side a.active{color:#fff;background:var(--accent-strong);border-color:var(--accent-strong)}.dash-side a.active svg{color:#d7b19a}.dash-main{padding:39px clamp(22px,4.5vw,64px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:27px}.dash-title h1{font-size:30px;font-weight:700;letter-spacing:-.05em;margin:0}.dash-title p{font-size:12px;color:#7a847d;margin:5px 0 0}.dash-title .section-kicker{color:var(--accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:27px}.stat{padding:19px;border:1px solid #dce3dd;background:#edf1ed;border-radius:8px}.stat span{display:block;color:#7a857d;font-size:10px}.stat strong{display:block;font-size:30px;font-weight:700;margin-top:6px;color:#2e4037}.panel{border:1px solid #dce3dd;background:#fff;padding:23px;margin-bottom:19px;border-radius:9px;box-shadow:0 4px 16px rgba(46,63,53,.035)}.panel h2{font-size:17px;font-weight:700;margin:0 0 5px}.panel .panel-sub{color:#818b83;font-size:11px;margin:0 0 18px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:16px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:600}.content-row small{display:block;color:#808a82;margin-top:4px;font-size:10px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#506057;border:1px solid #cbd6ce;padding:8px 12px;font-size:10px;font-weight:600;cursor:pointer;border-radius:7px;transition:background .18s,color .18s,border-color .18s}.btn-secondary:hover{background:var(--accent-strong);color:#fff;border-color:var(--accent-strong)}.btn-danger{color:#a34e48;border-color:#e3c5bf}.btn-danger:hover{background:#a34e48;color:#fff;border-color:#a34e48}.status-pill{font-size:9px;letter-spacing:.02em;padding:4px 8px;border:1px solid #d2ddd4;color:#67756b;border-radius:20px}.status-pill.live{border-color:#b3d2bc;color:#4c7c57}.item-form{border-top:1px solid var(--line);padding:20px 0}.item-form h3{font-size:14px;font-weight:600;margin:0 0 15px}.checkline{display:flex;align-items:center;gap:8px;color:#657168;font-size:11px;font-weight:500}.checkline input{accent-color:var(--accent)}.dash-footnote{color:#89928b;font-size:10px;margin-top:25px}\n.ui-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(20,27,24,.54);backdrop-filter:blur(7px);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}.ui-modal.is-open{opacity:1;visibility:visible}.ui-modal-card{width:min(100%,520px);min-height:290px;background:#fbfcfa;border:1px solid rgba(255,255,255,.72);border-radius:14px;box-shadow:0 28px 90px rgba(12,22,17,.24);padding:30px 32px 26px;transform:translateY(12px) scale(.985);transition:transform .22s;display:flex;flex-direction:column}.ui-modal.is-open .ui-modal-card{transform:translateY(0) scale(1)}.ui-modal-head{display:flex;align-items:center;justify-content:space-between;gap:15px}.ui-modal-mark{width:46px;height:46px;border-radius:12px;background:#e7eee8;color:#42665e;display:grid;place-items:center}.ui-modal-mark.is-danger{background:#f6e9e5;color:#a34e48}.ui-modal-close{width:34px;height:34px;border:0;border-radius:8px;background:transparent;color:#7a847d;display:grid;place-items:center;cursor:pointer}.ui-modal-close:hover{background:#eef1ed;color:#26332b}.ui-modal-label{font:700 9px \"Manrope\",sans-serif;letter-spacing:.15em;color:#8b958d;margin-top:21px}.ui-modal-title{font-size:24px;line-height:1.35;font-weight:700;letter-spacing:-.035em;margin:8px 0 8px;color:#28312b}.ui-modal-message{font-size:13px;line-height:1.9;color:#748078;margin:0;max-width:430px}.ui-modal-actions{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:28px}.ui-modal-cancel,.ui-modal-confirm{min-width:106px;padding:10px 16px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}.ui-modal-cancel{background:#f2f4f1;border:1px solid #e0e5df;color:#657168}.ui-modal-cancel:hover{background:#e6ebe6}.ui-modal-confirm{background:var(--accent-strong);border:1px solid var(--accent-strong);color:#fff}.ui-modal-confirm:hover{background:#203e37;transform:translateY(-1px)}.ui-modal-confirm.is-danger{background:#a84d46;border-color:#a84d46}.ui-modal-confirm.is-danger:hover{background:#913f39}\n@media(max-width:950px){.calm-hero{padding-top:47px}.home-heading{grid-template-columns:1fr .75fr;gap:25px}.home-title{font-size:clamp(58px,8vw,83px)}.hero-art{height:420px}.comic-grid{gap:4%}.dash-body{grid-template-columns:200px minmax(0,1fr)}}\n@media(max-width:700px){.wrap{width:min(calc(100% - 34px),var(--max))}.topbar{height:64px;padding:0 15px}.brand{font-size:10px;gap:9px}.brand-mark{width:31px;height:31px;font-size:16px;border-radius:8px}.navlinks{display:none}.nav-cta{font-size:10px;gap:8px}.nav-cta .nav-index{width:31px;height:31px;border-radius:8px}.calm-hero{padding:30px 0 36px;display:flex;flex-direction:column;gap:0;min-height:0}.home-topline{font-size:7px;letter-spacing:.1em}.home-heading{display:block;margin:22px 0 20px}.home-title{font-size:clamp(57px,15vw,78px);line-height:1.02}.home-deck{font-size:12px;line-height:1.85;margin-top:13px;max-width:340px}.home-art{order:0;height:290px;width:100%;border-radius:6px 42px 6px 6px}.art-note{top:13px;left:13px;padding:6px 8px;font-size:7px}.art-index{top:13px;right:13px;font-size:7px}.art-title{left:16px;right:15px;bottom:15px;display:block}.art-title small{font-size:7px;margin-bottom:5px}.art-title strong{font-size:19px}.art-title span{display:block;text-align:left;font-size:9px;margin-top:5px}.home-actions{margin-top:21px;gap:13px}.btn-primary{font-size:10px;padding:11px 12px;gap:8px}.text-link{font-size:10px}.hero-meta{margin-top:25px;padding-top:13px;gap:10px}.meta-label{font-size:7px}.meta-value{font-size:10px}.credit-strip{padding:14px 0}.credit-grid{gap:8px}.credit-cell{padding-left:8px}.credit-cell small{font-size:7px}.credit-cell strong{font-size:10px}.intro-section{padding:48px 0}.intro-grid{grid-template-columns:1fr;gap:11px}.intro-title{font-size:38px}.intro-copy{font-size:12px;line-height:1.9}.feature-links{grid-template-columns:1fr;padding:30px 0 43px;gap:10px}.feature-link{min-height:94px;padding:17px 16px}.feature-link strong{font-size:16px}.feature-arrow{width:34px;height:34px;border-radius:9px}.page-hero{padding:46px 0 35px}.page-hero h1{font-size:41px}.page-hero .lead{font-size:12px}.page-hero:after{width:75vw;right:-28%;top:-45%}.section{padding:48px 0}.section-title{font-size:34px}.comic-grid{grid-template-columns:1fr;gap:25px;padding:33px 0 47px}.comic-art{height:290px;border-radius:6px 38px 6px 6px;box-shadow:7px 7px 0 #dfe6df}.comic-art .cover-word{font-size:30px;left:17px;bottom:19px}.comic-art .cover-top{top:14px;left:14px;font-size:7px}.comic-info h2{font-size:34px}.comic-info .desc{font-size:12px}.comic-facts{gap:13px;margin:18px 0 22px;padding:14px 0}.comic-facts .meta-value{font-size:10px}.episode-row{grid-template-columns:33px 1fr auto;gap:9px;padding:14px 2px}.episode-no{font-size:18px}.episode-title{font-size:12px}.episode-description{font-size:9px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:28px 0}.teaser-content{padding:15px}.teaser-content h3{font-size:16px}.reader-head{align-items:flex-start;flex-direction:column;padding:20px 0}.reader-head h1{font-size:21px}.reader-images{margin:19px auto 38px;padding:0}.footer-inner{flex-direction:column;gap:6px}.login-screen{grid-template-columns:1fr}.login-aside{display:none}.login-card{width:100%;padding:33px 21px}.login-card .brand{margin-bottom:42px}.dash-top{padding:0 12px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:3px;border-right:0;border-bottom:1px solid var(--line);padding:7px 8px;position:sticky;top:64px;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:8px 9px;margin:0;font-size:9px}.dash-main{padding:22px 12px}.dash-title h1{font-size:24px}.stats{gap:7px}.stat{padding:10px}.stat strong{font-size:21px}.stat span{font-size:8px}.panel{padding:14px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}.ui-modal{padding:14px}.ui-modal-card{width:100%;min-height:270px;padding:22px 20px 18px;border-radius:12px}.ui-modal-title{font-size:21px}.ui-modal-message{font-size:12px}.ui-modal-actions{padding-top:23px}.ui-modal-cancel,.ui-modal-confirm{min-width:0;flex:1;padding:11px 12px}.ui-modal-mark{width:42px;height:42px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function landscapeArtwork() { return "<svg class=\"landscape-art\" viewBox=\"0 0 900 680\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<defs><linearGradient id=\"sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#c8d2c8\"/><stop offset=\".62\" stop-color=\"#e0dfd1\"/><stop offset=\"1\" stop-color=\"#e8ddca\"/></linearGradient><linearGradient id=\"ridge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#8a9c89\"/><stop offset=\"1\" stop-color=\"#536c5c\"/></linearGradient><linearGradient id=\"ridge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#657e6d\"/><stop offset=\"1\" stop-color=\"#354f43\"/></linearGradient><filter id=\"haze\"><feGaussianBlur stdDeviation=\"16\"/></filter></defs>\n<rect width=\"900\" height=\"680\" fill=\"url(#sky)\"/><circle cx=\"690\" cy=\"168\" r=\"112\" fill=\"#c98468\" opacity=\".78\"/><circle cx=\"690\" cy=\"168\" r=\"148\" fill=\"#c98468\" opacity=\".13\"/><path d=\"M0 298C140 218 231 248 355 295s229 57 332-6 144-64 213-36v427H0Z\" fill=\"#b7c3b4\"/><path d=\"M0 385c135-85 238-64 348-11s228 55 333-7 147-59 219-33v346H0Z\" fill=\"url(#ridge1)\"/><path d=\"M0 471c114-73 230-61 345-3s228 55 331-4 149-47 224-17v233H0Z\" fill=\"url(#ridge2)\"/><path d=\"M0 548c126-55 234-43 347 7s221 43 323-5 155-27 230-3v133H0Z\" fill=\"#304b3e\"/><path d=\"M0 616c146-45 244-24 365 9s211 24 305-9 155-18 230 1v63H0Z\" fill=\"#253e34\"/>\n<g fill=\"#344c40\"><path d=\"M80 500V350h33v150zM71 353l26-63 26 63zM165 506V401h28v105zM157 402l22-52 22 52zM750 498V335h35v163zM742 339l26-67 26 67zM827 504V394h28v110zM820 395l21-56 22 56z\"/></g>\n<g fill=\"#e7e5d8\"><path d=\"M417 466V268h35v198zM409 271l25-57 26 57zM479 463V238h42v225zM471 241l29-70 29 70zM548 471V296h35v175zM540 298l25-59 25 59z\"/></g>\n<g fill=\"#8f6f58\"><path d=\"M426 344h8v24h-8zM493 309h9v28h-9zM561 366h8v24h-8z\"/></g>\n<path d=\"M0 516c116-33 166-3 246 45s153 60 226 46 146-71 227-82 138 15 201 3\" fill=\"none\" stroke=\"#dce1d5\" stroke-width=\"3\" opacity=\".48\"/><path d=\"M0 544c112-25 172 22 252 64s145 49 217 34 150-64 224-73 139 13 207 0\" fill=\"none\" stroke=\"#dce1d5\" stroke-width=\"1.5\" opacity=\".4\"/>\n<g fill=\"none\" stroke=\"#f7f4eb\" stroke-width=\"1\" opacity=\".54\"><path d=\"M50 80c115 29 199 24 291-8s173-35 260-6 160 34 251 7\"/><path d=\"M36 109c110 24 198 21 297-9s180-30 264-2 168 30 268 4\"/></g><g fill=\"#fff\" opacity=\".56\"><circle cx=\"144\" cy=\"158\" r=\"2\"/><circle cx=\"239\" cy=\"121\" r=\"1.7\"/><circle cx=\"364\" cy=\"87\" r=\"1.6\"/><circle cx=\"538\" cy=\"134\" r=\"1.8\"/><circle cx=\"802\" cy=\"102\" r=\"1.5\"/></g><rect width=\"900\" height=\"680\" fill=\"none\" stroke=\"#f8f7f1\" stroke-opacity=\".34\" stroke-width=\"20\"/>\n</svg>"; }

function uiLayer(notice) {
  const safeNotice = JSON.stringify(notice || null).replace(/</g, "\\u003c");
  return '<div class="ui-modal" id="ui-modal" aria-hidden="true"><section class="ui-modal-card" role="dialog" aria-modal="true" aria-labelledby="ui-modal-title" aria-describedby="ui-modal-message"><div class="ui-modal-head"><span class="ui-modal-mark" id="ui-modal-mark">' + icon("info", 22) + '</span><button class="ui-modal-close" type="button" aria-label="ปิดหน้าต่าง" data-modal-close>' + icon("close", 18) + '</button></div><div class="ui-modal-label">COMIC / SYSTEM MESSAGE</div><h2 class="ui-modal-title" id="ui-modal-title">แจ้งเตือน</h2><p class="ui-modal-message" id="ui-modal-message"></p><div class="ui-modal-actions"><button class="ui-modal-cancel" type="button" data-modal-cancel>ยกเลิก</button><button class="ui-modal-confirm" type="button" data-modal-confirm>รับทราบ</button></div></section></div><script>(function(){var root=document.getElementById("ui-modal");if(!root)return;var title=root.querySelector("#ui-modal-title"),message=root.querySelector("#ui-modal-message"),mark=root.querySelector("#ui-modal-mark"),confirmButton=root.querySelector("[data-modal-confirm]"),cancelButton=root.querySelector("[data-modal-cancel]"),closeButton=root.querySelector("[data-modal-close]");var pendingForm=null;function openDialog(options){options=options||{};title.textContent=options.title||"แจ้งเตือน";message.textContent=options.message||"";confirmButton.textContent=options.confirmText||"รับทราบ";cancelButton.hidden=!options.confirm;mark.classList.toggle("is-danger",options.kind==="danger");mark.innerHTML=options.kind==="danger"?"<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4m0 3h.01\"/></svg>": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-8h.01\"/></svg>";confirmButton.classList.toggle("is-danger",options.kind==="danger");root.classList.add("is-open");root.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");confirmButton.focus()}function closeDialog(){root.classList.remove("is-open");root.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");pendingForm=null}cancelButton.addEventListener("click",closeDialog);closeButton.addEventListener("click",closeDialog);root.addEventListener("click",function(event){if(event.target===root)closeDialog()});document.addEventListener("keydown",function(event){if(event.key==="Escape"&&root.classList.contains("is-open"))closeDialog()});confirmButton.addEventListener("click",function(){if(pendingForm){var form=pendingForm;pendingForm=null;form.dataset.confirmed="1";closeDialog();HTMLFormElement.prototype.submit.call(form)}else closeDialog()});document.addEventListener("submit",function(event){var form=event.target;if(!(form instanceof HTMLFormElement)||!form.hasAttribute("data-confirm")||form.dataset.confirmed==="1")return;event.preventDefault();pendingForm=form;openDialog({kind:form.dataset.confirmKind||"danger",title:form.dataset.confirmTitle||"ยืนยันการทำรายการ",message:form.dataset.confirmMessage||"ต้องการดำเนินการนี้หรือไม่",confirmText:form.dataset.confirmButton||"ยืนยัน",confirm:true})});var notice=' + safeNotice + ';if(notice){window.setTimeout(function(){openDialog(notice)},80)}})();</script>';
}

async function getSettings(env) {
  try {
    const row = await env.DB.prepare("SELECT setting_value FROM site_settings WHERE setting_key = ?").bind("main").first();
    return row ? Object.assign({}, DEFAULT_SETTINGS, JSON.parse(row.setting_value)) : DEFAULT_SETTINGS;
  } catch (error) { return DEFAULT_SETTINGS; }
}
async function getPublicEpisodes(env) {
  const result = await env.DB.prepare("SELECT id, slug, title, description, sort_order, pages_json, cover_url FROM episodes WHERE status = 'published' ORDER BY sort_order ASC, id ASC").all();
  return result.results || [];
}
async function getPublishedTeasers(env) {
  const result = await env.DB.prepare("SELECT id, title, description, media_url, poster_url, sort_order FROM teaser_items WHERE published = 1 ORDER BY sort_order ASC, id DESC").all();
  return result.results || [];
}
function shell(title, active, content) {
  const nav = '<header class="topbar"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>STORY ARCHIVE</span></span></a><nav class="navlinks"><a class="' + (active === "teaser" ? "active" : "") + '" href="/teaser">TEASER</a><a class="' + (active === "comic" || active === "reader" ? "active" : "") + '" href="/comic">THE STORY</a><a href="/comic#episodes">EPISODES</a></nav><div><a class="nav-cta" href="/comic"><span>อ่านคอมมิค</span><span class="nav-index">' + icon("arrow", 15) + '</span></a></div></header>';
  const footer = '<footer class="footer"><div class="wrap footer-inner"><span>© COMIC PRESENTATION / ' + escapeHtml(DEFAULT_SETTINGS.penName) + '</span><span>STORY, ART & HISTORY</span></div></footer>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f5f3"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=minimal-manrope-noto-20261207"></head><body>' + nav + content + footer + uiLayer(null) + '</body></html>';
}

function renderHome(s) {
  const content = '<main><section class="wrap home-hero"><div class="home-topline"><span>AN ORIGINAL COMIC PRESENTATION</span><span>ISSUE 001 / CENTRAL EUROPE · 1484</span></div><div class="home-heading"><h1 class="home-title">ส่งงาน<span>คอมมิค</span></h1><p class="home-deck">' + escapeHtml(s.homeIntro) + '</p></div><div class="home-art"><span class="art-note">THE STORY / 1484</span><span class="art-index">ARCHIVE 001</span>' + landscapeArtwork() + '<div class="art-title"><div><small>' + escapeHtml(s.comicTag) + '</small><strong>' + escapeHtml(s.comicTitle) + '</strong></div><span>' + escapeHtml(s.comicTimeline) + '</span></div></div><div class="home-actions"><a class="btn-primary" href="/comic">Click เพื่ออ่านคอมมิคได้เลยค่ะ ' + icon("arrow", 16) + '</a><a class="text-link" href="/teaser">' + icon("play", 14) + ' รับชม Teaser</a></div><div class="hero-meta"><div><span class="meta-label">จัดทำโดย</span><span class="meta-value">' + escapeHtml(s.authorName) + '</span></div><div><span class="meta-label">นามปากกา</span><span class="meta-value">' + escapeHtml(s.penName) + '</span></div><div><span class="meta-label">นำเสนอ</span><span class="meta-value">' + escapeHtml(s.teacherName) + '</span></div></div></section><section class="intro-section"><div class="wrap intro-grid"><div><span class="section-kicker">THE STORY BEHIND</span><h2 class="intro-title">ประวัติศาสตร์<br>อีกด้านที่ไม่เคยถูกเล่า</h2></div><div class="intro-copy"><p>' + escapeHtml(s.comicDescription) + '</p><a class="intro-link" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 16) + '</a></div></div></section><section class="wrap feature-links"><a class="feature-link" href="/teaser"><div><small>01 / FIRST LOOK</small><strong>' + escapeHtml(s.teaserTitle) + '</strong></div><span class="feature-arrow">' + icon("arrow", 17) + '</span></a><a class="feature-link" href="/comic"><div><small>02 / READING ROOM</small><strong>เลือกอ่านตอนคอมมิค</strong></div><span class="feature-arrow">' + icon("arrow", 17) + '</span></a></section><section class="credit-strip"><div class="wrap credit-grid"><div class="credit-cell"><small>จัดทำโดย</small><strong>' + escapeHtml(s.authorName) + '</strong></div><div class="credit-cell"><small>นามปากกา</small><strong>' + escapeHtml(s.penName) + '</strong></div><div class="credit-cell"><small>นำเสนอ</small><strong>' + escapeHtml(s.teacherName) + '</strong></div></div></section></main>';
  return shell("ส่งงานคอมมิค", "", content);
}
function renderComic(settings, episodes) {
  const rows = episodes.length ? episodes.map(function (ep, index) {
    return '<a class="episode-row" href="/read/' + encodeURIComponent(ep.slug) + '"><span class="episode-no">' + String(index + 1).padStart(2, "0") + '</span><span><span class="episode-title">' + escapeHtml(ep.title) + '</span><span class="episode-description">' + escapeHtml(ep.description || "อ่านเรื่องราวในตอนนี้") + '</span></span><span class="episode-open">อ่านตอนนี้ ' + icon("arrow", 17) + '</span></a>';
  }).join("") : '<div class="empty-state">' + icon("book", 27) + '<strong>ยังไม่มีตอนที่เผยแพร่</strong><span>ตอนใหม่จะปรากฏที่นี่เมื่อพร้อมให้อ่าน</span></div>';
  const content = '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">THE STORY / ISSUE 001</div><h1>' + escapeHtml(settings.comicTitle) + '</h1><p class="lead">' + escapeHtml(settings.comicTag) + ' · ' + escapeHtml(settings.comicTimeline) + '</p></div></section><section class="wrap comic-grid"><div class="comic-art"><span class="cover-top">THE ORIGINAL STORY / 1484</span>' + landscapeArtwork() + '<div class="cover-word">' + escapeHtml(settings.comicTitle) + '</div></div><div class="comic-info"><span class="section-kicker">ABOUT THIS COMIC</span><h2>' + escapeHtml(settings.comicTitle) + '</h2><p class="desc">' + escapeHtml(settings.comicDescription) + '</p><div class="comic-facts"><div><span class="meta-label">FORMAT</span><span class="meta-value">' + escapeHtml(settings.comicTag) + '</span></div><div><span class="meta-label">SETTING</span><span class="meta-value">' + escapeHtml(settings.comicTimeline) + '</span></div><div><span class="meta-label">EPISODES</span><span class="meta-value">' + episodes.length + ' ตอนที่เผยแพร่</span></div></div><a class="btn-primary" href="#episodes">เลือกอ่านตอน ' + icon("arrow", 17) + '</a></div></section><section class="section" id="episodes"><div class="wrap"><div class="section-head"><div><span class="section-kicker">READING ORDER / 001</span><h2 class="section-title">รายการตอน</h2></div><span class="muted">' + episodes.length + ' EPISODES</span></div><div class="episode-list">' + rows + '</div></div></section></main>';
  return shell(settings.comicTitle, "comic", content);
}
function videoMarkup(url, poster) {
  const safe = String(url || "");
  const posterAttr = poster ? ' poster="' + escapeHtml(poster) + '"' : "";
  if (!safe) return '<div class="video-placeholder">TEASER PREVIEW</div>';
  if (/youtube\.com\/watch\?v=|youtu\.be\//i.test(safe)) {
    let id = "";
    try { const parsed = new URL(safe); id = parsed.hostname.includes("youtu.be") ? parsed.pathname.slice(1) : parsed.searchParams.get("v"); } catch (e) {}
    if (id) return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '" title="Teaser video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
  }
  if (/\.mp4($|\?)/i.test(safe) || /\.webm($|\?)/i.test(safe) || safe.indexOf("/media/") === 0) return '<video controls preload="metadata"' + posterAttr + ' src="' + escapeHtml(safe) + '"></video>';
  return '<a class="text-link" href="' + escapeHtml(safe) + '" target="_blank" rel="noopener">เปิดวิดีโอตัวอย่าง ' + icon("external", 16) + '</a>';
}
function renderTeaser(settings, teasers) {
  const cards = teasers.length ? teasers.map(function (item) {
    return '<article class="teaser-card"><div class="video-wrap">' + videoMarkup(item.media_url, item.poster_url) + '</div><div class="teaser-content"><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.description) + '</p></div></article>';
  }).join("") : '<div class="empty-state" style="grid-column:1/-1">' + icon("film", 28) + '<strong>ยังไม่มี Teaser</strong><span>ตัวอย่างวิดีโอจะปรากฏที่นี่เมื่อมีการเพิ่มจากระบบหลังบ้าน</span></div>';
  return shell("Teaser", "teaser", '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">MOTION / FIRST LOOK</div><h1>' + escapeHtml(settings.teaserTitle) + '</h1><p class="lead">' + escapeHtml(settings.teaserDescription) + '</p></div></section><section class="wrap teaser-list">' + cards + '</section><section class="section"><div class="wrap"><a class="btn-primary" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 17) + '</a></div></section></main>');
}
function safeJson(value, fallback) { try { return JSON.parse(value); } catch (e) { return fallback; } }
function renderReader(settings, episode, episodes) {
  const pages = safeJson(episode.pages_json, []);
  const images = pages.length ? pages.map(function (page, index) {
    const src = typeof page === "string" ? page : page.url;
    if (!src) return "";
    return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(episode.title) + ' — หน้า ' + (index + 1) + '" loading="' + (index < 2 ? "eager" : "lazy") + '">';
  }).join("") : '<div class="reader-empty"><strong>ตอนนี้ยังไม่มีภาพคอมมิค</strong><p>ภาพคอมมิคจะปรากฏที่นี่เมื่ออัปโหลดจากระบบหลังบ้าน</p></div>';
  const index = episodes.findIndex(function (ep) { return ep.id === episode.id; });
  const prev = index > 0 ? '<a class="text-link" href="/read/' + encodeURIComponent(episodes[index - 1].slug) + '">← ตอนก่อนหน้า</a>' : '<span class="muted">ตอนก่อนหน้า</span>';
  const next = index >= 0 && index < episodes.length - 1 ? '<a class="text-link" href="/read/' + encodeURIComponent(episodes[index + 1].slug) + '">ตอนถัดไป →</a>' : '<span class="muted">ตอนถัดไป</span>';
  const content = '<main class="reader-page"><div class="wrap reader-head"><div><span class="section-kicker">' + escapeHtml(settings.comicTitle) + '</span><h1>' + escapeHtml(episode.title) + '</h1><span class="muted" style="font-size:12px">' + escapeHtml(episode.description || "") + '</span></div><a class="text-link" href="/comic">' + icon("book", 16) + ' กลับหน้ารวมตอน</a></div><div class="reader-images">' + images + '</div><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;padding-bottom:50px">' + prev + next + '</div></main>';
  return shell(episode.title, "reader", content);
}
function renderLogin(error) {
  const message = "";
  const notice = error ? { kind: "danger", title: "เข้าสู่ระบบไม่สำเร็จ", message: "รหัสเข้าใช้งานไม่ถูกต้อง หรือมีการลองหลายครั้งเกินกำหนด", confirmText: "ลองอีกครั้ง" } : null;
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f5f3"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=minimal-manrope-noto-20261207"></head><body><main class="login-screen"><section class="login-aside"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>ADMIN WORKSPACE</span></span></a><div><div class="home-label">PRIVATE AREA / ADMIN 01</div><h2>จัดการ<br><span>คอมมิค.</span></h2><p>พื้นที่สำหรับดูแลเรื่องราวและตอนต่าง ๆ</p></div><small>© COMIC PRESENTATION</small></section><section class="login-card"><div class="home-label">WELCOME BACK</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>' + message + '<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ ' + icon("arrow", 17) + '</button></form><div style="margin-top:24px"><a class="text-link" href="/">' + icon("arrow", 14) + ' กลับหน้าเว็บไซต์</a></div></section></main>' + uiLayer(notice) + '</body></html>';
}
function field(label, name, value, full, type) {
  const kind = type || "text";
  return '<div class="field' + (full ? " full" : "") + '"><label for="' + escapeHtml(name) + '">' + escapeHtml(label) + '</label><input id="' + escapeHtml(name) + '" name="' + escapeHtml(name) + '" type="' + kind + '" value="' + escapeHtml(value) + '"></div>';
}
function renderAdmin(settings, episodes, teasers, tab, query) {
  const current = ["overview", "settings", "teasers", "episodes"].includes(tab) ? tab : "overview";
  const navItems = [["overview", "ภาพรวม", "settings"], ["settings", "ตั้งค่าเว็บไซต์", "settings"], ["teasers", "จัดการ Teaser", "film"], ["episodes", "จัดการตอน", "book"]];
  const side = navItems.map(function (item) { return '<a class="' + (current === item[0] ? "active" : "") + '" href="/dadhboard?tab=' + item[0] + '">' + icon(item[2], 17) + '<span>' + item[1] + '</span></a>'; }).join("");
  let panel = "";
  let heading = "";
  let subheading = "";
  if (current === "overview") {
    heading = "ภาพรวมเว็บไซต์"; subheading = "จัดการผลงานและตรวจสอบเนื้อหาที่เผยแพร่";
    panel = '<div class="stats"><div class="stat"><span>ตอนทั้งหมด</span><strong>' + episodes.length + '</strong></div><div class="stat"><span>Teaser ทั้งหมด</span><strong>' + teasers.length + '</strong></div><div class="stat"><span>ตอนที่เผยแพร่</span><strong>' + episodes.filter(function (e) { return e.status === "published"; }).length + '</strong></div></div><section class="panel"><h2>ข้อมูลเว็บไซต์</h2><p class="panel-sub">ข้อมูลหลักที่จะแสดงบนหน้าแรกและหน้ารวมคอมมิค</p><div class="content-row"><div><strong>' + escapeHtml(settings.comicTitle) + '</strong><small>ชื่อเรื่องคอมมิค</small></div><a class="btn-secondary" href="/comic" target="_blank">ดูหน้าเว็บ ' + icon("external", 13) + '</a></div><div class="content-row"><div><strong>' + escapeHtml(settings.teacherName) + '</strong><small>นำเสนออาจารย์</small></div><a class="btn-secondary" href="/dadhboard?tab=settings">แก้ไขข้อมูล</a></div></section><section class="panel"><h2>ทางลัด</h2><p class="panel-sub">ไปยังส่วนที่ต้องการจัดการ</p><div class="row-actions"><a class="btn-secondary" href="/dadhboard?tab=settings">ตั้งค่าเว็บไซต์</a><a class="btn-secondary" href="/dadhboard?tab=teasers">เพิ่ม Teaser</a><a class="btn-secondary" href="/dadhboard?tab=episodes">เพิ่มตอนคอมมิค</a></div></section>';
  } else if (current === "settings") {
    heading = "ตั้งค่าเว็บไซต์"; subheading = "แก้ไขข้อมูลหน้าแรกและรายละเอียดของคอมมิค";
    panel = '<form method="post" action="/api/admin/settings"><section class="panel"><h2>ข้อมูลผู้จัดทำและการนำเสนอ</h2><p class="panel-sub">ข้อมูลเหล่านี้จะแสดงบนหน้าแรก</p><div class="form-grid">' + field("จัดทำโดย", "authorName", settings.authorName) + field("นามปากกา", "penName", settings.penName) + field("นำเสนออาจารย์", "teacherName", settings.teacherName, true) + field("ข้อความแนะนำหน้าแรก", "homeIntro", settings.homeIntro, true) + field("ข้อความเล็กเหนือหัวข้อ", "heroEyebrow", settings.heroEyebrow, true) + '</div></section><section class="panel"><h2>รายละเอียดคอมมิค</h2><p class="panel-sub">ข้อมูลที่จะแสดงในหน้ารวมเรื่อง</p><div class="form-grid">' + field("ชื่อเรื่อง", "comicTitle", settings.comicTitle, true) + field("ประเภท / จำนวนตอน", "comicTag", settings.comicTag) + field("ช่วงเวลา / สถานที่", "comicTimeline", settings.comicTimeline) + '<div class="field full"><label for="comicDescription">เรื่องย่อ</label><textarea id="comicDescription" name="comicDescription">' + escapeHtml(settings.comicDescription) + '</textarea></div></div></section><section class="panel"><h2>Teaser</h2><p class="panel-sub">ข้อความหัวข้อในหน้า Teaser</p><div class="form-grid">' + field("หัวข้อ Teaser", "teaserTitle", settings.teaserTitle) + field("คำอธิบาย", "teaserDescription", settings.teaserDescription) + '</div><div class="form-actions"><button class="btn-primary" type="submit">' + icon("check", 16) + ' บันทึกการตั้งค่า</button></div></section></form>';
  } else if (current === "teasers") {
    heading = "จัดการ Teaser"; subheading = "เพิ่มคลิปตัวอย่าง ปรับข้อความ และเลือกลำดับการแสดงผล";
    const list = teasers.length ? teasers.map(function (t) {
      return '<form class="item-form" method="post" action="/api/admin/teasers/update" enctype="multipart/form-data"><input type="hidden" name="id" value="' + t.id + '"><h3>' + escapeHtml(t.title) + '</h3><div class="form-grid">' + field("ชื่อ Teaser", "title", t.title) + field("ลำดับ", "sort_order", t.sort_order, false, "number") + field("ลิงก์วิดีโอ (หรือ URL สื่อ)", "media_url", t.media_url, true, "url") + field("ลิงก์ภาพปก (ไม่บังคับ)", "poster_url", t.poster_url, true, "url") + '<div class="field full"><label>คำอธิบาย</label><textarea name="description">' + escapeHtml(t.description) + '</textarea></div><div class="field full"><label>เปลี่ยนไฟล์วิดีโอ (ไม่บังคับ)</label><input type="file" name="media_file" accept="video/mp4,video/webm"><small>รองรับ MP4 / WebM ไม่เกิน 100 MB</small></div><label class="checkline"><input type="checkbox" name="published" value="1" ' + (t.published ? "checked" : "") + '> เผยแพร่บนเว็บไซต์</label></div><div class="form-actions"><button class="btn-secondary" type="submit">บันทึกการแก้ไข</button></div></form><form method="post" action="/api/admin/teasers/delete" data-confirm="true" data-confirm-title="ยืนยันการลบ Teaser" data-confirm-message="รายการนี้จะถูกลบออกจากเว็บไซต์ และไม่สามารถกู้คืนได้" data-confirm-button="ลบ Teaser"><input type="hidden" name="id" value="' + t.id + '"><button class="btn-danger" type="submit">' + icon("trash", 14) + ' ลบ Teaser</button></form>';
    }).join("") : '<div class="empty-state">' + icon("film", 26) + '<strong>ยังไม่มี Teaser</strong><span>เพิ่มคลิปตัวอย่างได้จากแบบฟอร์มด้านล่าง</span></div>';
    panel = '<section class="panel"><h2>เพิ่ม Teaser ใหม่</h2><p class="panel-sub">ใส่ลิงก์วิดีโอหรืออัปโหลดไฟล์วิดีโอได้</p><form method="post" action="/api/admin/teasers/create" enctype="multipart/form-data"><div class="form-grid">' + field("ชื่อ Teaser", "title", "") + field("ลำดับ", "sort_order", teasers.length + 1, false, "number") + field("ลิงก์วิดีโอ (ถ้ามี)", "media_url", "", true, "url") + '<div class="field full"><label for="media_file">อัปโหลดวิดีโอ (ไม่บังคับ)</label><input id="media_file" type="file" name="media_file" accept="video/mp4,video/webm"><small>รองรับ MP4 / WebM ไม่เกิน 100 MB</small></div><div class="field full"><label for="teaser_desc">คำอธิบาย</label><textarea id="teaser_desc" name="description"></textarea></div><div class="field full"><label for="poster_url">ลิงก์ภาพปก (ไม่บังคับ)</label><input id="poster_url" name="poster_url" type="url"></div></div><label class="checkline"><input type="checkbox" name="published" value="1" checked> เผยแพร่ทันที</label><div class="form-actions"><button class="btn-primary" type="submit">' + icon("plus", 16) + ' เพิ่ม Teaser</button></div></form></section><section class="panel"><h2>Teaser ที่มีอยู่</h2><p class="panel-sub">แก้ไขหรือลบคลิปที่เคยเพิ่มไว้</p>' + list + '</section>';
  } else {
    heading = "จัดการตอนคอมมิค"; subheading = "เพิ่มตอน อัปโหลดภาพหน้าอ่าน และกำหนดลำดับการแสดงผล";
    const list = episodes.length ? episodes.map(function (ep) {
      const pages = safeJson(ep.pages_json, []);
      return '<form class="item-form" method="post" action="/api/admin/episodes/update" enctype="multipart/form-data"><input type="hidden" name="id" value="' + ep.id + '"><h3>' + escapeHtml(ep.title) + ' <span class="status-pill ' + (ep.status === "published" ? "live" : "") + '">' + (ep.status === "published" ? "เผยแพร่" : "ฉบับร่าง") + '</span></h3><div class="form-grid">' + field("ชื่อตอน", "title", ep.title) + field("Slug (URL)", "slug", ep.slug) + field("ลำดับตอน", "sort_order", ep.sort_order, false, "number") + '<div class="field"><label for="status-' + ep.id + '">สถานะ</label><select id="status-' + ep.id + '" name="status"><option value="draft" ' + (ep.status !== "published" ? "selected" : "") + '>ฉบับร่าง</option><option value="published" ' + (ep.status === "published" ? "selected" : "") + '>เผยแพร่</option></select></div><div class="field full"><label>คำอธิบายตอน</label><textarea name="description">' + escapeHtml(ep.description) + '</textarea></div><div class="field full"><label>อัปโหลดภาพหน้าอ่านเพิ่มเติม (เลือกไฟล์ใหม่เพื่อแทนที่ชุดภาพเดิม)</label><input type="file" name="pages" multiple accept="image/jpeg,image/png,image/webp"><small>มีภาพแล้ว ' + pages.length + ' หน้า · รองรับ JPG / PNG / WebP ภาพละไม่เกิน 25 MB</small></div></div><div class="form-actions"><button class="btn-secondary" type="submit">บันทึกตอนนี้</button><a class="text-link" href="/read/' + encodeURIComponent(ep.slug) + '" target="_blank">ดูหน้าอ่าน ' + icon("external", 14) + '</a></div></form><form method="post" action="/api/admin/episodes/delete" data-confirm="true" data-confirm-title="ยืนยันการลบตอนคอมมิค" data-confirm-message="ตอนนี้และข้อมูลที่เกี่ยวข้องจะถูกลบออกจากเว็บไซต์ และไม่สามารถกู้คืนได้" data-confirm-button="ลบตอนคอมมิค"><input type="hidden" name="id" value="' + ep.id + '"><button class="btn-danger" type="submit">' + icon("trash", 14) + ' ลบตอน</button></form>';
    }).join("") : '<div class="empty-state">' + icon("book", 26) + '<strong>ยังไม่มีตอนคอมมิค</strong><span>เริ่มเพิ่มตอนแรกได้จากแบบฟอร์มด้านล่าง</span></div>';
    panel = '<section class="panel"><h2>เพิ่มตอนใหม่</h2><p class="panel-sub">กำหนดชื่อและอัปโหลดภาพคอมมิคที่จะเรียงต่อกันในหน้าอ่าน</p><form method="post" action="/api/admin/episodes/create" enctype="multipart/form-data"><div class="form-grid">' + field("ชื่อตอน", "title", "") + field("Slug (ภาษาอังกฤษ ใช้ใน URL)", "slug", "") + field("ลำดับตอน", "sort_order", episodes.length + 1, false, "number") + '<div class="field"><label for="new_status">สถานะ</label><select id="new_status" name="status"><option value="draft">ฉบับร่าง</option><option value="published">เผยแพร่</option></select></div><div class="field full"><label for="new_description">คำอธิบายตอน</label><textarea id="new_description" name="description"></textarea></div><div class="field full"><label for="new_pages">ภาพคอมมิค (เลือกได้หลายภาพ)</label><input id="new_pages" type="file" name="pages" multiple accept="image/jpeg,image/png,image/webp" required><small>ภาพจะแสดงเรียงตามลำดับที่เลือก รองรับ JPG / PNG / WebP ภาพละไม่เกิน 25 MB</small></div></div><div class="form-actions"><button class="btn-primary" type="submit">' + icon("plus", 16) + ' สร้างตอนคอมมิค</button></div></form></section><section class="panel"><h2>ตอนทั้งหมด</h2><p class="panel-sub">แก้ไขข้อมูล จัดลำดับ หรือจัดการสถานะการเผยแพร่</p>' + list + '</section>';
  }
  const notice = query && query.get("saved") ? { kind: "success", title: "บันทึกข้อมูลเรียบร้อย", message: "ข้อมูลที่แก้ไขถูกบันทึกเรียบร้อยแล้ว", confirmText: "รับทราบ" } : query && query.get("error") ? { kind: "danger", title: "บันทึกข้อมูลไม่สำเร็จ", message: "กรุณาตรวจสอบข้อมูลและไฟล์ที่อัปโหลด แล้วลองอีกครั้ง", confirmText: "รับทราบ" } : null;
  const content = '<div class="dash-shell"><header class="dash-top"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">ADMIN WORKSPACE</span></span></a><div class="row-actions"><a class="btn-secondary" href="/" target="_blank">ดูเว็บไซต์ ' + icon("external", 13) + '</a><form method="post" action="/api/auth/logout"><button class="btn-secondary" type="submit">ออกจากระบบ</button></form></div></header><div class="dash-body"><aside class="dash-side"><div class="side-title">WORKSPACE</div>' + side + '</aside><main class="dash-main"><div class="dash-title"><div><span class="section-kicker">COMIC MANAGEMENT</span><h1>' + heading + '</h1><p>' + subheading + '</p></div></div>' + panel + '<p class="dash-footnote">COMIC ADMINISTRATION · การเปลี่ยนแปลงจะบันทึกลงฐานข้อมูลทันที</p></main></div></div>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f5f3"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=minimal-manrope-noto-20261207"></head><body>' + content + uiLayer(notice) + '</body></html>';
}

function safeRedirect(url, tab, saved) {
  return Response.redirect(new URL("/dadhboard?tab=" + encodeURIComponent(tab || "overview") + (saved ? "&saved=1" : "&error=1"), url), 303);
}
function bytesToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function base64UrlToString(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "===".slice((normalized.length + 3) % 4));
  return new TextDecoder().decode(Uint8Array.from(binary, function (c) { return c.charCodeAt(0); }));
}
async function makeSignature(value, secret) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return bytesToBase64Url(new Uint8Array(signature));
}
async function createSession(env) {
  const payload = bytesToBase64Url(enc.encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 43200, role: "owner" })));
  return payload + "." + await makeSignature(payload, env.SESSION_SECRET);
}
async function validSession(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)comic_admin=([^;]+)/);
  if (!match || !env.SESSION_SECRET) return false;
  const parts = match[1].split(".");
  if (parts.length !== 2) return false;
  const expected = await makeSignature(parts[0], env.SESSION_SECRET);
  if (expected !== parts[1]) return false;
  const data = safeJson(base64UrlToString(parts[0]), null);
  return !!(data && data.role === "owner" && data.exp > Math.floor(Date.now() / 1000));
}
function constantTimeEqual(a, b) {
  const left = enc.encode(String(a));
  const right = enc.encode(String(b));
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];
  return diff === 0;
}
async function hashIp(ip) {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(ip || "unknown"));
  return bytesToBase64Url(new Uint8Array(digest));
}
function cookieHeader(value, maxAge) {
  return "comic_admin=" + value + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + maxAge;
}
async function uploadToR2(env, file, kind) {
  if (!file || typeof file === "string" || !file.size) return "";
  const isVideo = file.type && file.type.startsWith("video/");
  if (kind === "video" && (!["video/mp4", "video/webm"].includes(file.type) || file.size > 100 * 1024 * 1024)) throw new Error("ไฟล์วิดีโอไม่ถูกต้องหรือมีขนาดเกิน 100 MB");
  if (kind === "image" && (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 25 * 1024 * 1024)) throw new Error("ไฟล์ภาพต้องเป็น JPG, PNG หรือ WebP และมีขนาดไม่เกิน 25 MB");
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const key = "uploads/" + new Date().getUTCFullYear() + "/" + crypto.randomUUID() + "." + ext;
  await env.COMIC_ASSETS.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
  return "/media/" + key;
}
async function handleLogin(request, env) {
  const url = new URL(request.url);
  const form = await request.formData();
  const submitted = String(form.get("code") || "");
  const ipHash = await hashIp(request.headers.get("CF-Connecting-IP") || "unknown");
  const now = Math.floor(Date.now() / 1000);
  const attempt = await env.DB.prepare("SELECT attempts, window_start, locked_until FROM admin_login_limits WHERE ip_hash = ?").bind(ipHash).first();
  if (attempt && attempt.locked_until > now) return Response.redirect(new URL("/dadhboard?error=1", url), 303);
  if (!env.ADMIN_ACCESS_CODE || !env.SESSION_SECRET) return new Response("ระบบเข้าสู่ระบบยังไม่ได้ตั้งค่าความปลอดภัย", { status: 503 });
  if (!constantTimeEqual(submitted, env.ADMIN_ACCESS_CODE)) {
    const inWindow = attempt && now - attempt.window_start < 900;
    const attempts = inWindow ? attempt.attempts + 1 : 1;
    const windowStart = inWindow ? attempt.window_start : now;
    const lockedUntil = attempts >= 6 ? now + 900 : 0;
    await env.DB.prepare("INSERT INTO admin_login_limits(ip_hash, attempts, window_start, locked_until) VALUES(?, ?, ?, ?) ON CONFLICT(ip_hash) DO UPDATE SET attempts=excluded.attempts, window_start=excluded.window_start, locked_until=excluded.locked_until").bind(ipHash, attempts, windowStart, lockedUntil).run();
    return Response.redirect(new URL("/dadhboard?error=1", url), 303);
  }
  await env.DB.prepare("DELETE FROM admin_login_limits WHERE ip_hash = ?").bind(ipHash).run();
  const token = await createSession(env);
  return new Response(null, { status: 303, headers: { "location": "/dadhboard", "set-cookie": cookieHeader(token, 43200), "cache-control": "no-store" } });
}
async function handleAdminPost(request, env, url, path) {
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).origin !== url.origin) return new Response("Forbidden", { status: 403 });
  const form = await request.formData();
  try {
    if (path === "/api/admin/settings") {
      const keys = ["authorName", "penName", "teacherName", "comicTitle", "comicTag", "comicTimeline", "comicDescription", "heroEyebrow", "homeIntro", "teaserTitle", "teaserDescription"];
      const settings = await getSettings(env);
      for (const key of keys) settings[key] = String(form.get(key) || "").slice(0, 2500);
      await env.DB.prepare("INSERT INTO site_settings(setting_key, setting_value, updated_at) VALUES('main', ?, datetime('now')) ON CONFLICT(setting_key) DO UPDATE SET setting_value=excluded.setting_value, updated_at=excluded.updated_at").bind(JSON.stringify(settings)).run();
      return safeRedirect(url, "settings", true);
    }
    if (path === "/api/admin/teasers/create" || path === "/api/admin/teasers/update") {
      const id = Number(form.get("id") || 0);
      const file = form.get("media_file");
      let mediaUrl = String(form.get("media_url") || "").slice(0, 2000);
      if (file && typeof file !== "string" && file.size) mediaUrl = await uploadToR2(env, file, "video");
      const title = String(form.get("title") || "").trim().slice(0, 180);
      if (!title) throw new Error("กรุณาระบุชื่อ Teaser");
      const description = String(form.get("description") || "").slice(0, 1500);
      const posterUrl = String(form.get("poster_url") || "").slice(0, 2000);
      const order = Math.max(0, Number(form.get("sort_order") || 0));
      const published = form.get("published") === "1" ? 1 : 0;
      if (path.endsWith("/create")) {
        await env.DB.prepare("INSERT INTO teaser_items(title, description, media_url, poster_url, sort_order, published) VALUES(?, ?, ?, ?, ?, ?)").bind(title, description, mediaUrl, posterUrl, order, published).run();
      } else {
        await env.DB.prepare("UPDATE teaser_items SET title=?, description=?, media_url=?, poster_url=?, sort_order=?, published=?, updated_at=datetime('now') WHERE id=?").bind(title, description, mediaUrl, posterUrl, order, published, id).run();
      }
      return safeRedirect(url, "teasers", true);
    }
    if (path === "/api/admin/teasers/delete") {
      await env.DB.prepare("DELETE FROM teaser_items WHERE id=?").bind(Number(form.get("id") || 0)).run();
      return safeRedirect(url, "teasers", true);
    }
    if (path === "/api/admin/episodes/create" || path === "/api/admin/episodes/update") {
      const id = Number(form.get("id") || 0);
      const title = String(form.get("title") || "").trim().slice(0, 180);
      const slug = String(form.get("slug") || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
      if (!title || !slug) throw new Error("กรุณากรอกชื่อตอนและ Slug ภาษาอังกฤษ");
      const description = String(form.get("description") || "").slice(0, 1500);
      const order = Math.max(0, Number(form.get("sort_order") || 0));
      const status = form.get("status_publish") === "1" || form.get("status") === "published" ? "published" : "draft";
      const existing = id ? await env.DB.prepare("SELECT pages_json, cover_url FROM episodes WHERE id=?").bind(id).first() : null;
      let pages = existing ? safeJson(existing.pages_json, []) : [];
      const files = form.getAll("pages").filter(function (file) { return file && typeof file !== "string" && file.size; });
      if (files.length) {
        pages = [];
        for (const file of files) pages.push({ url: await uploadToR2(env, file, "image") });
      }
      let coverUrl = existing ? existing.cover_url : "";
      const coverFile = form.get("cover");
      if (coverFile && typeof coverFile !== "string" && coverFile.size) coverUrl = await uploadToR2(env, coverFile, "image");
      if (path.endsWith("/create")) {
        await env.DB.prepare("INSERT INTO episodes(slug, title, description, sort_order, status, pages_json, cover_url) VALUES(?, ?, ?, ?, ?, ?, ?)").bind(slug, title, description, order, status, JSON.stringify(pages), coverUrl).run();
      } else {
        await env.DB.prepare("UPDATE episodes SET slug=?, title=?, description=?, sort_order=?, status=?, pages_json=?, cover_url=?, updated_at=datetime('now') WHERE id=?").bind(slug, title, description, order, status, JSON.stringify(pages), coverUrl, id).run();
      }
      return safeRedirect(url, "episodes", true);
    }
    if (path === "/api/admin/episodes/delete") {
      await env.DB.prepare("DELETE FROM episodes WHERE id=?").bind(Number(form.get("id") || 0)).run();
      return safeRedirect(url, "episodes", true);
    }
  } catch (error) {
    return safeRedirect(url, path.indexOf("teaser") >= 0 ? "teasers" : path.indexOf("episodes") >= 0 ? "episodes" : "settings", false);
  }
  return new Response("Not found", { status: 404 });
}
async function handleRequest(request, env) {
  const url = new URL(request.url);
  const path = decodeURI(url.pathname);
  if (path === "/site.css") return cssResponse();
  if (path.startsWith("/media/")) {
    const key = path.slice("/media/".length);
    if (!key || key.includes("..")) return new Response("Not found", { status: 404 });
    const object = await env.COMIC_ASSETS.get(key);
    if (!object) return new Response("Not found", { status: 404 });
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("cache-control", "public, max-age=31536000, immutable");
    headers.set("x-content-type-options", "nosniff");
    return new Response(object.body, { headers: headers });
  }
  if (path === "/api/auth/login" && request.method === "POST") return handleLogin(request, env);
  if (path === "/api/auth/logout" && request.method === "POST") return new Response(null, { status: 303, headers: { "location": "/dadhboard", "set-cookie": cookieHeader("", 0) } });
  if (path.startsWith("/api/admin/")) {
    if (!(await validSession(request, env))) return new Response("Unauthorized", { status: 401 });
    if (request.method === "POST") return handleAdminPost(request, env, url, path);
    if (path === "/api/admin/data" && request.method === "GET") {
      const settings = await getSettings(env);
      const episodes = await env.DB.prepare("SELECT * FROM episodes ORDER BY sort_order ASC, id ASC").all();
      const teasers = await env.DB.prepare("SELECT * FROM teaser_items ORDER BY sort_order ASC, id DESC").all();
      return json({ settings: settings, episodes: episodes.results || [], teasers: teasers.results || [] });
    }
    return new Response("Not found", { status: 404 });
  }
  if (path === "/dadhboard" || path === "/dadhboard/") {
    if (!(await validSession(request, env))) return new Response(renderLogin(url.searchParams.get("error") === "1"), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    const settings = await getSettings(env);
    const episodes = await env.DB.prepare("SELECT * FROM episodes ORDER BY sort_order ASC, id ASC").all();
    const teasers = await env.DB.prepare("SELECT * FROM teaser_items ORDER BY sort_order ASC, id DESC").all();
    return new Response(renderAdmin(settings, episodes.results || [], teasers.results || [], url.searchParams.get("tab") || "overview", url.searchParams), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  }
  const settings = await getSettings(env);
  if (path === "/") return new Response(renderHome(settings), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  if (path === "/comic") return new Response(renderComic(settings, await getPublicEpisodes(env)), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  if (path === "/teaser") return new Response(renderTeaser(settings, await getPublishedTeasers(env)), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  if (path.startsWith("/read/")) {
    const slug = path.slice("/read/".length);
    const ep = await env.DB.prepare("SELECT * FROM episodes WHERE slug=? AND status='published'").bind(slug).first();
    if (!ep) return new Response(renderComic(settings, await getPublicEpisodes(env)), { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
    return new Response(renderReader(settings, ep, await getPublicEpisodes(env)), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  }
  return new Response(renderHome(settings), { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
}

export default {
  async fetch(request, env) {
    try {
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": new URL(request.url).origin, "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type" } });
      return await handleRequest(request, env);
    } catch (error) {
      return new Response("เกิดข้อผิดพลาดภายในระบบ กรุณาลองอีกครั้ง", { status: 500, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
    }
  }
};