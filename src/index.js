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
    plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    warning: '<path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>'
  };
  return '<svg ' + common + '>' + (paths[name] || paths.arrow) + '</svg>';
}

function cssResponse() {
  const css = "\n:root{color-scheme:light;--bg:#f7f8fb;--surface:#fff;--surface-soft:#f0f1f8;--ink:#191b25;--muted:#737889;--line:#e3e5ed;--accent:#5e57df;--accent-dark:#4039b8;--accent-soft:#e7e5ff;--accent-pale:#f0efff;--max:1280px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--bg)}body{margin:0;background:var(--bg);color:var(--ink);font-family:\"Noto Sans Thai\",\"Manrope\",sans-serif;font-size:15px;line-height:1.72;overflow-x:hidden;-webkit-font-smoothing:antialiased}body.modal-open{overflow:hidden}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#dcd9ff;color:#241f72}.wrap{width:min(calc(100% - 56px),var(--max));margin-inline:auto}\n:focus-visible{outline:3px solid rgba(94,87,223,.5);outline-offset:3px}\n.topbar{height:76px;padding:0 max(28px,calc((100vw - var(--max))/2));display:flex;align-items:center;justify-content:space-between;gap:24px;background:rgba(255,255,255,.9);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:30;backdrop-filter:blur(18px)}\n.brand{display:flex;align-items:center;gap:11px;width:max-content;font:800 12px \"Manrope\",\"Noto Sans Thai\",sans-serif;letter-spacing:.16em;color:var(--ink)}.brand-mark{width:35px;height:35px;display:grid;place-items:center;background:var(--accent);color:#fff;font:700 18px \"Manrope\",sans-serif;border-radius:10px}.brand span:last-child{line-height:1.2}.brand span:last-child span{display:block;font:600 8px \"Manrope\",sans-serif;color:#9297a5;letter-spacing:.14em;margin-top:5px}\n.navlinks{display:flex;align-items:center;gap:30px;color:#727789;font:700 9px \"Manrope\",\"Noto Sans Thai\",sans-serif;letter-spacing:.13em}.navlinks a{position:relative;padding:9px 0;transition:color .2s}.navlinks a:after{content:\"\";position:absolute;left:0;right:100%;bottom:1px;height:2px;background:var(--accent);transition:right .2s}.navlinks a:hover,.navlinks a.active{color:var(--ink)}.navlinks a:hover:after,.navlinks a.active:after{right:0}.nav-cta{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-size:11px;font-weight:700}.nav-cta .nav-index{width:35px;height:35px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-dark);border-radius:10px;transition:background .2s,color .2s,transform .2s}.nav-cta:hover .nav-index{background:var(--accent);color:#fff;transform:translateX(2px)}\n.home-hero{padding:58px 0 62px}.home-head{display:grid;grid-template-columns:1fr .78fr;gap:7%;align-items:end;margin-bottom:32px}.eyebrow{display:flex;align-items:center;gap:9px;color:var(--accent);font:800 9px \"Manrope\",sans-serif;letter-spacing:.16em;text-transform:uppercase}.eyebrow:before{content:\"\";width:7px;height:7px;background:var(--accent);border-radius:50%}.home-title{font-size:clamp(58px,8.3vw,108px);font-weight:700;letter-spacing:-.075em;line-height:1.02;margin:16px 0 0;color:var(--ink)}.home-title span{color:var(--accent);font-weight:600}.home-deck{max-width:430px;margin:0 0 5px;color:#737889;font-size:14px;line-height:2}.home-grid{display:grid;grid-template-columns:1.55fr .85fr;gap:15px;align-items:stretch}\n.story-feature{height:480px;position:relative;overflow:hidden;border-radius:15px;background:#17182d;color:#fff;isolation:isolate;display:flex;flex-direction:column;justify-content:space-between;padding:22px}.story-feature:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(10,12,27,.06) 0%,rgba(10,12,27,.02) 38%,rgba(10,12,27,.84) 100%)}.feature-art{position:absolute;inset:0;z-index:-2}.editorial-art{width:100%;height:100%;display:block}.feature-top,.feature-bottom{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:15px}.feature-top span{font:700 8px \"Manrope\",sans-serif;letter-spacing:.15em;color:#e1e2f7}.feature-top .feature-tag{padding:7px 10px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);border-radius:6px;backdrop-filter:blur(8px)}.feature-bottom{align-items:end}.feature-bottom h2{font-size:clamp(24px,3.2vw,42px);line-height:1.18;letter-spacing:-.045em;font-weight:600;margin:0;max-width:570px}.feature-bottom p{font-size:10px;color:#d1d2e0;margin:8px 0 0}.feature-go{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#fff;color:var(--accent-dark);flex:none;transition:transform .2s}.story-feature:hover .feature-go{transform:translate(3px,-3px)}\n.hero-aside{display:grid;grid-template-rows:1fr auto;gap:15px;min-width:0}.teaser-tile{position:relative;overflow:hidden;border-radius:15px;background:var(--accent-soft);padding:22px;display:flex;flex-direction:column;justify-content:space-between;min-height:255px;transition:background .2s}.teaser-tile:hover{background:#dcd9ff}.tile-top{display:flex;align-items:center;justify-content:space-between;gap:12px;color:#5e5a9a;font:700 8px \"Manrope\",sans-serif;letter-spacing:.15em}.tile-icon{width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(64,57,184,.28);border-radius:12px;color:var(--accent-dark)}.teaser-tile h3{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.035em;margin:0;color:#27245f}.teaser-tile p{margin:7px 0 0;color:#65618d;font-size:11px}.credits-tile{background:var(--surface);border:1px solid var(--line);border-radius:15px;padding:20px 22px}.credits-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.credits-heading span:first-child{font:700 8px \"Manrope\",sans-serif;letter-spacing:.14em;color:#9398a5}.credits-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px}.credit-cell small{display:block;color:#969ba7;font-size:9px;margin-bottom:3px}.credit-cell strong{display:block;color:#343744;font-size:11px;font-weight:600}.credit-cell:last-child{grid-column:1/-1}\n.home-bottom{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:17px;color:#9297a5;font:600 8px \"Manrope\",sans-serif;letter-spacing:.13em}.home-bottom strong{color:#5d5a82;font-weight:700}\n.intro-section{padding:78px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#fff}.intro-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:9%;align-items:start}.section-kicker{font:800 9px \"Manrope\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}.intro-title{font-size:clamp(34px,4.4vw,58px);font-weight:650;line-height:1.2;letter-spacing:-.06em;margin:13px 0}.intro-copy{max-width:640px;color:#737889;font-size:14px;line-height:2;margin-top:18px}.intro-copy p{margin:0 0 22px}.intro-link{display:inline-flex;align-items:center;gap:10px;color:var(--accent-dark);font-size:12px;font-weight:700}.intro-link:hover{gap:15px}\n.discovery-section{padding:65px 0 78px}.discovery-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:19px}.discovery-head h2{font-size:25px;font-weight:650;letter-spacing:-.04em;margin:5px 0 0}.discovery-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.discovery-card{min-height:142px;padding:22px 24px;background:#fff;border:1px solid var(--line);border-radius:13px;display:flex;align-items:center;justify-content:space-between;gap:18px;transition:transform .2s,border-color .2s,box-shadow .2s}.discovery-card:hover{transform:translateY(-3px);border-color:#c6c3f0;box-shadow:0 10px 25px rgba(46,43,102,.06)}.discovery-card small{display:block;font:700 8px \"Manrope\",sans-serif;color:#9296a7;letter-spacing:.15em}.discovery-card strong{display:block;font-size:18px;font-weight:600;margin-top:7px}.discovery-card p{margin:3px 0 0;color:#848a9a;font-size:11px}.discovery-icon{width:42px;height:42px;display:grid;place-items:center;background:var(--accent-pale);color:var(--accent);border-radius:12px;flex:none}\n.page-hero{padding:72px 0 57px;background:#ecebff;position:relative;overflow:hidden;border-bottom:1px solid #dedcf6}.page-hero:after{content:\"\";position:absolute;right:7%;top:-115%;height:320%;width:36vw;border:1px solid rgba(94,87,223,.12);border-radius:50%;box-shadow:0 0 0 34px rgba(94,87,223,.025),0 0 0 72px rgba(94,87,223,.018)}.page-hero h1{font-size:clamp(42px,6.5vw,78px);font-weight:700;letter-spacing:-.07em;line-height:1.1;margin:14px 0}.page-hero .lead{max-width:740px;color:#67678b;font-size:14px;line-height:1.95}\n.section{padding:68px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:26px}.section-title{font-size:clamp(30px,4.1vw,48px);font-weight:700;letter-spacing:-.06em;line-height:1.15;margin:8px 0 0}.muted{color:var(--muted)}\n.comic-intro{display:grid;grid-template-columns:.95fr 1.05fr;gap:7%;align-items:center;padding:64px 0 73px}.comic-art{height:450px;position:relative;overflow:hidden;background:#17182d;border-radius:15px}.comic-art .editorial-art{width:100%;height:100%}.comic-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,12,27,.82),transparent 58%)}.comic-art .cover-label{position:absolute;z-index:3;top:20px;left:20px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);color:#f0efff;padding:7px 10px;border-radius:6px;font:700 8px \"Manrope\",sans-serif;letter-spacing:.14em}.comic-art .cover-title{position:absolute;z-index:3;bottom:24px;left:23px;right:20px;color:white;font-size:clamp(27px,3.8vw,46px);font-weight:650;letter-spacing:-.06em;line-height:1.1}.comic-info h2{font-size:clamp(31px,4vw,52px);font-weight:700;letter-spacing:-.06em;line-height:1.14;margin:12px 0 17px}.comic-info .desc{color:#737889;font-size:14px;line-height:2;max-width:650px}.comic-facts{display:flex;gap:24px;flex-wrap:wrap;margin:24px 0 28px;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.meta-label{display:block;font-size:9px;color:#9398a5;margin-bottom:5px}.meta-value{display:block;color:#343744;font-size:12px;font-weight:600}\n.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:12px 17px;background:var(--accent);color:#fff;border:1px solid var(--accent);border-radius:9px;font-size:12px;font-weight:650;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s}.btn-primary:hover{background:var(--accent-dark);transform:translateY(-2px);box-shadow:0 7px 18px rgba(94,87,223,.16)}\n.episode-list{border-top:1px solid #dfe1e9}.episode-row{display:grid;grid-template-columns:62px minmax(0,1fr) auto;align-items:center;gap:17px;padding:19px 13px;border-bottom:1px solid #e4e6ed;transition:background .18s,padding .18s}.episode-row:hover{background:#f0efff;padding-left:19px}.episode-no{font:650 24px \"Manrope\",sans-serif;letter-spacing:-.06em;color:#918de0}.episode-title{font-size:15px;font-weight:650}.episode-description{color:#858b9b;font-size:11px;margin-top:4px}.episode-open{display:flex;align-items:center;gap:9px;color:var(--accent-dark);font-size:10px;font-weight:700}.empty-state{border:1px dashed #cfd1df;padding:48px 22px;text-align:center;color:#7f8495;background:rgba(255,255,255,.6);border-radius:12px}.empty-state strong{display:block;color:#303341;font-size:17px;font-weight:650;margin:10px 0 5px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;padding:48px 0}.teaser-card{background:var(--surface);border:1px solid var(--line);border-radius:13px;overflow:hidden;transition:transform .2s,box-shadow .2s}.teaser-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(36,38,60,.07)}.video-wrap{aspect-ratio:16/9;background:#17182d;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#dcd9ff;font:700 9px \"Manrope\",sans-serif;letter-spacing:.15em}.teaser-content{padding:20px 22px}.teaser-content h3{font-size:18px;font-weight:650;margin:0 0 7px}.teaser-content p{font-size:12px;color:#7a8090;margin:0;line-height:1.85}\n.reader-page{background:#f7f8fb;min-height:100vh;padding-bottom:48px}.reader-bar{background:#fff;border-bottom:1px solid var(--line)}.reader-head{padding:23px 0;display:flex;align-items:center;justify-content:space-between;gap:20px}.reader-head h1{font-size:23px;font-weight:700;margin:4px 0}.reader-head .section-kicker{color:var(--accent)}.reader-head .muted{color:#858b9b}.reader-images{max-width:920px;margin:35px auto 60px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto 14px;background:#fff;box-shadow:0 8px 28px rgba(30,33,54,.07);border-radius:3px}.reader-empty{max-width:680px;margin:52px auto;text-align:center;padding:48px 24px;border:1px dashed #cfd1df;color:#818798;border-radius:12px}\n.footer{border-top:1px solid var(--line);padding:26px 0;color:#858b9b;font-size:10px;letter-spacing:.04em;background:#fff}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 10%,#ecebff 0%,#f7f8fb 55%)}.login-card{width:min(100%,460px);padding:42px 40px;background:#fff;border:1px solid #e5e6ef;border-radius:18px;box-shadow:0 18px 55px rgba(34,35,77,.07)}.login-card .brand{margin-bottom:44px}.login-card h1{font-size:30px;font-weight:700;letter-spacing:-.05em;margin:0 0 6px}.login-card p{color:#858b9b;font-size:12px;margin:0 0 26px}.login-card .home-label{color:var(--accent);font:800 9px \"Manrope\",sans-serif;letter-spacing:.15em;margin-bottom:10px}.login-card .text-link{margin-top:22px}\n.field{display:flex;flex-direction:column;gap:7px;margin:0 0 16px}.field label{font-size:12px;color:#454957;font-weight:650}.field input,.field textarea,.field select{width:100%;background:#fafbfe;color:#252735;border:1px solid #dfe2ec;padding:12px 13px;outline:none;border-radius:8px;transition:border-color .18s,box-shadow .18s}.field input:focus,.field textarea:focus,.field select:focus{border-color:#8b86e8;box-shadow:0 0 0 3px rgba(94,87,223,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:10px;color:#8990a0}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 17px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:19px}.alert{padding:11px 13px;border:1px solid #edcfcb;background:#fff5f3;color:#9e4d46;font-size:12px;margin:0 0 18px;border-radius:8px}.alert.success{border-color:#c9e4d1;background:#f1fbf4;color:#3c7950}\n.dash-shell{min-height:100vh;background:#f7f8fb;color:var(--ink)}.dash-top{height:70px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 28px;position:sticky;top:0;background:rgba(255,255,255,.94);backdrop-filter:blur(15px);z-index:4}.dash-body{display:grid;grid-template-columns:230px minmax(0,1fr);max-width:1500px;margin:auto;min-height:calc(100vh - 70px)}.dash-side{border-right:1px solid var(--line);padding:28px 16px;background:#f0f1f7}.dash-side .side-title{font:800 8px \"Manrope\",sans-serif;color:#969bab;letter-spacing:.16em;margin:0 12px 16px}.dash-side a{display:flex;align-items:center;gap:11px;padding:11px 12px;color:#6d7384;font-size:12px;font-weight:600;margin:4px 0;border:1px solid transparent;border-radius:8px;transition:background .18s,color .18s}.dash-side a:hover,.dash-side a.active{color:var(--accent-dark);background:#e5e3ff;border-color:#dedbff}.dash-side a.active svg{color:var(--accent)}.dash-main{padding:38px clamp(22px,4.5vw,64px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:26px}.dash-title h1{font-size:29px;font-weight:700;letter-spacing:-.05em;margin:0}.dash-title p{font-size:12px;color:#858b9b;margin:5px 0 0}.dash-title .section-kicker{color:var(--accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:26px}.stat{padding:19px;border:1px solid var(--line);background:#fff;border-radius:11px}.stat span{display:block;color:#858b9b;font-size:10px}.stat strong{display:block;font-size:29px;font-weight:700;margin-top:5px;color:#2b2d3b}.panel{border:1px solid var(--line);background:#fff;padding:22px;margin-bottom:18px;border-radius:12px;box-shadow:0 4px 18px rgba(35,37,66,.025)}.panel h2{font-size:17px;font-weight:700;margin:0 0 5px}.panel .panel-sub{color:#858b9b;font-size:11px;margin:0 0 18px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:16px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:600}.content-row small{display:block;color:#858b9b;margin-top:4px;font-size:10px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#596071;border:1px solid #dfe2eb;padding:8px 12px;font-size:10px;font-weight:650;cursor:pointer;border-radius:8px;transition:background .18s,color .18s,border-color .18s}.btn-secondary:hover{background:var(--accent-pale);color:var(--accent-dark);border-color:#d5d2fa}.btn-danger{color:#a34e49;border-color:#edcfcc}.btn-danger:hover{background:#fff0ee;border-color:#e5b7b2}.status-pill{font-size:9px;letter-spacing:.02em;padding:4px 8px;border:1px solid #dfe3ed;color:#727c8c;border-radius:20px}.status-pill.live{border-color:#c8e2d0;color:#4d8059}.item-form{border-top:1px solid var(--line);padding:20px 0}.item-form h3{font-size:14px;font-weight:650;margin:0 0 14px}.checkline{display:flex;align-items:center;gap:8px;color:#657080;font-size:11px;font-weight:500}.checkline input{accent-color:var(--accent)}.dash-footnote{color:#969cac;font-size:10px;margin-top:24px}\n.ui-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(20,22,36,.48);backdrop-filter:blur(8px);opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}.ui-modal.is-open{opacity:1;visibility:visible}.ui-modal-card{width:min(100%,560px);min-height:310px;background:#fff;border:1px solid rgba(255,255,255,.7);border-radius:17px;box-shadow:0 28px 90px rgba(18,20,46,.22);padding:31px 33px 27px;transform:translateY(10px) scale(.99);transition:transform .2s;display:flex;flex-direction:column}.ui-modal.is-open .ui-modal-card{transform:translateY(0) scale(1)}.ui-modal-head{display:flex;align-items:center;justify-content:space-between;gap:15px}.ui-modal-mark{width:48px;height:48px;border-radius:13px;background:var(--accent-pale);color:var(--accent-dark);display:grid;place-items:center}.ui-modal-mark.is-danger{background:#fff0ee;color:#a84d46}.ui-modal-close{width:36px;height:36px;border:0;border-radius:9px;background:transparent;color:#858b9b;display:grid;place-items:center;cursor:pointer}.ui-modal-close:hover{background:#f1f2f7;color:#252735}.ui-modal-label{font:800 8px \"Manrope\",sans-serif;letter-spacing:.16em;color:#959bac;margin-top:22px}.ui-modal-title{font-size:24px;line-height:1.4;font-weight:700;letter-spacing:-.04em;margin:8px 0 8px;color:#242635}.ui-modal-message{font-size:13px;line-height:1.9;color:#73798a;margin:0;max-width:465px}.ui-modal-actions{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:30px}.ui-modal-cancel,.ui-modal-confirm{min-width:112px;padding:11px 16px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}.ui-modal-cancel{background:#f5f6f9;border:1px solid #e5e7ef;color:#606779}.ui-modal-cancel:hover{background:#eaebf2}.ui-modal-confirm{background:var(--accent);border:1px solid var(--accent);color:#fff}.ui-modal-confirm:hover{background:var(--accent-dark);transform:translateY(-1px)}.ui-modal-confirm.is-danger{background:#a84d46;border-color:#a84d46}.ui-modal-confirm.is-danger:hover{background:#923d38}\n@media(max-width:980px){.home-head{grid-template-columns:1fr .78fr;gap:4%}.home-title{font-size:clamp(58px,8vw,88px)}.story-feature{height:430px}.comic-intro{gap:4%}.dash-body{grid-template-columns:200px minmax(0,1fr)}}\n@media(max-width:700px){.wrap{width:min(calc(100% - 34px),var(--max))}.topbar{height:64px;padding:0 15px}.brand{font-size:10px;gap:8px}.brand-mark{width:31px;height:31px;font-size:16px;border-radius:8px}.navlinks{display:none}.nav-cta{font-size:10px;gap:7px}.nav-cta .nav-index{width:31px;height:31px;border-radius:8px}.home-hero{padding:32px 0 37px}.home-head{grid-template-columns:1fr;gap:13px;margin-bottom:21px}.home-title{font-size:clamp(55px,15vw,76px);margin-top:12px}.home-deck{font-size:12px;line-height:1.85;max-width:360px}.home-grid{grid-template-columns:1fr;gap:11px}.story-feature{height:330px;border-radius:12px;padding:15px}.feature-top span{font-size:7px}.feature-bottom h2{font-size:23px}.feature-bottom p{font-size:9px}.feature-go{width:38px;height:38px}.hero-aside{grid-template-columns:1fr 1fr;grid-template-rows:auto;gap:10px}.teaser-tile{min-height:166px;padding:15px;border-radius:12px}.teaser-tile h3{font-size:16px}.teaser-tile p{font-size:9px}.tile-icon{width:33px;height:33px;border-radius:9px}.credits-tile{padding:14px 13px;border-radius:12px}.credits-heading{margin-bottom:9px}.credits-heading span:first-child{font-size:7px}.credits-grid{grid-template-columns:1fr;gap:6px}.credit-cell:last-child{grid-column:auto}.credit-cell small{font-size:7px}.credit-cell strong{font-size:9px}.home-bottom{font-size:6px;margin-top:12px}.intro-section{padding:49px 0}.intro-grid{grid-template-columns:1fr;gap:10px}.intro-title{font-size:39px}.intro-copy{font-size:12px;margin-top:0}.discovery-section{padding:42px 0 50px}.discovery-head h2{font-size:21px}.discovery-grid{grid-template-columns:1fr;gap:9px}.discovery-card{min-height:105px;padding:16px 17px;border-radius:11px}.discovery-card strong{font-size:16px}.discovery-card p{font-size:10px}.discovery-icon{width:35px;height:35px;border-radius:9px}.page-hero{padding:46px 0 35px}.page-hero h1{font-size:42px}.page-hero .lead{font-size:12px}.page-hero:after{width:75vw;right:-30%;top:-45%}.section{padding:48px 0}.section-title{font-size:34px}.comic-intro{grid-template-columns:1fr;gap:24px;padding:33px 0 47px}.comic-art{height:290px;border-radius:12px}.comic-art .cover-title{font-size:30px;left:17px;bottom:18px}.comic-art .cover-label{left:14px;top:14px;font-size:7px}.comic-info h2{font-size:34px}.comic-info .desc{font-size:12px}.comic-facts{gap:13px;margin:18px 0 21px;padding:14px 0}.comic-facts .meta-value{font-size:10px}.episode-row{grid-template-columns:34px 1fr auto;gap:9px;padding:14px 2px}.episode-no{font-size:18px}.episode-title{font-size:12px}.episode-description{font-size:9px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:29px 0}.teaser-content{padding:16px}.teaser-content h3{font-size:16px}.reader-head{align-items:flex-start;flex-direction:column;padding:19px 0}.reader-head h1{font-size:21px}.reader-images{margin:19px auto 38px;padding:0}.footer-inner{flex-direction:column;gap:6px}.login-card{padding:30px 22px;border-radius:14px}.login-card .brand{margin-bottom:38px}.dash-top{padding:0 12px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:3px;border-right:0;border-bottom:1px solid var(--line);padding:7px 8px;position:sticky;top:64px;z-index:3;background:#f0f1f7}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:8px 9px;margin:0;font-size:9px}.dash-main{padding:22px 12px}.dash-title h1{font-size:24px}.stats{gap:7px}.stat{padding:10px}.stat strong{font-size:21px}.stat span{font-size:8px}.panel{padding:14px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}.ui-modal{padding:14px}.ui-modal-card{width:100%;min-height:270px;padding:22px 20px 18px;border-radius:14px}.ui-modal-title{font-size:21px}.ui-modal-message{font-size:12px}.ui-modal-actions{padding-top:23px}.ui-modal-cancel,.ui-modal-confirm{min-width:0;flex:1;padding:11px 12px}.ui-modal-mark{width:42px;height:42px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function editorialArtwork() { return "<svg class=\"editorial-art\" viewBox=\"0 0 900 640\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<defs>\n <linearGradient id=\"violet\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#8b83ff\"/><stop offset=\".55\" stop-color=\"#5e57df\"/><stop offset=\"1\" stop-color=\"#3831a4\"/></linearGradient>\n <linearGradient id=\"lavender\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e5e3ff\"/><stop offset=\"1\" stop-color=\"#9991ef\"/></linearGradient>\n <linearGradient id=\"panel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#29284b\"/><stop offset=\"1\" stop-color=\"#131529\"/></linearGradient>\n <filter id=\"glow\"><feGaussianBlur stdDeviation=\"25\"/></filter>\n</defs>\n<rect width=\"900\" height=\"640\" fill=\"#17182d\"/>\n<circle cx=\"680\" cy=\"180\" r=\"220\" fill=\"#655de3\" opacity=\".3\" filter=\"url(#glow)\"/>\n<path d=\"M0 510C160 430 220 490 356 440s238-105 360-32 124 97 184 80v152H0Z\" fill=\"#232344\"/>\n<path d=\"M0 566c154-85 256-31 373-69s228-86 345-14 134 69 182 57v100H0Z\" fill=\"#111326\"/>\n<g transform=\"translate(114 50) rotate(-7 340 260)\">\n <rect x=\"98\" y=\"55\" width=\"442\" height=\"500\" rx=\"12\" fill=\"#0e1021\" opacity=\".58\"/>\n <rect x=\"77\" y=\"35\" width=\"442\" height=\"500\" rx=\"12\" fill=\"url(#lavender)\"/>\n <rect x=\"96\" y=\"55\" width=\"404\" height=\"459\" rx=\"6\" fill=\"#f5f4ff\"/>\n <rect x=\"116\" y=\"75\" width=\"364\" height=\"226\" rx=\"4\" fill=\"url(#violet)\"/>\n <circle cx=\"390\" cy=\"156\" r=\"68\" fill=\"#c7c3ff\" opacity=\".84\"/>\n <path d=\"M116 280c71-76 142-87 207-50s99 67 157 12v59H116Z\" fill=\"#25234f\"/>\n <path d=\"M116 300c66-41 137-46 207-18s102 21 157-8v27H116Z\" fill=\"#403aa1\"/>\n <rect x=\"116\" y=\"322\" width=\"216\" height=\"10\" rx=\"5\" fill=\"#34345b\" opacity=\".7\"/>\n <rect x=\"116\" y=\"344\" width=\"310\" height=\"6\" rx=\"3\" fill=\"#b2b0cb\"/>\n <rect x=\"116\" y=\"361\" width=\"274\" height=\"6\" rx=\"3\" fill=\"#c4c2d8\"/>\n <rect x=\"116\" y=\"398\" width=\"154\" height=\"92\" rx=\"5\" fill=\"#e3e1ff\"/>\n <rect x=\"284\" y=\"398\" width=\"196\" height=\"92\" rx=\"5\" fill=\"#d3d0fa\"/>\n <path d=\"M116 490h364\" stroke=\"#c6c4d6\" stroke-width=\"1\"/>\n</g>\n<g transform=\"translate(568 118) rotate(8 120 160)\">\n <rect x=\"0\" y=\"0\" width=\"220\" height=\"295\" rx=\"12\" fill=\"#d9d6ff\"/>\n <rect x=\"15\" y=\"15\" width=\"190\" height=\"265\" rx=\"7\" fill=\"#fff\"/>\n <rect x=\"29\" y=\"29\" width=\"162\" height=\"142\" rx=\"4\" fill=\"#242447\"/>\n <path d=\"M29 145c39-43 75-53 106-31s38 36 56 20v37H29Z\" fill=\"#7169ec\"/>\n <circle cx=\"135\" cy=\"76\" r=\"33\" fill=\"#aaa5ff\"/>\n <rect x=\"29\" y=\"190\" width=\"116\" height=\"7\" rx=\"3.5\" fill=\"#4c4b6e\"/>\n <rect x=\"29\" y=\"206\" width=\"148\" height=\"5\" rx=\"2.5\" fill=\"#c7c5d8\"/>\n <rect x=\"29\" y=\"220\" width=\"130\" height=\"5\" rx=\"2.5\" fill=\"#d6d4e4\"/>\n <rect x=\"29\" y=\"244\" width=\"66\" height=\"22\" rx=\"5\" fill=\"#5e57df\"/>\n</g>\n<g fill=\"#d7d4ff\" opacity=\".8\"><circle cx=\"760\" cy=\"515\" r=\"4\"/><circle cx=\"789\" cy=\"487\" r=\"2\"/><circle cx=\"820\" cy=\"528\" r=\"3\"/><circle cx=\"725\" cy=\"555\" r=\"2\"/></g>\n<path d=\"M35 35h70M35 35v70M865 605h-70M865 605v-70\" stroke=\"#aaa6ff\" stroke-opacity=\".5\" stroke-width=\"2\"/>\n</svg>"; }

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
  const nav = '<header class="topbar"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>DIGITAL STORY ARCHIVE</span></span></a><nav class="navlinks"><a class="' + (active === "teaser" ? "active" : "") + '" href="/teaser">TEASER</a><a class="' + (active === "comic" || active === "reader" ? "active" : "") + '" href="/comic">THE COMIC</a><a href="/comic#episodes">EPISODES</a></nav><div><a class="nav-cta" href="/comic"><span>เริ่มอ่าน</span><span class="nav-index">' + icon("arrow", 15) + '</span></a></div></header>';
  const footer = '<footer class="footer"><div class="wrap footer-inner"><span>© COMIC PRESENTATION / ' + escapeHtml(DEFAULT_SETTINGS.penName) + '</span><span>AN ORIGINAL COMIC PROJECT</span></div></footer>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f8fb"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=contemporary-bento-20261207"></head><body><div id="app-shell">' + nav + content + footer + '</div>' + uiLayer(null) + '</body></html>';
}

