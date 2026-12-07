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
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  return '<svg ' + common + '>' + (paths[name] || paths.arrow) + '</svg>';
}

function cssResponse() {
  const css = "\n:root{color-scheme:light;--bg:#f3f2eb;--paper:#fbfaf6;--ink:#252a24;--muted:#72796f;--line:#d9dcd2;--sage:#657764;--sage-dark:#3e5142;--sage-pale:#e3e9df;--clay:#bb7258;--sand:#e8e1d2;--max:1280px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--bg)}body{margin:0;background:var(--bg);color:var(--ink);font-family:\"Noto Sans Thai\",\"DM Sans\",sans-serif;font-size:15px;line-height:1.75;overflow-x:hidden;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#cad6c5;color:#1d2c20}.wrap{width:min(calc(100% - 56px),var(--max));margin-inline:auto}\n.topbar{height:82px;width:100%;padding:0 max(28px,calc((100vw - var(--max))/2));display:flex;align-items:center;justify-content:space-between;gap:24px;background:rgba(243,242,235,.96);border-bottom:1px solid var(--line);position:relative;z-index:20}.brand{display:flex;align-items:center;gap:12px;width:max-content;font-size:12px;font-weight:700;letter-spacing:.2em;color:var(--ink)}.brand-mark{width:37px;height:37px;display:grid;place-items:center;background:var(--sage-dark);color:#fff;font-family:\"DM Sans\",sans-serif;font-size:19px;font-weight:500;border-radius:8px}.brand span:last-child{line-height:1.2}.brand span:last-child span{display:block;font-family:\"DM Sans\",sans-serif;font-size:8px;color:#858b80;font-weight:500;letter-spacing:.19em;margin-top:5px}.navlinks{display:flex;align-items:center;gap:30px;color:#687064;font-size:11px;font-weight:600;letter-spacing:.04em}.navlinks a{position:relative;padding:9px 0;transition:color .2s}.navlinks a:after{content:\"\";position:absolute;left:0;right:100%;bottom:2px;height:2px;background:var(--sage);transition:right .22s}.navlinks a:hover,.navlinks a.active{color:var(--ink)}.navlinks a:hover:after,.navlinks a.active:after{right:0}.nav-cta{display:inline-flex;align-items:center;gap:12px;color:var(--sage-dark);font-size:11px;font-weight:700}.nav-cta .nav-index{width:36px;height:36px;display:grid;place-items:center;border:1px solid #9eaa9a;border-radius:8px;transition:background .2s,color .2s}.nav-cta:hover .nav-index{background:var(--sage-dark);color:#fff}\n.calm-hero{padding:38px 0 50px;display:grid;grid-template-columns:.92fr 1.08fr;gap:5%;align-items:center;min-height:680px}.hero-copy{padding:30px 0}.hero-eyebrow{display:flex;align-items:center;gap:10px;color:var(--sage);font-size:10px;font-family:\"DM Sans\",\"Noto Sans Thai\",sans-serif;font-weight:700;letter-spacing:.15em;text-transform:uppercase}.hero-eyebrow:before{content:\"\";width:25px;height:2px;background:var(--clay)}.hero-small{margin-top:36px;color:#858b80;font:11px \"DM Sans\",sans-serif;letter-spacing:.12em}.hero-title{font-size:clamp(52px,6.7vw,88px);line-height:1.05;letter-spacing:-.065em;font-weight:700;margin:13px 0 21px;color:#283029}.hero-title span{display:block;color:var(--sage);font-weight:500}.hero-intro{max-width:430px;color:#6e746b;font-size:14px;line-height:2}.hero-actions{display:flex;align-items:center;gap:17px;flex-wrap:wrap;margin-top:31px}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:13px;padding:13px 18px;background:var(--sage-dark);color:#fff;border:1px solid var(--sage-dark);border-radius:7px;font-size:12px;font-weight:600;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s}.btn-primary:hover{background:#2d4132;transform:translateY(-2px);box-shadow:0 7px 18px rgba(54,75,58,.16)}.text-link{display:inline-flex;align-items:center;gap:9px;color:#657060;font-size:12px;font-weight:600;transition:color .2s}.text-link:hover{color:var(--clay)}\n.hero-art{position:relative;height:560px;min-width:0;border-radius:5px 70px 5px 5px;overflow:hidden;background:#d8ddd1;isolation:isolate;box-shadow:0 20px 45px rgba(49,62,47,.1)}.hero-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(19,31,23,.02),rgba(19,31,23,.03) 55%,rgba(19,31,23,.58));z-index:2;pointer-events:none}.landscape-art{width:100%;height:100%;display:block}.art-note{position:absolute;z-index:4;left:25px;top:23px;padding:7px 10px;background:rgba(248,248,241,.84);color:#52604f;font:9px \"DM Sans\",sans-serif;letter-spacing:.13em;border-radius:3px}.art-title{position:absolute;z-index:4;left:30px;right:25px;bottom:27px;color:#fff}.art-title small{display:block;font:10px \"DM Sans\",sans-serif;letter-spacing:.17em;color:#d8dfd2;margin-bottom:8px}.art-title strong{display:block;font-size:clamp(22px,3vw,36px);font-weight:600;line-height:1.2;letter-spacing:-.04em}.art-title span{display:block;color:#e0e3d9;font-size:11px;margin-top:8px}.art-index{position:absolute;z-index:4;right:22px;top:23px;color:#52604f;font:10px \"DM Sans\",sans-serif;letter-spacing:.14em}\n.hero-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:17px;margin-top:41px;padding-top:17px;border-top:1px solid var(--line)}.meta-label{display:block;font-size:9px;color:#899084;letter-spacing:.06em;margin-bottom:5px}.meta-value{display:block;color:#333a32;font-size:12px;font-weight:600}\n.intro-section{background:var(--sage-dark);color:#f2f1e9;padding:76px 0}.intro-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:9%;align-items:center}.section-kicker{font:10px \"DM Sans\",\"Noto Sans Thai\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--clay);font-weight:700}.intro-section .section-kicker{color:#d6b19c}.intro-title{font-size:clamp(34px,4.5vw,58px);font-weight:600;letter-spacing:-.05em;line-height:1.16;margin:12px 0}.intro-copy{color:#d0d8ce;font-size:14px;line-height:2}.intro-copy p{margin:0 0 22px}.intro-link{display:inline-flex;align-items:center;gap:11px;color:#f4d6c4;font-size:12px;font-weight:600;border-bottom:1px solid rgba(244,214,196,.55);padding-bottom:8px}\n.feature-links{padding:58px 0 70px;display:grid;grid-template-columns:1fr 1fr;gap:18px}.feature-link{padding:26px 27px;background:var(--paper);border:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:18px;border-radius:5px;transition:transform .2s,border-color .2s,box-shadow .2s}.feature-link:hover{transform:translateY(-3px);border-color:#aab8a4;box-shadow:0 10px 25px rgba(49,62,47,.08)}.feature-link small{display:block;font:9px \"DM Sans\",sans-serif;color:var(--clay);letter-spacing:.14em;font-weight:700}.feature-link strong{display:block;font-size:20px;font-weight:600;margin-top:6px}.feature-arrow{width:38px;height:38px;display:grid;place-items:center;background:var(--sage-pale);color:var(--sage-dark);border-radius:50%;flex:none}\n.credit-strip{background:#e7e9df;border-top:1px solid #d6dbcf;border-bottom:1px solid #d6dbcf;padding:19px 0}.credit-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.credit-cell{padding-left:14px;border-left:2px solid #9aaa91}.credit-cell small{display:block;color:#818a7c;font-size:9px;margin-bottom:5px}.credit-cell strong{display:block;font-size:12px;color:#333c32;font-weight:600}\n.page-hero{padding:76px 0 58px;background:#e4e9df;position:relative;overflow:hidden;border-bottom:1px solid #d4dbd0}.page-hero:after{content:\"\";position:absolute;right:7%;top:-95%;height:270%;width:35vw;border:1px solid rgba(101,119,100,.16);border-radius:50%;box-shadow:0 0 0 28px rgba(101,119,100,.035),0 0 0 60px rgba(101,119,100,.025)}.page-hero h1{font-size:clamp(42px,6.7vw,78px);font-weight:700;letter-spacing:-.065em;line-height:1.1;margin:14px 0}.page-hero .lead{max-width:720px;color:#687264;font-size:14px;line-height:1.9}.eyebrow{font:10px \"DM Sans\",sans-serif;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--sage)}\n.section{padding:70px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:25px;margin-bottom:29px}.section-title{font-size:clamp(30px,4vw,48px);font-weight:700;letter-spacing:-.055em;line-height:1.14;margin:8px 0 0}.muted{color:var(--muted)}\n.comic-grid{display:grid;grid-template-columns:.83fr 1.17fr;gap:7%;align-items:center;padding:65px 0 75px}.comic-art{height:465px;background:#d3dbcf;position:relative;overflow:hidden;border-radius:5px 58px 5px 5px;box-shadow:12px 12px 0 #c6d0c0}.comic-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(25,40,29,.72))}.comic-art .cover-top{position:absolute;z-index:2;left:22px;top:22px;padding:6px 9px;background:rgba(248,248,241,.82);color:#52604f;font:9px \"DM Sans\",sans-serif;letter-spacing:.13em}.comic-art .cover-word{position:absolute;z-index:3;left:25px;right:25px;bottom:26px;color:white;font-size:clamp(28px,4vw,48px);font-weight:700;letter-spacing:-.06em;line-height:1.08}.comic-info h2{font-size:clamp(32px,4vw,52px);font-weight:700;letter-spacing:-.06em;line-height:1.15;margin:12px 0 18px}.comic-info .desc{color:#697165;font-size:14px;line-height:2;max-width:640px}.comic-facts{display:flex;gap:24px;flex-wrap:wrap;margin:24px 0 29px;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.comic-facts .meta-value{font-size:12px}\n.episode-list{border-top:1px solid #cbd2c6}.episode-row{display:grid;grid-template-columns:66px 1fr auto;align-items:center;gap:18px;padding:20px 13px;border-bottom:1px solid #d9ded5;transition:background .2s,padding .2s}.episode-row:hover{background:#e9ede5;padding-left:19px}.episode-no{font:26px \"DM Sans\",sans-serif;color:var(--sage);font-weight:500}.episode-title{font-size:15px;font-weight:600}.episode-description{color:#7b8378;font-size:11px;margin-top:4px}.episode-open{display:flex;align-items:center;gap:10px;color:var(--sage-dark);font-size:11px;font-weight:700}.empty-state{border:1px dashed #bfc9bb;padding:50px 22px;text-align:center;color:#7c8578;background:rgba(255,255,255,.38);border-radius:5px}.empty-state strong{display:block;color:#313a31;font-size:17px;font-weight:600;margin:11px 0 5px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding:55px 0}.teaser-card{background:var(--paper);border:1px solid var(--line);border-radius:5px;overflow:hidden;transition:transform .25s,box-shadow .25s}.teaser-card:hover{transform:translateY(-3px);box-shadow:0 13px 26px rgba(45,58,44,.09)}.video-wrap{aspect-ratio:16/9;background:#17231a;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#c7d1c2;font:10px \"DM Sans\",sans-serif;letter-spacing:.15em}.teaser-content{padding:20px 22px}.teaser-content h3{font-size:18px;font-weight:600;margin-bottom:6px}.teaser-content p{font-size:12px;color:#757c71;margin:0;line-height:1.8}\n.reader-page{background:#f0efe8;min-height:100vh;padding-bottom:45px}.reader-head{padding:25px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}.reader-head h1{font-size:25px;font-weight:700;margin:4px 0}.reader-head .section-kicker{color:var(--sage)}.reader-head .muted{color:#7d847a}.reader-images{max-width:920px;margin:38px auto 65px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#fff;box-shadow:0 8px 22px rgba(33,42,31,.07)}.reader-empty{max-width:680px;margin:55px auto;text-align:center;padding:50px 24px;border:1px dashed #bfc9bb;color:#798174;border-radius:5px}\n.footer{border-top:1px solid var(--line);padding:27px 0;color:#7b8278;font-size:10px;letter-spacing:.05em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#f3f2eb;color:var(--ink)}.login-aside{background:#435a48;color:#f3f2eb;padding:52px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}.login-aside:before{content:\"\";position:absolute;width:650px;height:650px;border:1px solid rgba(237,242,229,.27);border-radius:50%;right:-48%;top:8%;box-shadow:0 0 0 35px rgba(237,242,229,.04),0 0 0 75px rgba(237,242,229,.03)}.login-aside h2{position:relative;z-index:1;font-size:clamp(48px,6vw,82px);line-height:1;letter-spacing:-.07em;margin:85px 0 20px}.login-aside h2 span{color:#dfb49c}.login-aside p{position:relative;z-index:1;color:#d4dfd2;font-size:13px}.login-aside .brand-mark{background:#e6eadd;color:#3e5142;box-shadow:none}.login-aside .brand span:last-child span{color:#cbd7c7}.login-aside small{position:relative;z-index:1;color:#c4d1c1}.login-card{width:min(100%,440px);margin:auto;padding:48px 42px}.login-card .brand{margin-bottom:54px}.login-card h1{font-size:33px;font-weight:700;letter-spacing:-.055em;margin:0 0 6px}.login-card p{color:#778073;font-size:13px;margin-bottom:28px}.login-card .home-label{color:var(--sage);font:10px \"DM Sans\",sans-serif;font-weight:700;letter-spacing:.16em;margin-bottom:11px}.field{display:flex;flex-direction:column;gap:8px;margin:0 0 17px}.field label{font-size:12px;color:#3f473e;font-weight:600}.field input,.field textarea,.field select{width:100%;background:#fbfaf6;color:#252a24;border:1px solid #cfd5ca;padding:12px 13px;outline:none;border-radius:5px}.field input:focus,.field textarea:focus,.field select:focus{border-color:#657764;box-shadow:0 0 0 3px rgba(101,119,100,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:11px;color:#7f877b}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:20px}.alert{padding:12px 14px;border:1px solid rgba(187,114,88,.35);background:rgba(187,114,88,.09);color:#8f543f;font-size:12px;margin:0 0 19px;border-radius:5px}.alert.success{border-color:rgba(81,130,93,.35);background:rgba(81,130,93,.09);color:#3f704b}\n.dash-shell{min-height:100vh;background:#f3f2eb;color:var(--ink)}.dash-top{height:70px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 30px;position:sticky;top:0;background:rgba(243,242,235,.96);backdrop-filter:blur(13px);z-index:4}.dash-body{display:grid;grid-template-columns:235px minmax(0,1fr);max-width:1500px;margin:auto;min-height:calc(100vh - 70px)}.dash-side{border-right:1px solid var(--line);padding:30px 18px;background:#e8ebe2}.dash-side .side-title{font-size:9px;color:#808a7d;letter-spacing:.16em;margin:0 12px 17px;font-weight:700}.dash-side a{display:flex;align-items:center;gap:12px;padding:11px 12px;color:#626d60;font-size:12px;font-weight:600;margin:4px 0;border:1px solid transparent;border-radius:5px}.dash-side a:hover,.dash-side a.active{color:#fff;background:var(--sage-dark);border-color:var(--sage-dark)}.dash-side a.active svg{color:#e4b59a}.dash-main{padding:40px clamp(22px,4.5vw,65px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:29px}.dash-title h1{font-size:31px;font-weight:700;letter-spacing:-.05em;margin:0}.dash-title p{font-size:12px;color:#788073;margin:5px 0 0}.dash-title .section-kicker{color:var(--sage)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-bottom:28px}.stat{padding:20px;border:1px solid #d8ded4;background:#e8ebe2;border-radius:5px}.stat span{display:block;color:#788073;font-size:10px}.stat strong{display:block;font-size:30px;font-weight:700;margin-top:6px;color:#313b31}.panel{border:1px solid #dbe0d7;background:#fbfaf6;padding:23px;margin-bottom:20px;border-radius:5px;box-shadow:0 5px 17px rgba(54,67,51,.035)}.panel h2{font-size:17px;font-weight:700;margin:0 0 5px}.panel .panel-sub{color:#7d8479;font-size:11px;margin:0 0 20px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:17px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:600}.content-row small{display:block;color:#7d8479;margin-top:4px;font-size:10px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#465144;border:1px solid #bdc8b8;padding:8px 12px;font-size:10px;font-weight:600;cursor:pointer;border-radius:5px}.btn-secondary:hover{background:var(--sage-dark);color:white;border-color:var(--sage-dark)}.btn-danger{color:#99563f;border-color:rgba(187,114,88,.42)}.btn-danger:hover{background:#a65f48;color:#fff}.status-pill{font-size:9px;letter-spacing:.04em;padding:4px 8px;border:1px solid #cad3c5;color:#667360;border-radius:20px}.status-pill.live{border-color:#a9c8ad;color:#4c8054}.item-form{border-top:1px solid var(--line);padding:21px 0}.item-form h3{font-size:14px;font-weight:600;margin:0 0 16px}.checkline{display:flex;align-items:center;gap:8px;color:#596454;font-size:11px;font-weight:500}.checkline input{accent-color:var(--sage)}.dash-footnote{color:#858d80;font-size:10px;margin-top:26px}\n@media(max-width:950px){.calm-hero{gap:3%;min-height:620px}.hero-art{height:500px}.hero-title{font-size:clamp(52px,6.5vw,72px)}.comic-grid{gap:4%}.dash-body{grid-template-columns:200px minmax(0,1fr)}}\n@media(max-width:700px){.wrap{width:min(calc(100% - 34px),var(--max))}.topbar{height:65px;padding:0 16px}.brand{font-size:10px;gap:9px}.brand-mark{width:31px;height:31px;font-size:17px}.navlinks{display:none}.nav-cta{font-size:10px;gap:8px}.nav-cta .nav-index{width:31px;height:31px}.calm-hero{display:flex;flex-direction:column;gap:0;min-height:0;padding:18px 0 33px;align-items:stretch}.hero-art{order:0;width:100%;height:310px;border-radius:4px 42px 4px 4px}.hero-copy{order:1;padding:30px 1px 5px}.hero-eyebrow{font-size:8px}.hero-small{font-size:9px;margin-top:20px}.hero-title{font-size:clamp(54px,14vw,72px);margin:9px 0 14px}.hero-intro{font-size:12px;line-height:1.9}.hero-actions{margin-top:22px;gap:14px}.btn-primary{font-size:11px;padding:11px 13px;gap:9px}.text-link{font-size:10px}.hero-meta{margin-top:27px;padding-top:13px;gap:10px}.meta-label{font-size:7px}.meta-value{font-size:10px}.art-note{left:14px;top:14px;font-size:7px}.art-index{right:13px;top:14px;font-size:7px}.art-title{left:17px;bottom:18px}.art-title small{font-size:7px}.art-title strong{font-size:20px}.art-title span{font-size:9px}.intro-section{padding:49px 0}.intro-grid{grid-template-columns:1fr;gap:12px}.intro-title{font-size:39px}.intro-copy{font-size:12px}.feature-links{grid-template-columns:1fr;padding:35px 0 45px;gap:11px}.feature-link{padding:20px 18px}.feature-link strong{font-size:18px}.credit-strip{padding:14px 0}.credit-grid{gap:8px}.credit-cell{padding-left:8px}.credit-cell small{font-size:7px}.credit-cell strong{font-size:10px}.page-hero{padding:47px 0 36px}.page-hero h1{font-size:43px}.page-hero .lead{font-size:12px}.page-hero:after{width:72vw;right:-25%;top:-55%}.section{padding:49px 0}.section-title{font-size:35px}.comic-grid{grid-template-columns:1fr;gap:27px;padding:35px 0 49px}.comic-art{height:315px;min-height:0;border-radius:4px 42px 4px 4px;box-shadow:8px 8px 0 #c6d0c0}.comic-art .cover-word{font-size:33px;left:18px;bottom:20px}.comic-art .cover-top{left:16px;top:16px;font-size:8px}.comic-info h2{font-size:35px}.comic-info .desc{font-size:12px}.comic-facts{gap:14px;margin:19px 0 23px;padding:15px 0}.comic-facts .meta-value{font-size:10px}.action-button{font-size:11px;padding:11px 14px}.episode-row{grid-template-columns:36px 1fr auto;gap:9px;padding:15px 2px}.episode-no{font-size:19px}.episode-title{font-size:13px}.episode-description{font-size:10px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:30px 0}.teaser-content{padding:16px}.teaser-content h3{font-size:17px}.reader-head{align-items:flex-start;flex-direction:column;padding:20px 0}.reader-head h1{font-size:22px}.reader-images{margin:20px auto 40px;padding:0}.footer-inner{flex-direction:column;gap:6px}.login-screen{grid-template-columns:1fr}.login-aside{display:none}.login-card{width:100%;padding:35px 22px}.login-card .brand{margin-bottom:44px}.dash-top{padding:0 13px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:4px;border-right:0;border-bottom:1px solid var(--line);padding:7px 8px;position:sticky;top:65px;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:8px 9px;margin:0;font-size:10px}.dash-main{padding:23px 12px}.dash-title h1{font-size:25px}.stats{gap:7px}.stat{padding:10px}.stat strong{font-size:22px}.stat span{font-size:8px}.panel{padding:14px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function landscapeArtwork() { return "<svg class=\"landscape-art\" viewBox=\"0 0 900 680\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<defs>\n <linearGradient id=\"sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#aebeb0\"/><stop offset=\".62\" stop-color=\"#d6d9c9\"/><stop offset=\"1\" stop-color=\"#e2d9c6\"/></linearGradient>\n <linearGradient id=\"hill1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#71866f\"/><stop offset=\"1\" stop-color=\"#3e5648\"/></linearGradient>\n <linearGradient id=\"hill2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a1a98e\"/><stop offset=\"1\" stop-color=\"#677b63\"/></linearGradient>\n <linearGradient id=\"clay\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c78565\"/><stop offset=\"1\" stop-color=\"#925b4b\"/></linearGradient>\n <filter id=\"soft\"><feGaussianBlur stdDeviation=\"18\"/></filter>\n</defs>\n<rect width=\"900\" height=\"680\" fill=\"url(#sky)\"/>\n<circle cx=\"686\" cy=\"162\" r=\"97\" fill=\"#d6a47d\" opacity=\".8\"/>\n<circle cx=\"686\" cy=\"162\" r=\"123\" fill=\"#d6a47d\" opacity=\".16\"/>\n<path d=\"M0 300C116 226 211 241 316 288s220 62 330-2 157-71 254-42v436H0Z\" fill=\"#bec8b4\"/>\n<path d=\"M0 391C118 304 214 334 316 380s226 49 335-17 160-65 249-33v350H0Z\" fill=\"url(#hill2)\"/>\n<path d=\"M0 459c115-92 220-76 330-18s218 67 325-2 160-62 245-30v271H0Z\" fill=\"url(#hill1)\"/>\n<path d=\"M0 534c136-70 237-50 335 3s222 55 326-2 158-41 239-12v157H0Z\" fill=\"#344d41\"/>\n<path d=\"M0 603c141-55 234-32 355 4s212 34 310-3 160-24 235-1v77H0Z\" fill=\"#273d34\"/>\n<g fill=\"#f0e9d9\" opacity=\".75\">\n <path d=\"M98 368v-97h22v97zM93 275l16-42 17 42zM150 378v-59h16v59zM146 322l12-28 12 28z\"/>\n <path d=\"M764 340V238h22v102zM759 242l16-44 16 44zM814 345v-68h17v68zM810 279l12-32 13 32z\"/>\n</g>\n<g transform=\"translate(405 196)\">\n <path d=\"M0 295V115h40V295zM-8 119L20 59l28 60z\" fill=\"#485e4e\"/>\n <path d=\"M66 295V75h45V295zM59 79l30-68 30 68z\" fill=\"#394f43\"/>\n <path d=\"M134 295V131h37V295zM127 134l26-58 25 58z\" fill=\"#536954\"/>\n <path d=\"M-12 294h195v35H-12z\" fill=\"#354b3d\"/>\n <g fill=\"#d7b48c\"><path d=\"M14 178h9v27h-9zM80 139h12v30H80zM147 188h10v25h-10zM80 225h12v30H80z\"/></g>\n <path d=\"M-15 116l35-66 35 66M54 75L89 0l35 75M119 131l33-63 33 63\" fill=\"none\" stroke=\"#e8ddc8\" stroke-width=\"3\" opacity=\".8\"/>\n</g>\n<path d=\"M0 485c95-26 149 1 227 56s142 74 219 60 153-80 231-84 144 34 223 7\" fill=\"none\" stroke=\"#d9d7c5\" stroke-width=\"3\" opacity=\".45\"/>\n<path d=\"M0 510c111-24 167 28 241 74s142 53 207 40 151-75 225-79 147 30 227 1\" fill=\"none\" stroke=\"#d9d7c5\" stroke-width=\"1.5\" opacity=\".4\"/>\n<g fill=\"none\" stroke=\"#f2e8d6\" stroke-width=\"1\" opacity=\".55\">\n <path d=\"M60 90c110 30 186 24 279-7s177-38 267-8 154 38 240 9\"/>\n <path d=\"M35 120c100 24 194 21 293-10s178-31 265-2 161 32 276 6\"/>\n</g>\n<g fill=\"#f2e8d6\" opacity=\".66\"><circle cx=\"136\" cy=\"161\" r=\"2\"/><circle cx=\"224\" cy=\"111\" r=\"2\"/><circle cx=\"340\" cy=\"154\" r=\"1.5\"/><circle cx=\"544\" cy=\"88\" r=\"2\"/><circle cx=\"810\" cy=\"160\" r=\"1.5\"/></g>\n<path d=\"M0 0h900v680H0z\" fill=\"none\" stroke=\"#f7f4ea\" stroke-opacity=\".22\" stroke-width=\"22\"/>\n</svg>"; }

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
 const nav='<header class="topbar"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>ILLUSTRATED STORY ARCHIVE</span></span></a><nav class="navlinks"><a class="'+(active==="teaser"?"active":"")+'" href="/teaser">TEASER</a><a class="'+(active==="comic"||active==="reader"?"active":"")+'" href="/comic">THE STORY</a><a href="/comic#episodes">EPISODES</a></nav><div><a class="nav-cta" href="/comic"><span>อ่านคอมมิค</span><span class="nav-index">'+icon("arrow",15)+'</span></a></div></header>';
 const footer='<footer class="footer"><div class="wrap footer-inner"><span>© COMIC PRESENTATION / '+escapeHtml(DEFAULT_SETTINGS.penName)+'</span><span>AN ILLUSTRATED STORY ARCHIVE</span></div></footer>';
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f3f2eb"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>'+escapeHtml(title)+' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=calm-editorial-20261207"></head><body>'+nav+content+footer+'</body></html>';
}

