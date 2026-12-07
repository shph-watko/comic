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
  const css = "\n:root{color-scheme:dark;--bg:#090b11;--ink:#0d1018;--panel:#131722;--panel2:#1a202b;--line:rgba(224,220,215,.13);--muted:#999ba4;--text:#f1eee9;--red:#a52b31;--red2:#d54b46;--gold:#c5a574;--cold:#8192a7;--max:1280px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--bg)}body{margin:0;background:radial-gradient(ellipse at 78% 9%,rgba(81,93,119,.13),transparent 34%),radial-gradient(ellipse at 8% 46%,rgba(116,36,43,.08),transparent 30%),var(--bg);color:var(--text);font-family:\"Anuphan\",\"IBM Plex Sans Thai\",\"Noto Sans Thai\",sans-serif;font-size:15px;line-height:1.7;-webkit-font-smoothing:antialiased;overflow-x:hidden}body:before{content:\"\";position:fixed;inset:0;pointer-events:none;opacity:.13;z-index:0;background-image:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E\")}body>*{position:relative;z-index:1}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#9e3037;color:white}.wrap{width:min(calc(100% - 56px),var(--max));margin-inline:auto}\n.topbar{height:88px;display:flex;align-items:center;justify-content:space-between;gap:24px;position:relative;border-bottom:1px solid var(--line)}.topbar:after{content:\"\";position:absolute;left:0;bottom:-1px;width:110px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}.brand{display:flex;align-items:center;gap:13px;font-size:12px;letter-spacing:.25em;font-weight:700}.brand-mark{width:41px;height:41px;border:1px solid rgba(214,198,167,.65);display:grid;place-items:center;font-family:Georgia,serif;font-size:23px;font-weight:400;color:#e6d8bd;box-shadow:inset 0 0 18px rgba(197,165,116,.08),0 0 22px rgba(197,165,116,.09);transform:rotate(-3deg)}.brand span:last-child{line-height:1.25}.navlinks{display:flex;align-items:center;gap:38px;color:#aeb0b6;font-size:11px;letter-spacing:.18em}.navlinks a{position:relative;padding:10px 0;transition:color .25s}.navlinks a:after{content:\"\";position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--gold);transition:width .25s}.navlinks a:hover,.navlinks a.active{color:#fff}.navlinks a:hover:after,.navlinks a.active:after{width:100%}.nav-cta{display:inline-flex;align-items:center;gap:16px;border:1px solid rgba(222,214,201,.35);padding:12px 17px;font-size:12px;transition:.3s;background:linear-gradient(135deg,rgba(255,255,255,.035),transparent);box-shadow:inset 0 1px rgba(255,255,255,.05)}.nav-cta:hover{border-color:var(--gold);background:rgba(197,165,116,.12);transform:translateY(-2px)}\n.hero{min-height:770px;display:grid;grid-template-columns:.9fr 1.1fr;align-items:center;gap:3vw;padding:72px 0 78px;position:relative;isolation:isolate}.hero:before{content:\"\";position:absolute;inset:10% -20% 0 18%;z-index:-1;background:radial-gradient(ellipse at 66% 42%,rgba(151,47,48,.17),transparent 38%),radial-gradient(ellipse at 72% 70%,rgba(78,99,126,.13),transparent 40%);filter:blur(30px)}.hero-content{position:relative;z-index:3;padding:22px 0}.eyebrow{font-size:10px;letter-spacing:.27em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:14px}.eyebrow:before{content:\"\";width:38px;height:1px;background:linear-gradient(90deg,var(--gold),rgba(197,165,116,.2))}.hero-kicker{margin-top:36px;font-family:Georgia,serif;font-size:11px;letter-spacing:.28em;color:#777e8b;text-transform:uppercase}.hero h1{font-size:clamp(58px,7.2vw,106px);letter-spacing:-.075em;line-height:.99;font-weight:500;margin:16px 0 26px;text-shadow:0 18px 45px rgba(0,0,0,.5)}.hero h1 span{display:block;color:#c7c0b5;background:linear-gradient(100deg,#f1eee9 4%,#aaa39a 50%,#626a78 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 8px 25px rgba(159,54,54,.15))}.hero-copy{max-width:445px;color:#a7a8ae;font-size:15px;line-height:2}.hero-meta{margin-top:39px;padding-top:20px;border-top:1px solid var(--line);display:flex;gap:clamp(18px,3vw,38px);flex-wrap:wrap;max-width:580px}.meta-label{display:block;font-size:9px;letter-spacing:.18em;color:#777e89;margin-bottom:8px}.meta-value{font-size:13px;color:#e2ded8}.hero-actions{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:34px}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:16px;background:linear-gradient(125deg,#bd383b,#7f1f29);color:white;padding:16px 22px;border:1px solid rgba(255,151,139,.35);font-size:13px;letter-spacing:.015em;transition:.3s;cursor:pointer;box-shadow:0 13px 35px rgba(112,25,34,.28),inset 0 1px rgba(255,255,255,.2);position:relative;overflow:hidden}.btn-primary:before{content:\"\";position:absolute;inset:-80% auto -80% -35%;width:24%;transform:rotate(25deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);transition:left .5s}.btn-primary:hover{background:linear-gradient(125deg,#d14a4b,#932b34);transform:translateY(-3px);box-shadow:0 18px 42px rgba(112,25,34,.42),inset 0 1px rgba(255,255,255,.2)}.btn-primary:hover:before{left:120%}.text-link{display:inline-flex;align-items:center;gap:11px;color:#c6c2bc;font-size:12px;transition:color .25s}.text-link:hover{color:var(--gold)}\n.hero-art{position:relative;min-height:620px;display:flex;align-items:center;justify-content:center;perspective:1500px;isolation:isolate}.scene-topline{position:absolute;top:10px;left:6%;font-size:9px;letter-spacing:.27em;color:#9a9ba2;z-index:5}.scene-index{position:absolute;bottom:18px;left:8%;font-family:Georgia,serif;font-size:10px;letter-spacing:.22em;color:rgba(231,222,208,.66);z-index:5}.scene-wrap{position:relative;width:min(100%,690px);height:610px;transform-style:preserve-3d;transform:rotateY(-8deg) rotateX(3deg);filter:drop-shadow(0 40px 55px rgba(0,0,0,.56));animation:sceneFloat 9s ease-in-out infinite}.scene-wrap:before{content:\"\";position:absolute;inset:12% 8% 5%;z-index:-1;border-radius:50%;background:rgba(141,48,51,.2);filter:blur(55px);transform:translateZ(-90px)}.castle-art{width:100%;height:100%;display:block;overflow:visible}.scene-glass{position:absolute;inset:0;pointer-events:none;transform-style:preserve-3d}.glass-orb{position:absolute;z-index:3;width:clamp(95px,12vw,160px);height:clamp(95px,12vw,160px);right:15%;top:8%;border-radius:50%;background:radial-gradient(circle at 31% 25%,rgba(255,239,211,.95) 0 2%,rgba(238,178,151,.85) 4%,rgba(135,45,55,.98) 24%,#341822 57%,#11131c 77%);box-shadow:inset -22px -25px 38px rgba(0,0,0,.8),inset 10px 12px 24px rgba(255,228,210,.24),0 26px 55px rgba(0,0,0,.58),0 0 65px rgba(175,45,57,.25);transform:translateZ(110px);animation:orbDrift 8s ease-in-out infinite}.glass-orb:before{content:\"\";position:absolute;inset:11%;border:1px solid rgba(255,226,206,.22);border-radius:50%;filter:blur(.2px)}.glass-orbit{position:absolute;z-index:4;width:clamp(150px,19vw,240px);height:clamp(66px,8vw,98px);right:8%;top:14%;border:1px solid rgba(214,186,153,.56);border-radius:50%;transform:translateZ(130px) rotateX(69deg) rotateZ(-24deg);box-shadow:0 0 22px rgba(197,165,116,.14),inset 0 0 12px rgba(197,165,116,.1)}.glass-shard{position:absolute;z-index:4;width:66px;height:118px;clip-path:polygon(50% 0,100% 38%,66% 100%,0 63%);background:linear-gradient(135deg,rgba(255,255,255,.42),rgba(114,136,164,.08) 42%,rgba(181,54,61,.2));border:1px solid rgba(255,255,255,.4);filter:drop-shadow(0 15px 18px rgba(0,0,0,.5));transform-style:preserve-3d}.shard-one{left:8%;top:30%;transform:translateZ(100px) rotate(26deg)}.shard-two{right:7%;bottom:21%;width:43px;height:84px;transform:translateZ(140px) rotate(-31deg);opacity:.72}.scene-label{position:absolute;z-index:5;right:0;bottom:16%;writing-mode:vertical-rl;font-family:Georgia,serif;font-size:9px;letter-spacing:.3em;color:rgba(221,214,205,.52)}.scene-caption{position:absolute;z-index:5;bottom:5%;left:9%;right:8%;display:flex;align-items:end;justify-content:space-between;gap:20px}.scene-caption strong{font-size:clamp(20px,3vw,31px);font-weight:500;letter-spacing:-.04em;text-shadow:0 5px 22px #000}.scene-caption span{font-size:9px;letter-spacing:.2em;color:#c9b99e;text-align:right}.hero-stamp{position:absolute;z-index:6;left:3%;top:20%;width:74px;height:74px;border:1px solid rgba(197,165,116,.7);border-radius:50%;display:grid;place-items:center;color:var(--gold);font-family:Georgia,serif;font-size:9px;letter-spacing:.14em;text-align:center;transform:translateZ(150px) rotate(12deg);background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.12),rgba(14,16,22,.78));box-shadow:0 14px 30px rgba(0,0,0,.35),inset 0 0 18px rgba(197,165,116,.1)}\n@keyframes sceneFloat{0%,100%{transform:rotateY(-8deg) rotateX(3deg) translateY(0)}50%{transform:rotateY(-5deg) rotateX(1deg) translateY(-12px)}}@keyframes orbDrift{0%,100%{transform:translateZ(110px) translateY(0)}50%{transform:translateZ(130px) translateY(-14px)}}\n.section{padding:88px 0;border-top:1px solid var(--line);position:relative}.section:before{content:\"\";position:absolute;top:-1px;left:0;width:20%;height:1px;background:linear-gradient(90deg,rgba(197,165,116,.65),transparent)}.section-head{display:flex;justify-content:space-between;align-items:end;gap:25px;margin-bottom:34px}.section-kicker{font-family:Georgia,serif;font-size:10px;letter-spacing:.25em;color:var(--gold);text-transform:uppercase}.section-title{font-size:clamp(32px,4.5vw,54px);font-weight:500;letter-spacing:-.055em;line-height:1.12;margin:10px 0 0}.muted{color:var(--muted)}.intro-strip{display:grid;grid-template-columns:1fr 1.1fr;gap:8vw;padding:50px 0;align-items:center}.intro-strip p{max-width:560px;color:#a7a8ae;line-height:2;font-size:14px}.line-cta{display:inline-flex;align-items:center;gap:13px;border-bottom:1px solid rgba(197,165,116,.55);padding-bottom:9px;font-size:12px;color:#e0d9ce;transition:.25s}.line-cta:hover{gap:20px;color:var(--gold)}\n.page-hero{padding:105px 0 76px;position:relative;border-bottom:1px solid var(--line);overflow:hidden;background:radial-gradient(ellipse at 82% 44%,rgba(132,39,47,.18),transparent 38%),radial-gradient(ellipse at 70% 0%,rgba(83,105,137,.13),transparent 45%)}.page-hero:after{content:\"\";position:absolute;right:2%;top:10%;width:34vw;height:34vw;border:1px solid rgba(197,165,116,.15);border-radius:50%;box-shadow:0 0 0 35px rgba(197,165,116,.025),0 0 0 70px rgba(197,165,116,.018);pointer-events:none}.page-hero h1{font-size:clamp(44px,7vw,88px);font-weight:500;letter-spacing:-.065em;line-height:1.08;margin:20px 0}.page-hero .lead{max-width:720px;color:#aaaab0;font-size:15px;line-height:2}.detail-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:7vw;padding:78px 0 94px;align-items:center}.detail-cover{min-height:480px;position:relative;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 62% 30%,rgba(155,52,55,.48),transparent 31%),linear-gradient(145deg,#303a4d,#121620 65%,#090b11);border:1px solid rgba(221,211,193,.22);box-shadow:20px 25px 0 -15px rgba(147,50,52,.22),0 28px 70px rgba(0,0,0,.36);transform:perspective(900px) rotateY(-4deg)}.detail-cover:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,transparent 25%,rgba(6,7,11,.95)),repeating-linear-gradient(115deg,transparent 0 40px,rgba(255,255,255,.025) 41px 42px)}.detail-cover:after{content:\"\";position:absolute;left:-10%;right:-10%;bottom:20%;height:32%;background:#080a10;clip-path:polygon(0 100%,0 65%,8% 65%,12% 34%,16% 67%,23% 28%,29% 66%,35% 20%,41% 69%,48% 35%,55% 70%,60% 22%,67% 64%,75% 31%,82% 70%,89% 19%,96% 67%,100% 55%,100% 100%);filter:drop-shadow(0 -8px 12px rgba(175,60,45,.3))}.detail-cover .cover-word{position:absolute;left:30px;right:25px;bottom:33px;font-size:clamp(29px,4vw,53px);line-height:1.04;letter-spacing:-.055em;text-shadow:0 5px 20px #000}.detail-cover .cover-top{position:absolute;top:26px;left:28px;color:#d1b787;font-family:Georgia,serif;font-size:10px;letter-spacing:.25em}.detail-info{align-self:center}.detail-info h2{font-size:clamp(32px,4vw,56px);line-height:1.15;font-weight:500;letter-spacing:-.055em;margin:14px 0 22px}.detail-info .desc{color:#aaaab0;line-height:2;max-width:640px}.detail-facts{display:flex;gap:34px;flex-wrap:wrap;margin:30px 0 34px;padding:21px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.episode-list{border-top:1px solid var(--line)}.episode-row{display:grid;grid-template-columns:76px 1fr auto;align-items:center;gap:20px;padding:24px 18px;border-bottom:1px solid var(--line);transition:background .25s,transform .25s;position:relative}.episode-row:before{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(150,43,48,.1),transparent 55%);opacity:0;transition:opacity .25s}.episode-row:hover{background:rgba(255,255,255,.025);transform:translateX(5px)}.episode-row:hover:before{opacity:1}.episode-no{font-family:Georgia,serif;font-size:29px;color:#777f8d;position:relative}.episode-title{font-size:17px;font-weight:500;position:relative}.episode-description{color:#858996;font-size:12px;margin-top:5px;position:relative}.episode-open{display:flex;align-items:center;gap:10px;color:#d0b68d;font-size:11px;letter-spacing:.08em;position:relative}.empty-state{border:1px solid rgba(197,165,116,.2);padding:56px 24px;text-align:center;color:#9b9da5;background:linear-gradient(145deg,rgba(255,255,255,.025),transparent)}.empty-state strong{display:block;color:#e8e3dd;font-size:18px;font-weight:500;margin:12px 0 6px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;padding:70px 0}.teaser-card{border:1px solid rgba(221,211,193,.17);background:linear-gradient(145deg,#171d28,#0d1017);box-shadow:0 18px 45px rgba(0,0,0,.24);transition:transform .3s,border-color .3s}.teaser-card:hover{transform:translateY(-5px);border-color:rgba(197,165,116,.4)}.video-wrap{aspect-ratio:16/9;background:#090a0e;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#777;font-size:11px;letter-spacing:.15em}.teaser-content{padding:24px}.teaser-content h3{font-size:20px;font-weight:500;margin-bottom:8px}.teaser-content p{font-size:13px;color:#9c9fa9;margin:0;line-height:1.8}\n.reader-head{padding:32px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}.reader-head h1{font-size:28px;font-weight:500;margin:5px 0}.reader-images{max-width:940px;margin:50px auto 85px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#17191f;box-shadow:0 18px 55px rgba(0,0,0,.24)}.reader-empty{max-width:680px;margin:60px auto;text-align:center;padding:55px 30px;border:1px dashed var(--line);color:#aaa}\n.footer{border-top:1px solid var(--line);padding:34px 0;color:#858995;font-size:10px;letter-spacing:.11em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,rgba(160,52,55,.2),transparent 48%),#090b11}.login-card{width:min(100%,440px);padding:44px;border:1px solid rgba(221,211,193,.19);background:linear-gradient(145deg,rgba(30,35,47,.94),rgba(12,14,21,.96));box-shadow:0 24px 90px rgba(0,0,0,.55),inset 0 1px rgba(255,255,255,.06)}.login-card .brand{margin-bottom:46px}.login-card h1{font-size:32px;font-weight:500;margin:0 0 8px}.login-card p{color:#969aa4;font-size:13px;margin-bottom:30px}.field{display:flex;flex-direction:column;gap:8px;margin:0 0 18px}.field label{font-size:12px;color:#d0c8bb}.field input,.field textarea,.field select{width:100%;background:#0c0f16;color:#f3f0eb;border:1px solid rgba(255,255,255,.16);padding:13px 14px;outline:none;border-radius:0}.field input:focus,.field textarea:focus,.field select:focus{border-color:#ae6865;box-shadow:0 0 0 3px rgba(169,54,53,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:11px;color:#7f8490}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px}.alert{padding:12px 14px;border:1px solid rgba(210,74,69,.45);background:rgba(169,54,53,.13);color:#edb5b1;font-size:12px;margin:0 0 20px}.alert.success{border-color:rgba(120,165,130,.35);background:rgba(65,120,80,.12);color:#bad4be}\n.dash-shell{min-height:100vh}.dash-top{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;background:rgba(10,12,18,.95);backdrop-filter:blur(16px);z-index:4}.dash-body{display:grid;grid-template-columns:245px minmax(0,1fr);max-width:1480px;margin:auto;min-height:calc(100vh - 72px)}.dash-side{border-right:1px solid var(--line);padding:34px 20px}.dash-side .side-title{font-size:10px;color:#858995;letter-spacing:.18em;margin:0 12px 18px}.dash-side a{display:flex;align-items:center;gap:13px;padding:12px 13px;color:#aaaeb8;font-size:13px;margin:3px 0;border:1px solid transparent}.dash-side a:hover,.dash-side a.active{color:#fff;background:#1b202b;border-color:rgba(221,211,193,.12)}.dash-side a.active svg{color:#d0ae7d}.dash-main{padding:42px clamp(24px,5vw,70px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:32px}.dash-title h1{font-size:32px;font-weight:500;letter-spacing:-.04em;margin:0}.dash-title p{font-size:13px;color:#9298a3;margin:5px 0 0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:32px}.stat{padding:22px;border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#1a202b,#11151e)}.stat span{display:block;color:#9297a2;font-size:11px}.stat strong{display:block;font-size:30px;font-weight:500;margin-top:7px}.panel{border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#171d27,#11151d);padding:26px;margin-bottom:22px;box-shadow:0 15px 35px rgba(0,0,0,.12)}.panel h2{font-size:18px;font-weight:500;margin:0 0 6px}.panel .panel-sub{color:#9297a2;font-size:12px;margin:0 0 22px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:500}.content-row small{display:block;color:#898e99;margin-top:4px;font-size:11px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#d8d4ce;border:1px solid rgba(255,255,255,.2);padding:9px 13px;font-size:11px;cursor:pointer}.btn-secondary:hover{background:#252b37}.btn-danger{color:#e1aaa5;border-color:rgba(210,74,69,.4)}.status-pill{font-size:10px;letter-spacing:.08em;padding:5px 8px;border:1px solid rgba(255,255,255,.18);color:#b9b6b1}.status-pill.live{border-color:rgba(127,166,134,.4);color:#b7d3bd}.item-form{border-top:1px solid var(--line);padding:22px 0}.item-form h3{font-size:15px;font-weight:500;margin:0 0 18px}.checkline{display:flex;align-items:center;gap:9px;color:#bdb9b5;font-size:12px}.checkline input{accent-color:#a93635}.dash-footnote{color:#777d89;font-size:11px;margin-top:30px}\n@media(max-width:980px){.hero{grid-template-columns:.9fr 1.1fr;gap:0}.hero h1{font-size:clamp(58px,7vw,82px)}.hero-art{min-height:520px}.scene-wrap{height:520px}.hero-stamp{left:0}.detail-grid{gap:4vw}.dash-body{grid-template-columns:200px minmax(0,1fr)}.dash-side{padding:25px 12px}.dash-main{padding:34px 24px}}\n@media(max-width:700px){.wrap{width:min(calc(100% - 36px),var(--max))}.topbar{height:72px}.brand-mark{width:36px;height:36px}.navlinks{display:none}.nav-cta{padding:9px 11px;font-size:11px}.hero{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:48px 0 54px;min-height:0}.hero-content{padding:0}.hero-kicker{margin-top:28px;font-size:9px}.hero h1{font-size:clamp(59px,15vw,82px);margin:13px 0 20px}.hero-copy{font-size:13px;max-width:340px;line-height:1.85}.hero-meta{gap:17px 23px;margin-top:27px;padding-top:17px}.meta-label{font-size:8px;margin-bottom:5px}.meta-value{font-size:11px}.hero-actions{margin-top:25px;gap:16px}.btn-primary{padding:14px 16px;font-size:12px;gap:10px}.text-link{font-size:11px}.hero-art{min-height:390px;margin:18px -8px 0;overflow:visible}.scene-topline{left:7%;top:2px;font-size:7px;letter-spacing:.18em}.scene-wrap{height:390px;width:100%;transform:rotateY(-5deg) rotateX(3deg)}.glass-orb{width:94px;height:94px;right:18%;top:9%}.glass-orbit{width:150px;height:56px;right:10%;top:14%}.glass-shard{width:43px;height:84px}.shard-one{left:6%;top:28%}.shard-two{right:5%;bottom:20%}.scene-label{right:2%;bottom:20%;font-size:7px}.scene-caption{bottom:4%;left:9%;right:9%}.scene-caption strong{font-size:19px}.scene-caption span{font-size:7px}.hero-stamp{width:58px;height:58px;left:3%;top:19%;font-size:7px}.section{padding:57px 0}.intro-strip{grid-template-columns:1fr;gap:16px;padding:26px 0}.intro-strip p{font-size:13px}.section-title{font-size:38px}.page-hero{padding:58px 0 45px}.page-hero h1{font-size:45px}.page-hero .lead{font-size:13px}.page-hero:after{width:60vw;height:60vw;right:-10%}.detail-grid{grid-template-columns:1fr;gap:32px;padding:42px 0 58px}.detail-cover{min-height:340px;transform:none}.detail-info h2{font-size:38px}.detail-facts{gap:20px;margin:22px 0 27px}.episode-row{grid-template-columns:42px 1fr auto;gap:12px;padding:18px 8px}.episode-no{font-size:22px}.episode-title{font-size:14px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:38px 0}.reader-head{align-items:flex-start;flex-direction:column}.reader-images{margin:28px auto 54px;padding:0}.footer-inner{flex-direction:column;gap:8px}.login-card{padding:30px 24px}.dash-top{padding:0 16px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:4px;border-right:0;border-bottom:1px solid var(--line);padding:8px 12px;position:sticky;top:72px;background:#10131b;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:9px 11px;margin:0;font-size:11px}.dash-main{padding:28px 16px}.dash-title h1{font-size:27px}.stats{gap:8px}.stat{padding:13px}.stat strong{font-size:24px}.stat span{font-size:10px}.panel{padding:18px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition:none!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function fantasyScene() { return "<svg class=\"castle-art\" viewBox=\"0 0 900 760\" role=\"img\" aria-label=\"ปราสาทยุคกลางใต้ดวงจันทร์สีแดง\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n <linearGradient id=\"night\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\"><stop stop-color=\"#303b51\"/><stop offset=\".42\" stop-color=\"#171c2b\"/><stop offset=\"1\" stop-color=\"#090c14\"/></linearGradient>\n <radialGradient id=\"moon\"><stop stop-color=\"#f4c7a8\"/><stop offset=\".32\" stop-color=\"#c46c61\"/><stop offset=\".67\" stop-color=\"#6f2937\"/><stop offset=\"1\" stop-color=\"#211722\"/></radialGradient>\n <linearGradient id=\"stone\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#475064\"/><stop offset=\".43\" stop-color=\"#202838\"/><stop offset=\"1\" stop-color=\"#090d16\"/></linearGradient>\n <linearGradient id=\"stoneLight\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#657086\"/><stop offset=\"1\" stop-color=\"#222a38\"/></linearGradient>\n <linearGradient id=\"fire\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#e49a68\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#7c2631\" stop-opacity=\"0\"/></linearGradient>\n <radialGradient id=\"fog\"><stop stop-color=\"#9aa1ad\" stop-opacity=\".25\"/><stop offset=\"1\" stop-color=\"#9aa1ad\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"blur\"><feGaussianBlur stdDeviation=\"22\"/></filter>\n <filter id=\"glow\"><feGaussianBlur stdDeviation=\"8\"/></filter>\n</defs>\n<rect width=\"900\" height=\"760\" fill=\"url(#night)\"/>\n<path d=\"M0 280C145 180 236 283 368 200S649 160 900 236V500H0Z\" fill=\"#637087\" opacity=\".17\" filter=\"url(#blur)\"/>\n<path d=\"M0 355C120 278 220 341 335 272S590 267 900 318\" fill=\"none\" stroke=\"#a2a7b4\" stroke-opacity=\".12\" stroke-width=\"22\" filter=\"url(#blur)\"/>\n<g fill=\"#e5d8cb\" opacity=\".6\">\n <circle cx=\"102\" cy=\"124\" r=\"2\"/><circle cx=\"170\" cy=\"88\" r=\"1.5\"/><circle cx=\"286\" cy=\"151\" r=\"1.4\"/><circle cx=\"372\" cy=\"82\" r=\"1.5\"/><circle cx=\"462\" cy=\"126\" r=\"1.8\"/><circle cx=\"742\" cy=\"105\" r=\"1.5\"/><circle cx=\"810\" cy=\"206\" r=\"1.6\"/><circle cx=\"666\" cy=\"58\" r=\"1.4\"/><circle cx=\"560\" cy=\"74\" r=\"1.2\"/>\n</g>\n<circle cx=\"655\" cy=\"208\" r=\"145\" fill=\"#a23d48\" opacity=\".18\" filter=\"url(#blur)\"/>\n<circle cx=\"655\" cy=\"205\" r=\"100\" fill=\"url(#moon)\" opacity=\".95\"/>\n<circle cx=\"655\" cy=\"205\" r=\"100\" fill=\"none\" stroke=\"#e5c0a5\" stroke-opacity=\".3\"/>\n<ellipse cx=\"655\" cy=\"205\" rx=\"166\" ry=\"44\" fill=\"none\" stroke=\"#cda984\" stroke-opacity=\".43\" stroke-width=\"2\" transform=\"rotate(-19 655 205)\"/>\n<ellipse cx=\"655\" cy=\"205\" rx=\"194\" ry=\"56\" fill=\"none\" stroke=\"#9cabbc\" stroke-opacity=\".12\" stroke-width=\"12\" transform=\"rotate(-19 655 205)\"/>\n<path d=\"M0 432L80 364 124 399 192 326 260 393 328 342 402 410 480 343 553 393 628 330 703 402 779 355 900 419V610H0Z\" fill=\"#151d2a\"/>\n<path d=\"M0 473L100 410 168 455 250 375 321 450 411 390 490 447 582 375 657 446 760 390 900 464V650H0Z\" fill=\"#0d1420\"/>\n<path d=\"M0 533L110 493 185 515 276 460 364 520 448 471 552 528 635 469 740 517 826 470 900 505V760H0Z\" fill=\"#0a0e16\"/>\n<g opacity=\".72\" fill=\"#111a27\">\n <path d=\"M80 499V388H118V499Z\"/><path d=\"M74 390L99 340 124 390Z\"/><path d=\"M140 500V423H180V500Z\"/><path d=\"M135 425L160 375 185 425Z\"/><path d=\"M730 496V390H772V496Z\"/><path d=\"M724 393L751 330 778 393Z\"/><path d=\"M803 506V427H844V506Z\"/><path d=\"M797 430L823 375 850 430Z\"/>\n</g>\n<g>\n <path d=\"M142 579V469H755V579Z\" fill=\"url(#stone)\"/>\n <path d=\"M130 470H769V497H130Z\" fill=\"#384356\"/>\n <path d=\"M130 470L145 451H754L769 470Z\" fill=\"url(#stoneLight)\"/>\n <path d=\"M151 450V415H178V450M204 450V415H231V450M257 450V415H284V450M310 450V415H337V450M363 450V415H390V450M416 450V415H443V450M469 450V415H496V450M522 450V415H549V450M575 450V415H602V450M628 450V415H655V450M681 450V415H708V450\" fill=\"#303b4e\"/>\n <path d=\"M340 469V356H568V469Z\" fill=\"#252f40\"/>\n <path d=\"M330 359L454 280 580 359Z\" fill=\"#313d51\"/>\n <path d=\"M358 359L454 300 551 359Z\" fill=\"#111a29\"/>\n <path d=\"M417 469V395Q454 350 491 395V469Z\" fill=\"#080d15\"/>\n <path d=\"M392 469V404H414V469M494 469V404H516V469Z\" fill=\"#0d1420\"/>\n <path d=\"M353 356V270H395V356Z\" fill=\"url(#stone)\"/>\n <path d=\"M347 272L374 207 401 272Z\" fill=\"#1c2738\"/>\n <path d=\"M359 272L374 226 389 272Z\" fill=\"#48536a\" opacity=\".65\"/>\n <path d=\"M517 356V270H559V356Z\" fill=\"url(#stone)\"/>\n <path d=\"M511 272L538 207 565 272Z\" fill=\"#1c2738\"/>\n <path d=\"M523 272L538 226 553 272Z\" fill=\"#48536a\" opacity=\".65\"/>\n <path d=\"M280 469V328H337V469Z\" fill=\"url(#stoneLight)\"/>\n <path d=\"M272 329L308 248 345 329Z\" fill=\"#222d3e\"/>\n <path d=\"M288 329L308 269 329 329Z\" fill=\"#667187\" opacity=\".5\"/>\n <path d=\"M571 469V328H628V469Z\" fill=\"url(#stoneLight)\"/>\n <path d=\"M563 329L600 248 636 329Z\" fill=\"#222d3e\"/>\n <path d=\"M580 329L600 269 621 329Z\" fill=\"#667187\" opacity=\".5\"/>\n <path d=\"M225 469V390H264V469Z\" fill=\"#1d293a\"/><path d=\"M218 391L244 335 270 391Z\" fill=\"#2c394c\"/>\n <path d=\"M644 469V390H684V469Z\" fill=\"#1d293a\"/><path d=\"M637 391L664 335 691 391Z\" fill=\"#2c394c\"/>\n <path d=\"M445 287V234H464V287Z\" fill=\"#3f4c61\"/><path d=\"M440 236L454 194 469 236Z\" fill=\"#222f42\"/>\n <g fill=\"#c77f68\" opacity=\".75\">\n  <path d=\"M372 395h7v19h-7zM381 395h7v19h-7zM530 395h7v19h-7zM539 395h7v19h-7zM300 360h7v19h-7zM610 360h7v19h-7zM451 320h7v18h-7z\"/>\n </g>\n <g fill=\"#e19b68\" opacity=\".85\" filter=\"url(#glow)\">\n  <circle cx=\"376\" cy=\"404\" r=\"5\"/><circle cx=\"534\" cy=\"404\" r=\"5\"/><circle cx=\"303\" cy=\"369\" r=\"5\"/><circle cx=\"613\" cy=\"369\" r=\"5\"/><circle cx=\"454\" cy=\"328\" r=\"5\"/>\n </g>\n</g>\n<path d=\"M0 555C130 513 224 572 334 534S573 505 690 548 820 535 900 500V760H0Z\" fill=\"#080c13\"/>\n<path d=\"M0 600C150 554 235 620 370 575S650 565 900 590\" fill=\"none\" stroke=\"#a94749\" stroke-opacity=\".45\" stroke-width=\"3\" filter=\"url(#glow)\"/>\n<path d=\"M0 648C160 585 285 656 427 609S714 604 900 626\" fill=\"none\" stroke=\"#8997a9\" stroke-opacity=\".18\" stroke-width=\"17\" filter=\"url(#blur)\"/>\n<ellipse cx=\"438\" cy=\"648\" rx=\"420\" ry=\"110\" fill=\"url(#fog)\" opacity=\".8\"/>\n<g fill=\"url(#fire)\" opacity=\".33\">\n <path d=\"M113 600q-20-40 0-72 15 38 0 72M183 619q-16-46 8-82 9 43-8 82M724 603q-20-40 2-73 17 37-2 73M806 618q-12-48 13-85 5 42-13 85\"/>\n</g>\n<path d=\"M0 715Q180 655 340 704T670 693T900 711V760H0Z\" fill=\"#070a10\"/>\n</svg>"; }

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
  const footer = '<footer class="footer"><div class="wrap footer-inner"><span>© COMIC PRESENTATION</span><span>จัดทำโดย ' + escapeHtml(DEFAULT_SETTINGS.penName) + '</span></div></footer>';
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600;700&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=3d-20261207"></head><body>' + nav + content + footer + '</body></html>';
}
function renderHome(s) {
  const content = '<main><section class="wrap hero"><div class="hero-content"><div class="eyebrow">' + escapeHtml(s.heroEyebrow) + '</div><div class="hero-kicker">A COMIC PRESENTATION · 001</div><h1>ส่งงาน<span>คอมมิค</span></h1><p class="hero-copy">' + escapeHtml(s.homeIntro) + '</p><div class="hero-meta"><div><span class="meta-label">จัดทำโดย</span><span class="meta-value">' + escapeHtml(s.authorName) + '</span></div><div><span class="meta-label">นามปากกา</span><span class="meta-value">' + escapeHtml(s.penName) + '</span></div><div><span class="meta-label">นำเสนอ</span><span class="meta-value">' + escapeHtml(s.teacherName) + '</span></div></div><div class="hero-actions"><a class="btn-primary" href="/comic">Click เพื่ออ่านคอมมิคได้เลยค่ะ ' + icon("arrow", 17) + '</a><a class="text-link" href="/teaser">' + icon("play", 15) + ' รับชม Teaser</a></div></div><div class="hero-art"><div class="scene-topline">DARK HISTORY · CENTRAL EUROPE · 1484</div><div class="scene-wrap">' + fantasyScene() + '<div class="scene-glass"><div class="glass-orb"></div><div class="glass-orbit"></div><div class="glass-shard shard-one"></div><div class="glass-shard shard-two"></div></div><div class="scene-caption"><strong>' + escapeHtml(s.comicTitle) + '</strong><span>' + escapeHtml(s.comicTag) + '</span></div></div><div class="hero-stamp">ORIGINAL<br>COMIC<br>PROJECT</div><div class="scene-label">A STORY BEYOND THE SHADOW</div><div class="scene-index">FIG. 01 — THE WITCH HOUR</div></div></section><section class="section"><div class="wrap intro-strip"><div><span class="section-kicker">THE PROJECT / 001</span><h2 class="section-title">ทุกเรื่องราว<br>มีเงาที่ซ่อนอยู่</h2></div><div><p>พื้นที่นำเสนอผลงานคอมมิคที่รวบรวมตัวอย่าง เนื้อเรื่อง และตอนต่าง ๆ ไว้ในที่เดียว เปิดประตูสู่เรื่องราวในยุคที่ความเชื่อ ความหวาดกลัว และความจริงเดินสวนทางกัน</p><a class="line-cta" href="/comic">เข้าสู่หน้าคอมมิค ' + icon("arrow", 16) + '</a></div></div></section><section class="section"><div class="wrap section-head"><div><span class="section-kicker">FIRST LOOK</span><h2 class="section-title">' + escapeHtml(s.teaserTitle) + '</h2></div><a class="line-cta" href="/teaser">ดู Teaser ' + icon("arrow", 16) + '</a></div></section></main>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=3d-20261207"></head><body><main class="login-screen"><section class="login-card"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">ADMINISTRATION</span></span></a><div class="eyebrow">PRIVATE WORKSPACE</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>' + message + '<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ ' + icon("arrow", 17) + '</button></form><div style="margin-top:26px"><a class="text-link" href="/"> ' + icon("arrow", 14) + ' กลับหน้าเว็บไซต์</a></div></section></main></body></html>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=3d-20261207"></head><body>' + content + '</body></html>';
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