function renderHome(s) {
  const content = '<main><section class="wrap home-hero"><div class="home-head"><div><div class="eyebrow">COMIC / ORIGINAL PROJECT · 001</div><h1 class="home-title">ส่งงาน<span>คอมมิค</span></h1></div><div><p class="home-deck">' + escapeHtml(s.homeIntro) + '</p></div></div><div class="home-grid"><a class="story-feature" href="/comic"><div class="feature-art">' + editorialArtwork() + '</div><div class="feature-top"><span class="feature-tag">FEATURED STORY</span><span>01 / COMIC</span></div><div class="feature-bottom"><div><h2>' + escapeHtml(s.comicTitle) + '</h2><p>' + escapeHtml(s.comicTag) + ' · ' + escapeHtml(s.comicTimeline) + '</p></div><span class="feature-go">' + icon("arrow", 18) + '</span></div></a><aside class="hero-aside"><a class="teaser-tile" href="/teaser"><div class="tile-top"><span>WATCH / 01</span><span class="tile-icon">' + icon("play", 17) + '</span></div><div><h3>' + escapeHtml(s.teaserTitle) + '</h3><p>' + escapeHtml(s.teaserDescription) + '</p></div></a><section class="credits-tile"><div class="credits-heading"><span>PROJECT CREDITS</span>' + icon("info", 14) + '</div><div class="credits-grid"><div class="credit-cell"><small>จัดทำโดย</small><strong>' + escapeHtml(s.authorName) + '</strong></div><div class="credit-cell"><small>นามปากกา</small><strong>' + escapeHtml(s.penName) + '</strong></div><div class="credit-cell"><small>นำเสนอ</small><strong>' + escapeHtml(s.teacherName) + '</strong></div></div></section></aside></div><div class="home-bottom"><span>STORY · ART · HISTORY</span><strong>SCROLL TO EXPLORE</strong><span>COMIC / 2026</span></div></section><section class="intro-section"><div class="wrap intro-grid"><div><span class="section-kicker">ABOUT THE STORY</span><h2 class="intro-title">อีกมุมหนึ่งของ<br>เรื่องราวในประวัติศาสตร์</h2></div><div class="intro-copy"><p>' + escapeHtml(s.comicDescription) + '</p><a class="intro-link" href="/comic">อ่านเรื่องราวทั้งหมด ' + icon("arrow", 16) + '</a></div></div></section><section class="wrap discovery-section"><div class="discovery-head"><div><span class="section-kicker">EXPLORE THE PROJECT</span><h2>เลือกสิ่งที่ต้องการรับชม</h2></div></div><div class="discovery-grid"><a class="discovery-card" href="/teaser"><div><small>01 / PREVIEW</small><strong>' + escapeHtml(s.teaserTitle) + '</strong><p>รับชมตัวอย่างก่อนอ่าน</p></div><span class="discovery-icon">' + icon("play", 18) + '</span></a><a class="discovery-card" href="/comic"><div><small>02 / READING</small><strong>เลือกอ่านตอนคอมมิค</strong><p>เปิดดูตอนทั้งหมดตามลำดับเรื่อง</p></div><span class="discovery-icon">' + icon("book", 18) + '</span></a></div></section></main>';
  return shell("ส่งงานคอมมิค", "", content);
}
function renderComic(settings, episodes) {
  const rows = episodes.length ? episodes.map(function (ep, index) {
    return '<a class="episode-row" href="/read/' + encodeURIComponent(ep.slug) + '"><span class="episode-no">' + String(index + 1).padStart(2, "0") + '</span><span><span class="episode-title">' + escapeHtml(ep.title) + '</span><span class="episode-description">' + escapeHtml(ep.description || "อ่านเรื่องราวในตอนนี้") + '</span></span><span class="episode-open">อ่านตอนนี้ ' + icon("arrow", 17) + '</span></a>';
  }).join("") : '<div class="empty-state">' + icon("book", 27) + '<strong>ยังไม่มีตอนที่เผยแพร่</strong><span>ตอนใหม่จะปรากฏที่นี่เมื่อพร้อมให้อ่าน</span></div>';
  const content = '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">THE COMIC / EDITION 01</div><h1>' + escapeHtml(settings.comicTitle) + '</h1><p class="lead">' + escapeHtml(settings.comicTag) + ' · ' + escapeHtml(settings.comicTimeline) + '</p></div></section><section class="wrap comic-intro"><div class="comic-art"><span class="cover-label">COMIC / 001</span>' + editorialArtwork() + '<div class="cover-title">' + escapeHtml(settings.comicTitle) + '</div></div><div class="comic-info"><span class="section-kicker">ABOUT THIS COMIC</span><h2>' + escapeHtml(settings.comicTitle) + '</h2><p class="desc">' + escapeHtml(settings.comicDescription) + '</p><div class="comic-facts"><div><span class="meta-label">FORMAT</span><span class="meta-value">' + escapeHtml(settings.comicTag) + '</span></div><div><span class="meta-label">SETTING</span><span class="meta-value">' + escapeHtml(settings.comicTimeline) + '</span></div><div><span class="meta-label">EPISODES</span><span class="meta-value">' + episodes.length + ' ตอนที่เผยแพร่</span></div></div><a class="btn-primary" href="#episodes">ดูรายการตอน ' + icon("arrow", 17) + '</a></div></section><section class="section" id="episodes"><div class="wrap"><div class="section-head"><div><span class="section-kicker">READING INDEX / 001</span><h2 class="section-title">รายการตอน</h2></div><span class="muted">' + episodes.length + ' EPISODES</span></div><div class="episode-list">' + rows + '</div></div></section></main>';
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
  return shell("Teaser", "teaser", '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">MOTION / PREVIEW</div><h1>' + escapeHtml(settings.teaserTitle) + '</h1><p class="lead">' + escapeHtml(settings.teaserDescription) + '</p></div></section><section class="wrap teaser-list">' + cards + '</section><section class="section"><div class="wrap"><a class="btn-primary" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 17) + '</a></div></section></main>');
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
  const content = '<main class="reader-page"><div class="reader-bar"><div class="wrap reader-head"><div><span class="section-kicker">' + escapeHtml(settings.comicTitle) + '</span><h1>' + escapeHtml(episode.title) + '</h1><span class="muted" style="font-size:11px">' + escapeHtml(episode.description || "") + '</span></div><a class="text-link" href="/comic">' + icon("book", 16) + ' กลับหน้ารวมตอน</a></div></div><div class="reader-images">' + images + '</div><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;padding-bottom:45px">' + prev + next + '</div></main>';
  return shell(episode.title, "reader", content);
}
function renderLogin(error) {
  const message = "";
  const notice = error ? { kind: "danger", title: "เข้าสู่ระบบไม่สำเร็จ", message: "รหัสเข้าใช้งานไม่ถูกต้อง หรือมีการลองหลายครั้งเกินกำหนด", confirmText: "ลองอีกครั้ง" } : null;
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f8fb"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=contemporary-bento-20261207"></head><body><div id="app-shell"><main class="login-screen"><section class="login-card"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<span>DIGITAL STORY ARCHIVE</span></span></a><div class="home-label">ADMIN WORKSPACE / PRIVATE ACCESS</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>' + message + '<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ ' + icon("arrow", 17) + '</button></form><a class="text-link" href="/">' + icon("arrow", 14) + ' กลับหน้าเว็บไซต์</a></section></main></div>' + uiLayer(notice) + '</body></html>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f8fb"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=contemporary-bento-20261207"></head><body>' + '<div id="app-shell">' + content + '</div>' + uiLayer(notice) + '</body></html>';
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