const DEFAULT_SETTINGS = {
  authorName: "คิมมี่ซมโตย",
  penName: "คิมมี่กินแกลบ / zxch",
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
  const css = \`
:root{color-scheme:dark;--bg:#101116;--panel:#181a21;--line:rgba(255,255,255,.1);--muted:#a3a2a5;--text:#f1eee9;--red:#a93635;--red2:#d24a45;--gold:#c4a16b;--max:1240px}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:"Anuphan","IBM Plex Sans Thai","Noto Sans Thai",sans-serif;font-size:15px;line-height:1.65;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#a93635;color:white}.wrap{width:min(calc(100% - 48px),var(--max));margin:auto}
.topbar{height:82px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:24px}.brand{display:flex;align-items:center;gap:12px;font-size:12px;letter-spacing:.2em;font-weight:700}.brand-mark{width:36px;height:36px;border:1px solid rgba(255,255,255,.45);display:grid;place-items:center;font-family:Georgia,serif;font-size:22px;font-weight:400}.navlinks{display:flex;align-items:center;gap:34px;color:#b7b5b5;font-size:13px;letter-spacing:.09em}.navlinks a:hover,.navlinks a.active{color:white}.nav-cta{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(255,255,255,.22);padding:10px 16px;font-size:12px;transition:.2s}.nav-cta:hover{background:#fff;color:#111}
.hero{min-height:680px;display:grid;grid-template-columns:1.02fr .98fr;align-items:center;gap:6vw;padding:76px 0 86px;position:relative}.hero:before{content:"";position:absolute;width:55vw;height:55vw;max-height:650px;max-width:650px;right:2%;top:5%;background:radial-gradient(ellipse at 60% 40%,rgba(154,54,48,.25),transparent 62%),radial-gradient(ellipse at 30% 70%,rgba(84,89,111,.18),transparent 55%);filter:blur(8px);pointer-events:none}.eyebrow{font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:12px}.eyebrow:before{content:"";width:28px;height:1px;background:var(--gold)}h1,h2,h3,p{margin-top:0}.hero h1{font-size:clamp(54px,8vw,106px);letter-spacing:-.055em;line-height:1.03;font-weight:500;margin:28px 0 24px}.hero h1 span{color:#b7b1a9}.hero-copy{max-width:490px;color:#aaa8a8;font-size:16px;line-height:1.9}.hero-meta{margin-top:46px;padding-top:22px;border-top:1px solid var(--line);display:flex;gap:42px;flex-wrap:wrap}.meta-label{display:block;font-size:10px;letter-spacing:.16em;color:#77777d;text-transform:uppercase;margin-bottom:7px}.meta-value{font-size:14px;color:#e2ded8}.hero-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-top:42px}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:14px;background:var(--red);color:white;padding:16px 22px;border:1px solid var(--red);font-size:14px;transition:.25s;cursor:pointer}.btn-primary:hover{background:var(--red2);transform:translateY(-2px)}.text-link{display:inline-flex;align-items:center;gap:10px;color:#c7c3bd;font-size:13px}.hero-art{position:relative;min-height:500px;display:flex;align-items:center;justify-content:center}.art-frame{position:relative;width:min(100%,470px);height:510px;overflow:hidden;border:1px solid rgba(255,255,255,.16);background:linear-gradient(155deg,rgba(20,24,35,.2),rgba(8,9,12,.95)),radial-gradient(ellipse at 50% 65%,rgba(168,65,39,.85),transparent 36%),radial-gradient(ellipse at 48% 28%,rgba(91,103,127,.8),transparent 47%),linear-gradient(130deg,#252b3a,#0c0d12 75%);box-shadow:0 28px 80px rgba(0,0,0,.4)}.art-frame:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,transparent 0 25px,rgba(255,255,255,.018) 26px 27px),linear-gradient(0deg,rgba(4,5,8,.92),transparent 54%)}.art-frame:after{content:"";position:absolute;left:-10%;right:-10%;bottom:15%;height:28%;background:linear-gradient(180deg,transparent,#08090d 68%);clip-path:polygon(0 100%,0 60%,6% 60%,9% 35%,12% 62%,17% 48%,20% 75%,24% 28%,29% 59%,32% 20%,37% 65%,42% 39%,47% 73%,52% 18%,57% 62%,61% 36%,65% 67%,70% 23%,76% 65%,81% 40%,86% 68%,91% 22%,96% 62%,100% 55%,100% 100%)}.art-index{position:absolute;top:24px;left:26px;font-size:10px;letter-spacing:.2em;color:rgba(255,255,255,.75);z-index:2}.art-title{position:absolute;left:28px;right:25px;bottom:35px;z-index:2}.art-title small{font-size:10px;letter-spacing:.22em;color:#d7b58a}.art-title strong{display:block;font-size:clamp(28px,4vw,48px);line-height:1.1;font-weight:500;letter-spacing:-.04em;margin-top:12px}.art-title span{display:block;margin-top:15px;color:#bbb8b3;font-size:12px;letter-spacing:.08em}.art-vertical{position:absolute;right:-33px;top:65px;writing-mode:vertical-rl;color:rgba(255,255,255,.46);font-size:10px;letter-spacing:.28em}.hero-stamp{position:absolute;top:30px;right:-22px;width:94px;height:94px;border:1px solid rgba(196,161,107,.7);border-radius:50%;display:grid;place-items:center;color:var(--gold);font-size:10px;letter-spacing:.15em;text-align:center;transform:rotate(13deg);background:rgba(16,17,22,.7)}
.section{padding:76px 0;border-top:1px solid var(--line)}.section-head{display:flex;justify-content:space-between;align-items:end;gap:25px;margin-bottom:32px}.section-kicker{font-size:10px;letter-spacing:.22em;color:var(--gold);text-transform:uppercase}.section-title{font-size:clamp(30px,4vw,48px);font-weight:500;letter-spacing:-.04em;margin:8px 0 0}.muted{color:var(--muted)}.intro-strip{display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:45px 0}.intro-strip p{max-width:520px;color:#aaa8a8;line-height:1.9}.line-cta{display:inline-flex;align-items:center;gap:12px;border-bottom:1px solid rgba(255,255,255,.35);padding-bottom:9px;font-size:13px}
.page-hero{padding:84px 0 62px;position:relative;border-bottom:1px solid var(--line);overflow:hidden}.page-hero:after{content:"";position:absolute;right:0;top:-100px;width:50%;height:420px;background:radial-gradient(ellipse,rgba(155,52,45,.16),transparent 67%);pointer-events:none}.page-hero h1{font-size:clamp(42px,7vw,78px);font-weight:500;letter-spacing:-.05em;line-height:1.15;margin:18px 0}.page-hero .lead{max-width:720px;color:#aaa8a8;font-size:16px;line-height:1.9}.detail-grid{display:grid;grid-template-columns:.82fr 1.18fr;gap:7vw;padding:66px 0 82px}.detail-cover{min-height:440px;border:1px solid var(--line);background:linear-gradient(160deg,rgba(26,33,47,.3),rgba(5,6,10,.9)),radial-gradient(ellipse at 45% 40%,rgba(174,73,46,.6),transparent 42%),linear-gradient(140deg,#242b39,#101116 72%);position:relative;overflow:hidden}.detail-cover .cover-word{position:absolute;left:26px;right:24px;bottom:28px;font-size:clamp(28px,4vw,49px);line-height:1.05;letter-spacing:-.04em}.detail-cover .cover-top{position:absolute;top:23px;left:25px;color:var(--gold);font-size:10px;letter-spacing:.2em}.detail-info{align-self:center}.detail-info h2{font-size:clamp(32px,4vw,52px);line-height:1.18;font-weight:500;letter-spacing:-.04em;margin:14px 0 22px}.detail-info .desc{color:#aaa8a8;line-height:1.95;max-width:640px}.detail-facts{display:flex;gap:34px;flex-wrap:wrap;margin:28px 0 32px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.episode-list{border-top:1px solid var(--line)}.episode-row{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:20px;padding:22px 16px;border-bottom:1px solid var(--line);transition:background .2s}.episode-row:hover{background:rgba(255,255,255,.035)}.episode-no{font-family:Georgia,serif;font-size:26px;color:#8f8d8d}.episode-title{font-size:17px;font-weight:500}.episode-description{color:#85838a;font-size:12px;margin-top:4px}.episode-open{display:flex;align-items:center;gap:10px;color:#c6bdb1;font-size:12px}.empty-state{border:1px dashed rgba(255,255,255,.18);padding:52px 24px;text-align:center;color:#9b9999}.empty-state strong{display:block;color:#e8e3dd;font-size:18px;font-weight:500;margin:12px 0 6px}
.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;padding:58px 0}.teaser-card{border:1px solid var(--line);background:#15171d}.video-wrap{aspect-ratio:16/9;background:#090a0e;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#777;font-size:12px;letter-spacing:.08em}.teaser-content{padding:22px}.teaser-content h3{font-size:20px;font-weight:500;margin-bottom:8px}.teaser-content p{font-size:13px;color:#9c9999;margin:0}
.reader-head{padding:30px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}.reader-head h1{font-size:26px;font-weight:500;margin:4px 0}.reader-images{max-width:900px;margin:44px auto 80px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#17191f}.reader-empty{max-width:680px;margin:60px auto;text-align:center;padding:55px 30px;border:1px dashed var(--line);color:#aaa}
.footer{border-top:1px solid var(--line);padding:32px 0;color:#7f7d81;font-size:11px;letter-spacing:.08em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.login-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,rgba(160,52,45,.18),transparent 48%),#101116}.login-card{width:min(100%,440px);padding:44px;border:1px solid var(--line);background:rgba(22,24,31,.92);box-shadow:0 24px 90px rgba(0,0,0,.35)}.login-card .brand{margin-bottom:46px}.login-card h1{font-size:32px;font-weight:500;margin:0 0 8px}.login-card p{color:#96949a;font-size:13px;margin-bottom:30px}.field{display:flex;flex-direction:column;gap:8px;margin:0 0 18px}.field label{font-size:12px;color:#c8c4bd}.field input,.field textarea,.field select{width:100%;background:#101116;color:#f3f0eb;border:1px solid rgba(255,255,255,.15);padding:12px 13px;outline:none;border-radius:0}.field input:focus,.field textarea:focus,.field select:focus{border-color:#a85b52}.field textarea{min-height:108px;resize:vertical}.field small{font-size:11px;color:#777}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px}.alert{padding:12px 14px;border:1px solid rgba(210,74,69,.45);background:rgba(169,54,53,.13);color:#edb5b1;font-size:12px;margin:0 0 20px}.alert.success{border-color:rgba(120,165,130,.35);background:rgba(65,120,80,.12);color:#bad4be}
.dash-shell{min-height:100vh}.dash-top{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;background:rgba(16,17,22,.94);backdrop-filter:blur(16px);z-index:4}.dash-body{display:grid;grid-template-columns:245px minmax(0,1fr);max-width:1480px;margin:auto;min-height:calc(100vh - 72px)}.dash-side{border-right:1px solid var(--line);padding:34px 20px}.dash-side .side-title{font-size:10px;color:#78777c;letter-spacing:.18em;margin:0 12px 18px}.dash-side a{display:flex;align-items:center;gap:13px;padding:12px 13px;color:#aaa8aa;font-size:13px;margin:3px 0;border:1px solid transparent}.dash-side a:hover,.dash-side a.active{color:#fff;background:#1d1f26;border-color:var(--line)}.dash-main{padding:42px clamp(24px,5vw,70px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:32px}.dash-title h1{font-size:32px;font-weight:500;letter-spacing:-.04em;margin:0}.dash-title p{font-size:13px;color:#929096;margin:5px 0 0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:32px}.stat{padding:22px;border:1px solid var(--line);background:#17191f}.stat span{display:block;color:#8b8990;font-size:11px}.stat strong{display:block;font-size:30px;font-weight:500;margin-top:7px}.panel{border:1px solid var(--line);background:#17191f;padding:26px;margin-bottom:22px}.panel h2{font-size:18px;font-weight:500;margin:0 0 6px}.panel .panel-sub{color:#929096;font-size:12px;margin:0 0 22px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:500}.content-row small{display:block;color:#89878d;margin-top:4px;font-size:11px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#d8d4ce;border:1px solid rgba(255,255,255,.2);padding:9px 13px;font-size:11px;cursor:pointer}.btn-secondary:hover{background:#25272e}.btn-danger{color:#e1aaa5;border-color:rgba(210,74,69,.4)}.status-pill{font-size:10px;letter-spacing:.08em;padding:5px 8px;border:1px solid rgba(255,255,255,.18);color:#b9b6b1}.status-pill.live{border-color:rgba(127,166,134,.4);color:#b7d3bd}.item-form{border-top:1px solid var(--line);padding:22px 0}.item-form h3{font-size:15px;font-weight:500;margin:0 0 18px}.checkline{display:flex;align-items:center;gap:9px;color:#bdb9b5;font-size:12px}.checkline input{accent-color:#a93635}.dash-footnote{color:#77767b;font-size:11px;margin-top:30px}
@media(max-width:900px){.hero{grid-template-columns:1fr;padding-top:56px}.hero-art{min-height:430px}.art-frame{height:430px}.hero-stamp{right:5px}.detail-grid{grid-template-columns:1fr;gap:34px}.detail-cover{min-height:340px}.dash-body{grid-template-columns:200px minmax(0,1fr)}.dash-side{padding:25px 12px}.dash-main{padding:34px 24px}}
@media(max-width:650px){.wrap{width:min(calc(100% - 32px),var(--max))}.topbar{height:68px}.navlinks{display:none}.nav-cta{padding:8px 10px}.hero{padding:48px 0 58px;gap:30px;min-height:auto}.hero h1{font-size:clamp(50px,14vw,72px)}.hero-meta{gap:22px;margin-top:32px}.hero-actions{margin-top:30px}.hero-art{min-height:370px}.art-frame{height:370px;width:100%}.hero-stamp{width:74px;height:74px;right:8px;top:15px}.intro-strip{grid-template-columns:1fr;gap:12px;padding:30px 0}.section{padding:54px 0}.page-hero{padding:55px 0 42px}.page-hero h1{font-size:44px}.detail-grid{padding:40px 0 55px}.detail-cover{min-height:300px}.episode-row{grid-template-columns:42px 1fr auto;gap:12px;padding:17px 8px}.episode-no{font-size:21px}.episode-title{font-size:14px}.episode-open span{display:none}.teaser-list{grid-template-columns:1fr;padding:35px 0}.reader-head{align-items:flex-start;flex-direction:column}.login-card{padding:30px 24px}.dash-top{padding:0 16px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:4px;border-right:0;border-bottom:1px solid var(--line);padding:8px 12px;position:sticky;top:72px;background:#101116;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:9px 11px;margin:0;font-size:11px}.dash-main{padding:28px 16px}.dash-title h1{font-size:27px}.stats{gap:8px}.stat{padding:13px}.stat strong{font-size:24px}.stat span{font-size:10px}.panel{padding:18px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}.footer-inner{flex-direction:column;gap:8px}}
\`;
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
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
  const nav = '<header class="topbar wrap"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">STORY ARCHIVE</span></span></a><nav class="navlinks"><a class="' + (active === "teaser" ? "active" : "") + '" href="/teaser">TEASER</a><a class="' + (active === "comic" || active === "reader" ? "active" : "") + '" href="/comic">THE STORY</a><a href="/comic#episodes">EPISODES</a></nav><div><a class="nav-cta" href="/comic">อ่านคอมมิค ' + icon("arrow", 15) + '</a></div></header>';
  const footer = '<footer class="footer"><div class="wrap footer-inner"><span>© COMIC PRESENTATION</span><span>CREATED BY ' + escapeHtml(DEFAULT_SETTINGS.penName) + '</span></div></footer>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600;700&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css"></head><body>' + nav + content + footer + '</body></html>';
}
function renderHome(s) {
  const content = '<main><section class="wrap hero"><div><div class="eyebrow">' + escapeHtml(s.heroEyebrow) + '</div><h1>ส่งงาน<br><span>คอมมิค</span></h1><p class="hero-copy">' + escapeHtml(s.homeIntro) + '</p><div class="hero-meta"><div><span class="meta-label">CREATED BY</span><span class="meta-value">' + escapeHtml(s.authorName) + '</span></div><div><span class="meta-label">PEN NAME</span><span class="meta-value">' + escapeHtml(s.penName) + '</span></div><div><span class="meta-label">PRESENTED TO</span><span class="meta-value">' + escapeHtml(s.teacherName) + '</span></div></div><div class="hero-actions"><a class="btn-primary" href="/comic">Click เพื่ออ่านคอมมิคได้เลยค่ะ ' + icon("arrow", 17) + '</a><a class="text-link" href="/teaser">' + icon("play", 15) + ' รับชม Teaser</a></div></div><div class="hero-art"><div class="art-frame"><div class="art-index">COMIC / PRESENTATION — 001</div><div class="art-title"><small>' + escapeHtml(s.comicTag) + '</small><strong>' + escapeHtml(s.comicTitle) + '</strong><span>' + escapeHtml(s.comicTimeline) + '</span></div></div><div class="art-vertical">A STORY BEYOND THE SHADOW</div><div class="hero-stamp">ORIGINAL<br>COMIC<br>PROJECT</div></div></section><section class="section"><div class="wrap intro-strip"><div><span class="section-kicker">THE PROJECT</span><h2 class="section-title">ทุกเรื่องราว<br>เริ่มต้นจากหนึ่งหน้า</h2></div><div><p>พื้นที่นำเสนอผลงานคอมมิคที่รวบรวมตัวอย่าง เนื้อเรื่อง และตอนต่าง ๆ ไว้ในที่เดียว ออกแบบมาเพื่อให้รับชมได้อย่างต่อเนื่องทั้งบนมือถือและคอมพิวเตอร์</p><a class="line-cta" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 16) + '</a></div></div></section><section class="section"><div class="wrap section-head"><div><span class="section-kicker">FIRST LOOK</span><h2 class="section-title">' + escapeHtml(s.teaserTitle) + '</h2></div><a class="line-cta" href="/teaser">ดู Teaser ' + icon("arrow", 16) + '</a></div></section></main>';
  return shell("ส่งงานคอมมิค", "", content);
}
function renderComic(settings, episodes) {
  const rows = episodes.length ? episodes.map(function (ep, index) {
    return '<a class="episode-row" href="/read/' + encodeURIComponent(ep.slug) + '"><span class="episode-no">' + String(index + 1).padStart(2, "0") + '</span><span><span class="episode-title">' + escapeHtml(ep.title) + '</span><span class="episode-description">' + escapeHtml(ep.description || "อ่านเรื่องราวในตอนนี้") + '</span></span><span class="episode-open">อ่านตอนนี้ ' + icon("arrow", 17) + '</span></a>';
  }).join("") : '<div class="empty-state">' + icon("book", 27) + '<strong>ยังไม่มีตอนที่เผยแพร่</strong><span>ตอนใหม่จะปรากฏที่นี่เมื่อพร้อมให้อ่าน</span></div>';
  const content = '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">THE STORY / 001</div><h1>' + escapeHtml(settings.comicTitle) + '</h1><p class="lead">' + escapeHtml(settings.comicTag) + '</p></div></section><section class="wrap detail-grid"><div class="detail-cover"><span class="cover-top">COMIC / ORIGINAL STORY</span><div class="cover-word">' + escapeHtml(settings.comicTitle) + '</div></div><div class="detail-info"><span class="section-kicker">ABOUT THIS COMIC</span><h2>' + escapeHtml(settings.comicTitle) + '</h2><p class="desc">' + escapeHtml(settings.comicDescription) + '</p><div class="detail-facts"><div><span class="meta-label">GENRE / FORMAT</span><span class="meta-value">' + escapeHtml(settings.comicTag) + '</span></div><div><span class="meta-label">SETTING</span><span class="meta-value">' + escapeHtml(settings.comicTimeline) + '</span></div><div><span class="meta-label">EPISODES</span><span class="meta-value">' + episodes.length + ' ตอนที่เผยแพร่</span></div></div><a class="btn-primary" href="#episodes">เลือกอ่านตอน ' + icon("arrow", 17) + '</a></div></section><section class="section" id="episodes"><div class="wrap"><div class="section-head"><div><span class="section-kicker">READING LIST</span><h2 class="section-title">รายการตอน</h2></div><span class="muted">' + episodes.length + ' EPISODES</span></div><div class="episode-list">' + rows + '</div></div></section></main>';
  return shell(settings.comicTitle, "comic", content);
}
function videoMarkup(url, poster) {
  const safe = String(url || "");
  const posterAttr = poster ? ' poster="' + escapeHtml(poster) + '"' : "";
  if (!safe) return '<div class="video-placeholder">TEASER PREVIEW</div>';
  if (/youtube\\.com\\/watch\\?v=|youtu\\.be\\//i.test(safe)) {
    let id = "";
    try { const parsed = new URL(safe); id = parsed.hostname.includes("youtu.be") ? parsed.pathname.slice(1) : parsed.searchParams.get("v"); } catch (e) {}
    if (id) return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '" title="Teaser video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
  }
  if (/\\.mp4($|\\?)/i.test(safe) || /\\.webm($|\\?)/i.test(safe) || safe.indexOf("/media/") === 0) return '<video controls preload="metadata"' + posterAttr + ' src="' + escapeHtml(safe) + '"></video>';
  return '<a class="text-link" href="' + escapeHtml(safe) + '" target="_blank" rel="noopener">เปิดวิดีโอตัวอย่าง ' + icon("external", 16) + '</a>';
}
function renderTeaser(settings, teasers) {
  const cards = teasers.length ? teasers.map(function (item) {
    return '<article class="teaser-card"><div class="video-wrap">' + videoMarkup(item.media_url, item.poster_url) + '</div><div class="teaser-content"><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.description) + '</p></div></article>';
  }).join("") : '<div class="empty-state" style="grid-column:1/-1">' + icon("film", 28) + '<strong>ยังไม่มี Teaser</strong><span>ตัวอย่างวิดีโอจะปรากฏที่นี่เมื่อมีการเพิ่มจากระบบหลังบ้าน</span></div>';
  return shell("Teaser", "teaser", '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">BEHIND THE STORY</div><h1>' + escapeHtml(settings.teaserTitle) + '</h1><p class="lead">' + escapeHtml(settings.teaserDescription) + '</p></div></section><section class="wrap teaser-list">' + cards + '</section><section class="section"><div class="wrap"><a class="btn-primary" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 17) + '</a></div></section></main>');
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
  const content = '<main><div class="wrap reader-head"><div><span class="section-kicker">' + escapeHtml(settings.comicTitle) + '</span><h1>' + escapeHtml(episode.title) + '</h1><span class="muted" style="font-size:12px">' + escapeHtml(episode.description || "") + '</span></div><a class="text-link" href="/comic">' + icon("book", 16) + ' กลับหน้ารวมตอน</a></div><div class="reader-images">' + images + '</div><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;padding-bottom:60px">' + prev + next + '</div></main>';
  return shell(episode.title, "reader", content);
}
function renderLogin(error) {
  const message = error ? '<div class="alert">รหัสเข้าใช้งานไม่ถูกต้อง หรือมีการลองหลายครั้งเกินกำหนด</div>' : "";
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css"></head><body><main class="login-screen"><section class="login-card"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">ADMINISTRATION</span></span></a><div class="eyebrow">PRIVATE WORKSPACE</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>' + message + '<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ ' + icon("arrow", 17) + '</button></form><div style="margin-top:26px"><a class="text-link" href="/"> ' + icon("arrow", 14) + ' กลับหน้าเว็บไซต์</a></div></section></main></body></html>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css"></head><body>' + content + '</body></html>';
}

function safeRedirect(url, tab, saved) {
  return Response.redirect(new URL("/dadhboard?tab=" + encodeURIComponent(tab || "overview") + (saved ? "&saved=1" : "&error=1"), url), 303);
}
function bytesToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/g, "");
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
  const match = cookie.match(/(?:^|;\\s*)comic_admin=([^;]+)/);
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