function renderHome(s) {
 const content='<main><section class="wrap calm-hero"><div class="hero-copy"><div class="hero-eyebrow">AN ORIGINAL COMIC PRESENTATION</div><div class="hero-small">ISSUE 001 / CENTRAL EUROPE · 1484</div><h1 class="hero-title">ส่งงาน<span>คอมมิค</span></h1><p class="hero-intro">'+escapeHtml(s.homeIntro)+'</p><div class="hero-actions"><a class="btn-primary" href="/comic">Click เพื่ออ่านคอมมิคได้เลยค่ะ '+icon("arrow",16)+'</a><a class="text-link" href="/teaser">'+icon("play",14)+' รับชม Teaser</a></div><div class="hero-meta"><div><span class="meta-label">จัดทำโดย</span><span class="meta-value">'+escapeHtml(s.authorName)+'</span></div><div><span class="meta-label">นามปากกา</span><span class="meta-value">'+escapeHtml(s.penName)+'</span></div><div><span class="meta-label">นำเสนอ</span><span class="meta-value">'+escapeHtml(s.teacherName)+'</span></div></div></div><div class="hero-art"><span class="art-note">THE STORY / 1484</span><span class="art-index">ARCHIVE 001</span>'+landscapeArtwork()+'<div class="art-title"><small>'+escapeHtml(s.comicTag)+'</small><strong>'+escapeHtml(s.comicTitle)+'</strong><span>'+escapeHtml(s.comicTimeline)+'</span></div></div></section><section class="intro-section"><div class="wrap intro-grid"><div><span class="section-kicker">THE STORY BEHIND</span><h2 class="intro-title">ประวัติศาสตร์<br>อีกด้านที่ไม่เคยถูกเล่า</h2></div><div class="intro-copy"><p>'+escapeHtml(s.comicDescription)+'</p><a class="intro-link" href="/comic">เข้าสู่หน้าคอมมิค '+icon("arrow",16)+'</a></div></div></section><section class="wrap feature-links"><a class="feature-link" href="/teaser"><div><small>01 / FIRST LOOK</small><strong>'+escapeHtml(s.teaserTitle)+'</strong></div><span class="feature-arrow">'+icon("arrow",17)+'</span></a><a class="feature-link" href="/comic"><div><small>02 / READING ROOM</small><strong>เลือกอ่านตอนคอมมิค</strong></div><span class="feature-arrow">'+icon("arrow",17)+'</span></a></section><section class="credit-strip"><div class="wrap credit-grid"><div class="credit-cell"><small>จัดทำโดย</small><strong>'+escapeHtml(s.authorName)+'</strong></div><div class="credit-cell"><small>นามปากกา</small><strong>'+escapeHtml(s.penName)+'</strong></div><div class="credit-cell"><small>นำเสนอ</small><strong>'+escapeHtml(s.teacherName)+'</strong></div></div></section></main>';
 return shell("ส่งงานคอมมิค","",content);
}
function renderComic(settings, episodes) {
 const rows=episodes.length?episodes.map(function(ep,index){return '<a class="episode-row" href="/read/'+encodeURIComponent(ep.slug)+'"><span class="episode-no">'+String(index+1).padStart(2,"0")+'</span><span><span class="episode-title">'+escapeHtml(ep.title)+'</span><span class="episode-description">'+escapeHtml(ep.description||"อ่านเรื่องราวในตอนนี้")+'</span></span><span class="episode-open">อ่านตอนนี้ '+icon("arrow",17)+'</span></a>';}).join(""):'<div class="empty-state">'+icon("book",27)+'<strong>ยังไม่มีตอนที่เผยแพร่</strong><span>ตอนใหม่จะปรากฏที่นี่เมื่อพร้อมให้อ่าน</span></div>';
 const content='<main><section class="page-hero"><div class="wrap"><div class="eyebrow">THE STORY / ISSUE 001</div><h1>'+escapeHtml(settings.comicTitle)+'</h1><p class="lead">'+escapeHtml(settings.comicTag)+' · '+escapeHtml(settings.comicTimeline)+'</p></div></section><section class="wrap comic-grid"><div class="comic-art"><span class="cover-top">THE ORIGINAL STORY / 1484</span>'+landscapeArtwork()+'<div class="cover-word">'+escapeHtml(settings.comicTitle)+'</div></div><div class="comic-info"><span class="section-kicker">ABOUT THIS COMIC</span><h2>'+escapeHtml(settings.comicTitle)+'</h2><p class="desc">'+escapeHtml(settings.comicDescription)+'</p><div class="comic-facts"><div><span class="meta-label">FORMAT</span><span class="meta-value">'+escapeHtml(settings.comicTag)+'</span></div><div><span class="meta-label">SETTING</span><span class="meta-value">'+escapeHtml(settings.comicTimeline)+'</span></div><div><span class="meta-label">EPISODES</span><span class="meta-value">'+episodes.length+' ตอนที่เผยแพร่</span></div></div><a class="btn-primary" href="#episodes">เลือกอ่านตอน '+icon("arrow",17)+'</a></div></section><section class="section" id="episodes"><div class="wrap"><div class="section-head"><div><span class="section-kicker">READING ORDER / 001</span><h2 class="section-title">รายการตอน</h2></div><span class="muted">'+episodes.length+' EPISODES</span></div><div class="episode-list">'+rows+'</div></div></section></main>';
 return shell(settings.comicTitle,"comic",content);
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
 const cards=teasers.length?teasers.map(function(item){return '<article class="teaser-card"><div class="video-wrap">'+videoMarkup(item.media_url,item.poster_url)+'</div><div class="teaser-content"><h3>'+escapeHtml(item.title)+'</h3><p>'+escapeHtml(item.description)+'</p></div></article>';}).join(""):'<div class="empty-state" style="grid-column:1/-1">'+icon("film",28)+'<strong>ยังไม่มี Teaser</strong><span>ตัวอย่างวิดีโอจะปรากฏที่นี่เมื่อมีการเพิ่มจากระบบหลังบ้าน</span></div>';
 return shell("Teaser","teaser",'<main><section class="page-hero"><div class="wrap"><div class="eyebrow">MOTION / FIRST LOOK</div><h1>'+escapeHtml(settings.teaserTitle)+'</h1><p class="lead">'+escapeHtml(settings.teaserDescription)+'</p></div></section><section class="wrap teaser-list">'+cards+'</section><section class="section"><div class="wrap"><a class="btn-primary" href="/comic">เข้าสู่หน้าคอมมิค '+icon("arrow",17)+'</a></div></section></main>');
}
function safeJson(value, fallback) { try { return JSON.parse(value); } catch (e) { return fallback; } }
function renderReader(settings, episode, episodes) {
 const pages=safeJson(episode.pages_json,[]);
 const images=pages.length?pages.map(function(page,index){const src=typeof page==="string"?page:page.url;if(!src)return "";return '<img src="'+escapeHtml(src)+'" alt="'+escapeHtml(episode.title)+' — หน้า '+(index+1)+'" loading="'+(index<2?"eager":"lazy")+'">';}).join(""):'<div class="reader-empty"><strong>ตอนนี้ยังไม่มีภาพคอมมิค</strong><p>ภาพคอมมิคจะปรากฏที่นี่เมื่ออัปโหลดจากระบบหลังบ้าน</p></div>';
 const index=episodes.findIndex(function(ep){return ep.id===episode.id;});
 const prev=index>0?'<a class="text-link" href="/read/'+encodeURIComponent(episodes[index-1].slug)+'">← ตอนก่อนหน้า</a>':'<span class="muted">ตอนก่อนหน้า</span>';
 const next=index>=0&&index<episodes.length-1?'<a class="text-link" href="/read/'+encodeURIComponent(episodes[index+1].slug)+'">ตอนถัดไป →</a>':'<span class="muted">ตอนถัดไป</span>';
 const content='<main class="reader-page"><div class="wrap reader-head"><div><span class="section-kicker">'+escapeHtml(settings.comicTitle)+'</span><h1>'+escapeHtml(episode.title)+'</h1><span class="muted" style="font-size:12px">'+escapeHtml(episode.description||"")+'</span></div><a class="text-link" href="/comic">'+icon("book",16)+' กลับหน้ารวมตอน</a></div><div class="reader-images">'+images+'</div><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;padding-bottom:50px">'+prev+next+'</div></main>';
 return shell(episode.title,"reader",content);
}
function renderLogin(error) {
 const message=error?'<div class="alert">รหัสเข้าใช้งานไม่ถูกต้อง หรือมีการลองหลายครั้งเกินกำหนด</div>':"";
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f3f2eb"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=calm-editorial-20261207"></head><body><main class="login-screen"><section class="login-aside"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>EDITORIAL WORKSPACE</span></span></a><div><div class="home-label">PRIVATE AREA / ADMIN 01</div><h2>จัดการ<br><span>คอมมิค.</span></h2><p>พื้นที่สำหรับดูแลเรื่องราวและตอนต่าง ๆ</p></div><small style="font-size:10px;letter-spacing:.12em">© COMIC PRESENTATION</small></section><section class="login-card"><div class="home-label">WELCOME BACK</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>'+message+'<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ '+icon("arrow",17)+'</button></form><div style="margin-top:24px"><a class="text-link" href="/">'+icon("arrow",14)+' กลับหน้าเว็บไซต์</a></div></section></main></body></html>';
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
      return '<form class="item-form" method="post" action="/api/admin/teasers/update" enctype="multipart/form-data"><input type="hidden" name="id" value="' + t.id + '"><h3>' + escapeHtml(t.title) + '</h3><div class="form-grid">' + field("ชื่อ Teaser", "title", t.title) + field("ลำดับ", "sort_order", t.sort_order, false, "number") + field("ลิงก์วิดีโอ (หรือ URL สื่อ)", "media_url", t.media_url, true, "url") + field("ลิงก์ภาพปก (ไม่บังคับ)", "poster_url", t.poster_url, true, "url") + '<div class="field full"><label>คำอธิบาย</label><textarea name="description">' + escapeHtml(t.description) + '</textarea></div><div class="field full"><label>เปลี่ยนไฟล์วิดีโอ (ไม่บังคับ)</label><input type="file" name="media_file" accept="video/mp4,video/webm"><small>รองรับ MP4 / WebM ไม่เกิน 100 MB</small></div><label class="checkline"><input type="checkbox" name="published" value="1" ' + (t.published ? "checked" : "") + '> เผยแพร่บนเว็บไซต์</label></div><div class="form-actions"><button class="btn-secondary" type="submit">บันทึกการแก้ไข</button></div></form><form method="post" action="/api/admin/teasers/delete"><input type="hidden" name="id" value="' + t.id + '"><button class="btn-danger" type="submit">' + icon("trash", 14) + ' ลบ Teaser</button></form>';
    }).join("") : '<div class="empty-state">' + icon("film", 26) + '<strong>ยังไม่มี Teaser</strong><span>เพิ่มคลิปตัวอย่างได้จากแบบฟอร์มด้านล่าง</span></div>';
    panel = '<section class="panel"><h2>เพิ่ม Teaser ใหม่</h2><p class="panel-sub">ใส่ลิงก์วิดีโอหรืออัปโหลดไฟล์วิดีโอได้</p><form method="post" action="/api/admin/teasers/create" enctype="multipart/form-data"><div class="form-grid">' + field("ชื่อ Teaser", "title", "") + field("ลำดับ", "sort_order", teasers.length + 1, false, "number") + field("ลิงก์วิดีโอ (ถ้ามี)", "media_url", "", true, "url") + '<div class="field full"><label for="media_file">อัปโหลดวิดีโอ (ไม่บังคับ)</label><input id="media_file" type="file" name="media_file" accept="video/mp4,video/webm"><small>รองรับ MP4 / WebM ไม่เกิน 100 MB</small></div><div class="field full"><label for="teaser_desc">คำอธิบาย</label><textarea id="teaser_desc" name="description"></textarea></div><div class="field full"><label for="poster_url">ลิงก์ภาพปก (ไม่บังคับ)</label><input id="poster_url" name="poster_url" type="url"></div></div><label class="checkline"><input type="checkbox" name="published" value="1" checked> เผยแพร่ทันที</label><div class="form-actions"><button class="btn-primary" type="submit">' + icon("plus", 16) + ' เพิ่ม Teaser</button></div></form></section><section class="panel"><h2>Teaser ที่มีอยู่</h2><p class="panel-sub">แก้ไขหรือลบคลิปที่เคยเพิ่มไว้</p>' + list + '</section>';
  } else {
    heading = "จัดการตอนคอมมิค"; subheading = "เพิ่มตอน อัปโหลดภาพหน้าอ่าน และกำหนดลำดับการแสดงผล";
    const list = episodes.length ? episodes.map(function (ep) {
      const pages = safeJson(ep.pages_json, []);
      return '<form class="item-form" method="post" action="/api/admin/episodes/update" enctype="multipart/form-data"><input type="hidden" name="id" value="' + ep.id + '"><h3>' + escapeHtml(ep.title) + ' <span class="status-pill ' + (ep.status === "published" ? "live" : "") + '">' + (ep.status === "published" ? "เผยแพร่" : "ฉบับร่าง") + '</span></h3><div class="form-grid">' + field("ชื่อตอน", "title", ep.title) + field("Slug (URL)", "slug", ep.slug) + field("ลำดับตอน", "sort_order", ep.sort_order, false, "number") + '<div class="field"><label for="status-' + ep.id + '">สถานะ</label><select id="status-' + ep.id + '" name="status"><option value="draft" ' + (ep.status !== "published" ? "selected" : "") + '>ฉบับร่าง</option><option value="published" ' + (ep.status === "published" ? "selected" : "") + '>เผยแพร่</option></select></div><div class="field full"><label>คำอธิบายตอน</label><textarea name="description">' + escapeHtml(ep.description) + '</textarea></div><div class="field full"><label>อัปโหลดภาพหน้าอ่านเพิ่มเติม (เลือกไฟล์ใหม่เพื่อแทนที่ชุดภาพเดิม)</label><input type="file" name="pages" multiple accept="image/jpeg,image/png,image/webp"><small>มีภาพแล้ว ' + pages.length + ' หน้า · รองรับ JPG / PNG / WebP ภาพละไม่เกิน 25 MB</small></div></div><div class="form-actions"><button class="btn-secondary" type="submit">บันทึกตอนนี้</button><a class="text-link" href="/read/' + encodeURIComponent(ep.slug) + '" target="_blank">ดูหน้าอ่าน ' + icon("external", 14) + '</a></div></form><form method="post" action="/api/admin/episodes/delete"><input type="hidden" name="id" value="' + ep.id + '"><button class="btn-danger" type="submit">' + icon("trash", 14) + ' ลบตอน</button></form>';
    }).join("") : '<div class="empty-state">' + icon("book", 26) + '<strong>ยังไม่มีตอนคอมมิค</strong><span>เริ่มเพิ่มตอนแรกได้จากแบบฟอร์มด้านล่าง</span></div>';
    panel = '<section class="panel"><h2>เพิ่มตอนใหม่</h2><p class="panel-sub">กำหนดชื่อและอัปโหลดภาพคอมมิคที่จะเรียงต่อกันในหน้าอ่าน</p><form method="post" action="/api/admin/episodes/create" enctype="multipart/form-data"><div class="form-grid">' + field("ชื่อตอน", "title", "") + field("Slug (ภาษาอังกฤษ ใช้ใน URL)", "slug", "") + field("ลำดับตอน", "sort_order", episodes.length + 1, false, "number") + '<div class="field"><label for="new_status">สถานะ</label><select id="new_status" name="status"><option value="draft">ฉบับร่าง</option><option value="published">เผยแพร่</option></select></div><div class="field full"><label for="new_description">คำอธิบายตอน</label><textarea id="new_description" name="description"></textarea></div><div class="field full"><label for="new_pages">ภาพคอมมิค (เลือกได้หลายภาพ)</label><input id="new_pages" type="file" name="pages" multiple accept="image/jpeg,image/png,image/webp" required><small>ภาพจะแสดงเรียงตามลำดับที่เลือก รองรับ JPG / PNG / WebP ภาพละไม่เกิน 25 MB</small></div></div><div class="form-actions"><button class="btn-primary" type="submit">' + icon("plus", 16) + ' สร้างตอนคอมมิค</button></div></form></section><section class="panel"><h2>ตอนทั้งหมด</h2><p class="panel-sub">แก้ไขข้อมูล จัดลำดับ หรือจัดการสถานะการเผยแพร่</p>' + list + '</section>';
  }
  const flash = query && query.get("saved") ? '<div class="alert success">บันทึกข้อมูลเรียบร้อยแล้ว</div>' : query && query.get("error") ? '<div class="alert">ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบข้อมูลและไฟล์ที่อัปโหลด</div>' : "";
  const content = '<div class="dash-shell"><header class="dash-top"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">ADMIN WORKSPACE</span></span></a><div class="row-actions"><a class="btn-secondary" href="/" target="_blank">ดูเว็บไซต์ ' + icon("external", 13) + '</a><form method="post" action="/api/auth/logout"><button class="btn-secondary" type="submit">ออกจากระบบ</button></form></div></header><div class="dash-body"><aside class="dash-side"><div class="side-title">WORKSPACE</div>' + side + '</aside><main class="dash-main"><div class="dash-title"><div><span class="section-kicker">COMIC MANAGEMENT</span><h1>' + heading + '</h1><p>' + subheading + '</p></div></div>' + flash + panel + '<p class="dash-footnote">COMIC ADMINISTRATION · การเปลี่ยนแปลงจะบันทึกลงฐานข้อมูลทันที</p></main></div></div>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=calm-editorial-20261207"></head><body>' + content + '</body></html>';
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