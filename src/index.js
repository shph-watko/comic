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
  const css = "\n:root{color-scheme:dark;--bg:#08090c;--surface:#111318;--panel:#171a21;--line:rgba(232,224,208,.14);--muted:#92949c;--text:#ede9e1;--brass:#b89a6c;--wine:#7e292e;--max:1360px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--bg)}body{margin:0;overflow-x:hidden;background:#08090c;color:var(--text);font-family:\"Anuphan\",\"IBM Plex Sans Thai\",\"Noto Sans Thai\",sans-serif;font-size:15px;line-height:1.7;-webkit-font-smoothing:antialiased}body:before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.11;background-image:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 190 190' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E\")}body>*{position:relative;z-index:1}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#733037;color:#fff}.wrap{width:min(calc(100% - 64px),var(--max));margin-inline:auto}\n.topbar{height:84px;display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--line);position:relative}.topbar:after{content:\"\";position:absolute;bottom:-1px;left:0;width:140px;height:1px;background:linear-gradient(90deg,var(--brass),transparent)}.brand{display:flex;align-items:center;gap:13px;font-size:12px;letter-spacing:.25em;font-weight:700}.brand-mark{width:39px;height:39px;border:1px solid rgba(184,154,108,.6);display:grid;place-items:center;font-family:Georgia,serif;font-size:22px;color:#d2bd99;box-shadow:inset 0 0 14px rgba(184,154,108,.08)}.brand span:last-child{line-height:1.3}.navlinks{display:flex;align-items:center;gap:38px;color:#a8a7a2;font-size:10px;letter-spacing:.2em}.navlinks a{position:relative;padding:10px 0;transition:color .25s}.navlinks a:after{content:\"\";position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--brass);transition:width .25s}.navlinks a:hover,.navlinks a.active{color:#f4eee3}.navlinks a:hover:after,.navlinks a.active:after{width:100%}.nav-cta{display:inline-flex;align-items:center;gap:15px;border:1px solid rgba(225,216,199,.27);padding:11px 16px;font-size:11px;letter-spacing:.06em;background:linear-gradient(135deg,rgba(255,255,255,.035),transparent);transition:.25s}.nav-cta:hover{border-color:var(--brass);background:rgba(184,154,108,.09)}\n.home-hero{position:relative;min-height:790px;display:grid;grid-template-columns:.82fr 1.18fr;gap:2vw;align-items:center;padding:70px 0 82px;isolation:isolate}.home-hero:before{content:\"\";position:absolute;z-index:-1;inset:0 -20vw;background:radial-gradient(ellipse at 72% 45%,rgba(96,57,47,.21),transparent 37%),radial-gradient(ellipse at 23% 45%,rgba(81,86,103,.12),transparent 35%),linear-gradient(90deg,#08090c 0%,rgba(8,9,12,.96) 35%,rgba(8,9,12,.35) 78%,#08090c 100%)}.home-copy{position:relative;z-index:4;padding:22px 0 28px}.overline{display:flex;align-items:center;gap:13px;color:var(--brass);font-family:Georgia,serif;font-size:9px;letter-spacing:.28em;text-transform:uppercase}.overline:before{content:\"\";display:block;width:35px;height:1px;background:var(--brass)}.hero-number{margin-top:46px;color:#777b83;font-family:Georgia,serif;font-size:10px;letter-spacing:.24em}.home-title{font-size:clamp(62px,7.5vw,110px);line-height:.98;font-weight:500;letter-spacing:-.075em;margin:14px 0 26px;color:#f1eee8;text-shadow:0 12px 36px rgba(0,0,0,.45)}.home-title span{display:block;color:#b9b0a1;font-weight:300;letter-spacing:-.06em}.home-intro{max-width:440px;color:#a5a5a8;line-height:2;font-size:14px}.maker-line{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;max-width:535px;border-top:1px solid var(--line);margin-top:39px;padding-top:17px}.maker-label{display:block;color:#747983;font-size:9px;letter-spacing:.13em;margin-bottom:7px}.maker-value{display:block;color:#e2ddd4;font-size:12px;white-space:normal}.home-actions{display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-top:33px}.btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:15px;padding:15px 20px;background:linear-gradient(125deg,#8b3034,#5d1c25);border:1px solid rgba(190,128,111,.42);color:#fff;font-size:12px;letter-spacing:.02em;box-shadow:0 15px 38px rgba(67,18,23,.28),inset 0 1px rgba(255,255,255,.13);position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s,background .25s;cursor:pointer}.btn-primary:hover{transform:translateY(-3px);background:linear-gradient(125deg,#a13b3e,#70242d);box-shadow:0 20px 45px rgba(67,18,23,.4),inset 0 1px rgba(255,255,255,.16)}.text-link{display:inline-flex;align-items:center;gap:10px;color:#c4bfb5;font-size:12px;transition:color .2s}.text-link:hover{color:var(--brass)}\n.artifact-stage{height:660px;min-width:0;position:relative;display:flex;align-items:center;justify-content:center;perspective:1800px;isolation:isolate}.gallery-glow{position:absolute;left:16%;right:7%;top:13%;bottom:8%;z-index:-1;background:radial-gradient(ellipse at 50% 55%,rgba(150,105,75,.2),transparent 47%),radial-gradient(ellipse at 46% 76%,rgba(76,87,105,.2),transparent 46%);filter:blur(35px)}.gallery-wall{position:absolute;inset:4% 2% 10%;border-left:1px solid rgba(208,190,159,.1);border-right:1px solid rgba(208,190,159,.07);background:linear-gradient(90deg,rgba(255,255,255,.025),transparent 18%,transparent 80%,rgba(255,255,255,.018)),repeating-linear-gradient(90deg,transparent 0 112px,rgba(255,255,255,.014) 113px 114px);transform:perspective(900px) rotateY(-5deg);box-shadow:inset 0 0 90px rgba(0,0,0,.38)}.gallery-wall:before{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,12,.1),transparent 35%,rgba(8,9,12,.7))}.artifact-object{position:relative;width:min(91%,700px);height:590px;transform-style:preserve-3d;transform:rotateY(-22deg) rotateX(8deg) rotateZ(-5deg);animation:artifactHover 8s ease-in-out infinite;filter:drop-shadow(30px 44px 35px rgba(0,0,0,.68))}.artifact-object:before{content:\"\";position:absolute;left:8%;right:8%;bottom:4%;height:18%;border-radius:50%;background:rgba(0,0,0,.85);filter:blur(24px);transform:translateZ(-60px)}.folio-pages{position:absolute;left:19%;top:7%;width:64%;height:78%;border-radius:8px 17px 16px 7px;transform:translateZ(0);background:repeating-linear-gradient(0deg,#b7ae9b 0 2px,#e0d6c1 2px 3px,#8e8576 3px 4px);box-shadow:12px 16px 0 #4c443a,19px 23px 0 #27251f,25px 28px 0 #151616,31px 33px 27px rgba(0,0,0,.72);clip-path:polygon(2% 1%,100% 0,97% 97%,0 100%)}.folio-pages:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(46,36,28,.9),transparent 7%,transparent 93%,rgba(31,27,22,.55)),linear-gradient(180deg,rgba(255,255,255,.35),transparent 8%,transparent 92%,rgba(0,0,0,.38))}.folio-cover{position:absolute;left:14%;top:3%;width:67%;height:81%;border-radius:7px 15px 13px 7px;transform:translateZ(27px);transform-style:preserve-3d;background:linear-gradient(135deg,#34332e 0%,#1c1e20 26%,#101216 66%,#292520 100%);box-shadow:inset 4px 3px 4px rgba(255,255,255,.15),inset -7px -9px 14px rgba(0,0,0,.75),8px 11px 0 #171717,13px 17px 0 #090a0b,19px 23px 27px rgba(0,0,0,.65);border:1px solid rgba(197,170,127,.38)}.folio-cover:before{content:\"\";position:absolute;inset:12px;border:1px solid rgba(190,161,119,.38);border-radius:3px;box-shadow:inset 0 0 0 3px rgba(190,161,119,.035),0 0 0 1px rgba(0,0,0,.6)}.folio-cover:after{content:\"\";position:absolute;inset:22px;background:repeating-linear-gradient(145deg,transparent 0 24px,rgba(221,202,166,.022) 25px 26px);pointer-events:none}.cover-art{position:absolute;inset:7% 8%;width:84%;height:86%;z-index:1;overflow:visible;filter:drop-shadow(0 5px 6px rgba(0,0,0,.65))}.cover-copy{position:absolute;z-index:2;left:10%;right:8%;bottom:9%;text-align:center;color:#e0d0b0;text-shadow:0 3px 10px rgba(0,0,0,.9)}.cover-copy small{display:block;font-family:Georgia,serif;font-size:8px;letter-spacing:.34em;color:#b99b6b;margin-bottom:12px}.cover-copy strong{display:block;font-size:clamp(18px,2.7vw,31px);font-weight:500;letter-spacing:-.04em;line-height:1.17}.cover-copy span{display:block;font-family:Georgia,serif;font-size:8px;letter-spacing:.24em;color:#a99a7e;margin-top:12px}.folio-spine{position:absolute;left:8.5%;top:5%;width:8%;height:78%;z-index:3;transform:translateZ(31px) rotateY(-15deg);transform-origin:right;background:linear-gradient(90deg,#0c0d0f,#484239 28%,#1b1c1c 54%,#0b0d10 100%);box-shadow:inset 0 0 0 1px rgba(195,169,127,.32),7px 0 14px rgba(0,0,0,.38)}.folio-spine:before,.folio-spine:after{content:\"\";position:absolute;left:20%;right:20%;height:1px;background:rgba(196,166,119,.65);box-shadow:0 6px rgba(196,166,119,.22),0 -6px rgba(196,166,119,.22)}.folio-spine:before{top:12%}.folio-spine:after{bottom:12%}.artifact-plinth{position:absolute;left:9%;right:5%;bottom:3%;height:75px;z-index:-1;transform:translateZ(-65px) rotateX(65deg);background:linear-gradient(180deg,#44413a,#111316 70%);border:1px solid rgba(198,177,143,.2);box-shadow:0 25px 35px rgba(0,0,0,.6),inset 0 2px rgba(255,255,255,.1)}.artifact-plinth:before{content:\"\";position:absolute;inset:10px;border:1px solid rgba(198,177,143,.19)}.gallery-label{position:absolute;right:0;bottom:5%;font-family:Georgia,serif;font-size:9px;letter-spacing:.25em;color:#9c927e;writing-mode:vertical-rl}.gallery-number{position:absolute;left:3%;bottom:4%;font-family:Georgia,serif;font-size:9px;color:#8d8b85;letter-spacing:.2em}.artifact-side-note{position:absolute;right:5%;top:7%;font-family:Georgia,serif;color:rgba(204,181,146,.66);font-size:9px;letter-spacing:.22em;writing-mode:vertical-rl}.artifact-screw{position:absolute;width:7px;height:7px;border-radius:50%;z-index:4;background:radial-gradient(circle at 35% 30%,#d6c7a7,#625846 48%,#171717 72%);box-shadow:0 1px 3px #000}.screw-a{left:16%;top:7%}.screw-b{right:12%;top:7%}.screw-c{left:16%;bottom:12%}.screw-d{right:12%;bottom:12%}\n@keyframes artifactHover{0%,100%{transform:rotateY(-22deg) rotateX(8deg) rotateZ(-5deg) translateY(0)}50%{transform:rotateY(-18deg) rotateX(6deg) rotateZ(-4deg) translateY(-10px)}}\n.archive-caption{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:-5px;padding:18px 3% 0;color:#8c8d92;font-size:9px;letter-spacing:.18em;text-transform:uppercase}.archive-caption strong{font-family:Georgia,serif;color:#c9b99d;font-size:10px;font-weight:400}\n.home-divider{border-top:1px solid var(--line);position:relative}.home-divider:before{content:\"\";position:absolute;top:-1px;left:0;width:150px;height:1px;background:var(--brass)}.editorial-band{padding:90px 0;display:grid;grid-template-columns:.75fr 1.25fr;gap:9vw;align-items:center}.editorial-title{font-size:clamp(36px,5vw,65px);line-height:1.08;letter-spacing:-.06em;font-weight:400;margin:14px 0}.editorial-copy{color:#a5a5a7;max-width:650px;line-height:2;font-size:14px}.editorial-copy p{margin:0 0 24px}.feature-row{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.feature-card{min-height:250px;padding:42px;background:linear-gradient(135deg,#15171d,#0b0d12);display:flex;flex-direction:column;justify-content:space-between;transition:background .25s}.feature-card:hover{background:linear-gradient(135deg,#20222a,#101219)}.feature-index{font-family:Georgia,serif;color:var(--brass);font-size:10px;letter-spacing:.22em}.feature-card h3{font-size:28px;letter-spacing:-.04em;font-weight:400;margin:18px 0 7px}.feature-card p{max-width:420px;color:#96979d;font-size:13px;margin:0;line-height:1.9}.feature-link{display:flex;align-items:center;justify-content:space-between;color:#d2c7b5;font-size:11px;letter-spacing:.12em;margin-top:26px}\n.page-hero{padding:100px 0 70px;position:relative;border-bottom:1px solid var(--line);overflow:hidden;background:radial-gradient(ellipse at 80% 45%,rgba(106,51,44,.16),transparent 38%),linear-gradient(90deg,rgba(255,255,255,.015),transparent)}.page-hero h1{font-size:clamp(42px,7vw,84px);font-weight:400;letter-spacing:-.065em;line-height:1.1;margin:20px 0}.page-hero .lead{max-width:720px;color:#a7a7ab;font-size:14px;line-height:2}.section{padding:80px 0}.section-head{display:flex;justify-content:space-between;align-items:end;gap:25px;margin-bottom:32px}.section-kicker{font-family:Georgia,serif;font-size:10px;letter-spacing:.24em;color:var(--brass);text-transform:uppercase}.section-title{font-size:clamp(31px,4.5vw,52px);font-weight:400;letter-spacing:-.055em;line-height:1.12;margin:10px 0 0}.muted{color:var(--muted)}\n.detail-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:7vw;padding:70px 0 85px;align-items:center}.detail-cover{min-height:460px;position:relative;overflow:hidden;background:linear-gradient(150deg,#32312c,#14171b 70%,#090b0e);border:1px solid rgba(197,170,127,.24);box-shadow:18px 25px 0 -14px rgba(125,83,62,.3),0 24px 60px rgba(0,0,0,.36);transform:perspective(900px) rotateY(-4deg)}.detail-cover:before{content:\"\";position:absolute;inset:12px;border:1px solid rgba(190,161,119,.3);background:repeating-linear-gradient(145deg,transparent 0 28px,rgba(221,202,166,.02) 29px 30px)}.detail-cover:after{content:\"\";position:absolute;inset:24px;border:1px solid rgba(190,161,119,.12)}.detail-cover .cover-word{position:absolute;z-index:2;left:28px;right:25px;bottom:34px;font-size:clamp(29px,4vw,52px);line-height:1.04;letter-spacing:-.055em;color:#e0d2b7}.detail-cover .cover-top{position:absolute;z-index:2;top:28px;left:28px;color:#c5a574;font-family:Georgia,serif;font-size:10px;letter-spacing:.24em}.detail-info h2{font-size:clamp(32px,4vw,54px);line-height:1.17;font-weight:400;letter-spacing:-.055em;margin:14px 0 22px}.detail-info .desc{color:#aaaab0;line-height:2;max-width:640px}.detail-facts{display:flex;gap:30px;flex-wrap:wrap;margin:28px 0 33px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.meta-label{display:block;font-size:9px;letter-spacing:.16em;color:#777d86;margin-bottom:7px}.meta-value{font-size:13px;color:#e0d9ce}\n.episode-list{border-top:1px solid var(--line)}.episode-row{display:grid;grid-template-columns:76px 1fr auto;align-items:center;gap:20px;padding:22px 16px;border-bottom:1px solid var(--line);transition:background .25s,transform .25s}.episode-row:hover{background:rgba(255,255,255,.025);transform:translateX(4px)}.episode-no{font-family:Georgia,serif;font-size:28px;color:#777e88}.episode-title{font-size:16px;font-weight:500}.episode-description{color:#858a94;font-size:12px;margin-top:5px}.episode-open{display:flex;align-items:center;gap:10px;color:#c7aa7c;font-size:11px;letter-spacing:.08em}.empty-state{border:1px solid rgba(197,165,116,.18);padding:52px 24px;text-align:center;color:#9b9da5;background:linear-gradient(145deg,rgba(255,255,255,.025),transparent)}.empty-state strong{display:block;color:#e8e3dd;font-size:18px;font-weight:400;margin:12px 0 6px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:25px;padding:58px 0}.teaser-card{border:1px solid rgba(221,211,193,.15);background:linear-gradient(145deg,#171a21,#0c0e13);box-shadow:0 18px 45px rgba(0,0,0,.22);transition:transform .3s,border-color .3s}.teaser-card:hover{transform:translateY(-4px);border-color:rgba(197,165,116,.35)}.video-wrap{aspect-ratio:16/9;background:#090a0e;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#777;font-size:11px;letter-spacing:.15em}.teaser-content{padding:22px}.teaser-content h3{font-size:20px;font-weight:400;margin-bottom:8px}.teaser-content p{font-size:13px;color:#9c9fa9;margin:0;line-height:1.8}\n.reader-head{padding:30px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}.reader-head h1{font-size:27px;font-weight:400;margin:5px 0}.reader-images{max-width:940px;margin:48px auto 80px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#17191f;box-shadow:0 18px 55px rgba(0,0,0,.24)}.reader-empty{max-width:680px;margin:60px auto;text-align:center;padding:55px 30px;border:1px dashed var(--line);color:#aaa}\n.footer{border-top:1px solid var(--line);padding:32px 0;color:#858995;font-size:10px;letter-spacing:.11em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,rgba(116,42,45,.2),transparent 48%),#08090c}.login-card{width:min(100%,440px);padding:44px;border:1px solid rgba(221,211,193,.17);background:linear-gradient(145deg,rgba(27,30,37,.96),rgba(10,12,17,.98));box-shadow:0 24px 90px rgba(0,0,0,.55),inset 0 1px rgba(255,255,255,.05)}.login-card .brand{margin-bottom:46px}.login-card h1{font-size:32px;font-weight:400;margin:0 0 8px}.login-card p{color:#969aa4;font-size:13px;margin-bottom:30px}.field{display:flex;flex-direction:column;gap:8px;margin:0 0 18px}.field label{font-size:12px;color:#d0c8bb}.field input,.field textarea,.field select{width:100%;background:#0c0f14;color:#f3f0eb;border:1px solid rgba(255,255,255,.16);padding:13px 14px;outline:none;border-radius:0}.field input:focus,.field textarea:focus,.field select:focus{border-color:#ae6865;box-shadow:0 0 0 3px rgba(169,54,53,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:11px;color:#7f8490}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px}.alert{padding:12px 14px;border:1px solid rgba(210,74,69,.45);background:rgba(169,54,53,.13);color:#edb5b1;font-size:12px;margin:0 0 20px}.alert.success{border-color:rgba(120,165,130,.35);background:rgba(65,120,80,.12);color:#bad4be}\n.dash-shell{min-height:100vh}.dash-top{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;background:rgba(9,11,15,.95);backdrop-filter:blur(16px);z-index:4}.dash-body{display:grid;grid-template-columns:245px minmax(0,1fr);max-width:1480px;margin:auto;min-height:calc(100vh - 72px)}.dash-side{border-right:1px solid var(--line);padding:34px 20px}.dash-side .side-title{font-size:10px;color:#858995;letter-spacing:.18em;margin:0 12px 18px}.dash-side a{display:flex;align-items:center;gap:13px;padding:12px 13px;color:#aaaeb8;font-size:13px;margin:3px 0;border:1px solid transparent}.dash-side a:hover,.dash-side a.active{color:#fff;background:#1b2028;border-color:rgba(221,211,193,.12)}.dash-side a.active svg{color:#c6aa80}.dash-main{padding:42px clamp(24px,5vw,70px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:32px}.dash-title h1{font-size:32px;font-weight:400;letter-spacing:-.04em;margin:0}.dash-title p{font-size:13px;color:#9298a3;margin:5px 0 0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:32px}.stat{padding:22px;border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#1a2028,#11151d)}.stat span{display:block;color:#9297a2;font-size:11px}.stat strong{display:block;font-size:30px;font-weight:400;margin-top:7px}.panel{border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#171d26,#11151c);padding:26px;margin-bottom:22px;box-shadow:0 15px 35px rgba(0,0,0,.12)}.panel h2{font-size:18px;font-weight:400;margin:0 0 6px}.panel .panel-sub{color:#9297a2;font-size:12px;margin:0 0 22px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}.content-row strong{display:block;font-weight:500}.content-row small{display:block;color:#898e99;margin-top:4px;font-size:11px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#d8d4ce;border:1px solid rgba(255,255,255,.2);padding:9px 13px;font-size:11px;cursor:pointer}.btn-secondary:hover{background:#252b32}.btn-danger{color:#e1aaa5;border-color:rgba(210,74,69,.4)}.status-pill{font-size:10px;letter-spacing:.08em;padding:5px 8px;border:1px solid rgba(255,255,255,.18);color:#b9b6b1}.status-pill.live{border-color:rgba(127,166,134,.4);color:#b7d3bd}.item-form{border-top:1px solid var(--line);padding:22px 0}.item-form h3{font-size:15px;font-weight:400;margin:0 0 18px}.checkline{display:flex;align-items:center;gap:9px;color:#bdb9b5;font-size:12px}.checkline input{accent-color:#8b3034}.dash-footnote{color:#777d89;font-size:11px;margin-top:30px}\n@media(max-width:1050px){.home-hero{grid-template-columns:.84fr 1.16fr}.home-title{font-size:clamp(58px,7vw,84px)}.artifact-object{width:96%}.artifact-stage{height:590px}.detail-grid{gap:4vw}.dash-body{grid-template-columns:200px minmax(0,1fr)}.dash-side{padding:25px 12px}.dash-main{padding:34px 24px}}\n@media(max-width:760px){.wrap{width:min(calc(100% - 36px),var(--max))}.topbar{height:70px}.brand-mark{width:35px;height:35px}.navlinks{display:none}.nav-cta{padding:9px 11px;font-size:10px}.home-hero{display:flex;flex-direction:column;align-items:stretch;gap:0;min-height:0;padding:45px 0 48px}.home-copy{padding:0}.overline{font-size:8px;letter-spacing:.22em}.hero-number{margin-top:29px;font-size:9px}.home-title{font-size:clamp(61px,15vw,82px);margin:12px 0 19px}.home-intro{font-size:13px;max-width:360px;line-height:1.9}.maker-line{margin-top:26px;padding-top:14px;gap:11px}.maker-label{font-size:7px;letter-spacing:.1em}.maker-value{font-size:10px}.home-actions{margin-top:24px;gap:16px}.btn-primary{padding:13px 15px;font-size:11px;gap:10px}.text-link{font-size:10px}.artifact-stage{height:420px;margin:12px -14px 0;overflow:hidden}.gallery-wall{inset:6% 5% 11%}.artifact-object{width:100%;height:390px;transform:rotateY(-18deg) rotateX(7deg) rotateZ(-5deg);animation:artifactHoverMobile 8s ease-in-out infinite}.folio-pages{left:17%;top:7%;width:66%;height:78%;box-shadow:7px 10px 0 #4c443a,12px 15px 0 #27251f,17px 20px 16px rgba(0,0,0,.72)}.folio-cover{left:12%;top:3%;width:68%;height:81%;transform:translateZ(18px)}.folio-spine{left:6.5%;top:5%;width:8%;height:78%;transform:translateZ(22px) rotateY(-15deg)}.artifact-plinth{left:6%;right:5%;bottom:1%;height:55px}.gallery-label{right:2%;bottom:17%;font-size:7px}.gallery-number{left:5%;bottom:13%;font-size:7px}.artifact-side-note{right:5%;top:10%;font-size:7px}.archive-caption{margin-top:-6px;padding:10px 4% 0;font-size:7px;letter-spacing:.14em}.archive-caption strong{font-size:8px}.cover-copy small{font-size:6px}.cover-copy strong{font-size:clamp(17px,4.5vw,24px)}.cover-copy span{font-size:6px}.screw-a,.screw-b,.screw-c,.screw-d{width:5px;height:5px}.editorial-band{grid-template-columns:1fr;gap:20px;padding:57px 0}.editorial-title{font-size:39px}.editorial-copy{font-size:13px}.feature-row{grid-template-columns:1fr}.feature-card{min-height:195px;padding:27px}.feature-card h3{font-size:24px}.section{padding:55px 0}.section-title{font-size:38px}.page-hero{padding:56px 0 43px}.page-hero h1{font-size:45px}.page-hero .lead{font-size:13px}.detail-grid{grid-template-columns:1fr;gap:30px;padding:42px 0 56px}.detail-cover{min-height:340px;transform:none}.detail-info h2{font-size:37px}.detail-facts{gap:20px;margin:21px 0 26px}.episode-row{grid-template-columns:40px 1fr auto;gap:12px;padding:17px 7px}.episode-no{font-size:22px}.episode-title{font-size:14px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:36px 0}.reader-head{align-items:flex-start;flex-direction:column}.reader-images{margin:28px auto 52px;padding:0}.footer-inner{flex-direction:column;gap:8px}.login-card{padding:30px 24px}.dash-top{padding:0 15px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:4px;border-right:0;border-bottom:1px solid var(--line);padding:8px 12px;position:sticky;top:70px;background:#0b0d12;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:9px 11px;margin:0;font-size:11px}.dash-main{padding:27px 15px}.dash-title h1{font-size:27px}.stats{gap:8px}.stat{padding:13px}.stat strong{font-size:24px}.stat span{font-size:10px}.panel{padding:18px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}}\n@keyframes artifactHoverMobile{0%,100%{transform:rotateY(-18deg) rotateX(7deg) rotateZ(-5deg) translateY(0)}50%{transform:rotateY(-15deg) rotateX(5deg) rotateZ(-4deg) translateY(-7px)}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition:none!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function artifactMarkup() { return "<svg class=\"cover-art\" viewBox=\"0 0 520 620\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<defs>\n <linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e0c99e\"/><stop offset=\".28\" stop-color=\"#8e7752\"/><stop offset=\".53\" stop-color=\"#c4ac80\"/><stop offset=\".8\" stop-color=\"#5e503b\"/><stop offset=\"1\" stop-color=\"#c7ad7e\"/></linearGradient>\n <linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#080a0d\"/><stop offset=\"1\" stop-color=\"#25251f\"/></linearGradient>\n <filter id=\"emboss\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2\" result=\"blur\"/><feOffset dy=\"2\" dx=\"2\" result=\"off\"/><feComposite in=\"off\" in2=\"SourceAlpha\" operator=\"arithmetic\" k2=\"-1\" k3=\"1\" result=\"edge\"/><feColorMatrix in=\"edge\" type=\"matrix\" values=\"0 0 0 0 .7 0 0 0 0 .57 0 0 0 0 .36 0 0 0 .7 0\" result=\"gold\"/><feMerge><feMergeNode in=\"gold\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>\n</defs>\n<g fill=\"none\" stroke=\"url(#metal)\" opacity=\".68\">\n <path d=\"M260 45V560M62 300H458\" stroke-width=\"1\" opacity=\".36\"/>\n <path d=\"M260 55C197 88 150 153 145 228c-6 88 37 163 115 212 78-49 121-124 115-212-5-75-52-140-115-173Z\" stroke-width=\"2\"/>\n <path d=\"M260 84C210 112 175 165 171 229c-4 70 28 127 89 170 61-43 93-100 89-170-4-64-39-117-89-145Z\"/>\n <path d=\"M260 103C226 132 204 176 204 225c0 51 18 94 56 129 38-35 56-78 56-129 0-49-22-93-56-122Z\" opacity=\".55\"/>\n <path d=\"M260 70l15 30-15 18-15-18zM260 496l15 30-15 18-15-18zM120 300l28-14 18 14-18 14zM380 300l28-14 18 14-18 14z\"/>\n <path d=\"M104 185c35 6 52 24 60 55m252-55c-35 6-52 24-60 55M104 415c35-6 52-24 60-55m252 55c-35-6-52-24-60-55\"/>\n</g>\n<g filter=\"url(#emboss)\">\n <path d=\"M260 160c-39 0-71 31-71 70 0 28 17 51 41 63-5 28-22 47-42 62 30-4 57-19 72-42 15 23 42 38 72 42-20-15-37-34-42-62 24-12 41-35 41-63 0-39-32-70-71-70Z\" fill=\"url(#shadow)\" stroke=\"url(#metal)\" stroke-width=\"3\"/>\n <path d=\"M260 176c-30 0-54 24-54 54 0 22 12 40 32 49-2 19-13 36-27 49 21-5 39-18 49-36 10 18 28 31 49 36-14-13-25-30-27-49 20-9 32-27 32-49 0-30-24-54-54-54Z\" fill=\"none\" stroke=\"url(#metal)\" stroke-width=\"1.4\"/>\n <path d=\"M260 218c-14 0-26 12-26 26 0 13 10 24 23 26-5 20-19 34-33 46 21-5 37-17 46-34 9 17 25 29 46 34-14-12-28-26-33-46 13-2 23-13 23-26 0-14-12-26-26-26-4 0-8 1-10 3-2-2-6-3-10-3Z\" fill=\"#171917\" stroke=\"url(#metal)\" stroke-width=\"1.2\"/>\n</g>\n<g fill=\"none\" stroke=\"url(#metal)\" stroke-width=\"1.4\" opacity=\".8\">\n <path d=\"M260 22l10 19-10 14-10-14zM260 565l10 19-10 14-10-14zM42 300l19-10 14 10-14 10zM445 300l19-10 14 10-14 10z\"/>\n <path d=\"M85 104l19 19-19 19-19-19zM416 104l19 19-19 19-19-19zM85 458l19 19-19 19-19-19zM416 458l19 19-19 19-19-19z\"/>\n <path d=\"M119 92q36 0 46 39m190-39q-36 0-46 39M119 491q36 0 46-39m190 39q-36 0-46-39\"/>\n <path d=\"M260 0v18m0 584v18M20 300h20m440 0h20\"/>\n</g>\n<g fill=\"#b99a69\">\n <circle cx=\"260\" cy=\"42\" r=\"3\"/><circle cx=\"260\" cy=\"580\" r=\"3\"/><circle cx=\"64\" cy=\"300\" r=\"3\"/><circle cx=\"456\" cy=\"300\" r=\"3\"/>\n <circle cx=\"104\" cy=\"123\" r=\"2.5\"/><circle cx=\"416\" cy=\"123\" r=\"2.5\"/><circle cx=\"104\" cy=\"477\" r=\"2.5\"/><circle cx=\"416\" cy=\"477\" r=\"2.5\"/>\n</g>\n</svg>"; }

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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600;700&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=artifact-gallery-20261207"></head><body>' + nav + content + footer + '</body></html>';
}
function renderHome(s) {
  const content = '<main><section class="wrap home-hero"><div class="home-copy"><div class="overline">A COMIC PRESENTATION / ORIGINAL WORK</div><div class="hero-number">ARCHIVE NO. 001&nbsp;&nbsp; — &nbsp;&nbsp;EUROPE, 1484</div><h1 class="home-title">ส่งงาน<span>คอมมิค</span></h1><p class="home-intro">' + escapeHtml(s.homeIntro) + '</p><div class="maker-line"><div><span class="maker-label">จัดทำโดย</span><span class="maker-value">' + escapeHtml(s.authorName) + '</span></div><div><span class="maker-label">นามปากกา</span><span class="maker-value">' + escapeHtml(s.penName) + '</span></div><div><span class="maker-label">นำเสนอ</span><span class="maker-value">' + escapeHtml(s.teacherName) + '</span></div></div><div class="home-actions"><a class="btn-primary" href="/comic">Click เพื่ออ่านคอมมิคได้เลยค่ะ ' + icon("arrow", 17) + '</a><a class="text-link" href="/teaser">' + icon("play", 15) + ' รับชม Teaser</a></div></div><div><div class="artifact-stage"><div class="gallery-glow"></div><div class="gallery-wall"></div><div class="artifact-object"><div class="artifact-plinth"></div><div class="folio-pages"></div><div class="folio-cover"><span class="artifact-screw screw-a"></span><span class="artifact-screw screw-b"></span><span class="artifact-screw screw-c"></span><span class="artifact-screw screw-d"></span>' + artifactMarkup() + '<div class="cover-copy"><small>THE CHRONICLE OF 1484</small><strong>' + escapeHtml(s.comicTitle) + '</strong><span>HISTORY · FEAR · TRUTH</span></div></div><div class="folio-spine"></div></div><div class="artifact-side-note">AN ARCHIVE OF SHADOWS / VOL. I</div><div class="gallery-label">THE OBJECT — 001</div><div class="gallery-number">EXHIBITION / MMXXVI</div></div><div class="archive-caption"><span>THE ORIGINAL MANUSCRIPT</span><strong>BOUND IN DARKNESS · READ IN LIGHT</strong></div></div></section><section class="home-divider"><div class="wrap editorial-band"><div><span class="section-kicker">THE ARCHIVE / 001</span><h2 class="editorial-title">เรื่องเล่าที่ถูก<br>ปิดผนึกไว้ในอดีต</h2></div><div class="editorial-copy"><p>' + escapeHtml(s.comicDescription) + '</p><a class="line-cta" href="/comic">เปิดแฟ้มคอมมิค ' + icon("arrow", 16) + '</a></div></div><div class="feature-row"><a class="feature-card" href="/teaser"><div><span class="feature-index">01 / FIRST LOOK</span><h3>' + escapeHtml(s.teaserTitle) + '</h3><p>ชมภาพและวิดีโอตัวอย่าง ก่อนเปิดอ่านเรื่องราวฉบับเต็ม</p></div><div class="feature-link"><span>EXPLORE TEASER</span>' + icon("arrow", 18) + '</div></a><a class="feature-card" href="/comic"><div><span class="feature-index">02 / THE CHRONICLE</span><h3>เข้าสู่เรื่องราว</h3><p>เลือกตอนที่ต้องการ แล้วเดินทางเข้าสู่หน้าประวัติศาสตร์ที่ถูกซ่อน</p></div><div class="feature-link"><span>READ THE COMIC</span>' + icon("arrow", 18) + '</div></a></div></section></main>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>Admin Access — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=artifact-gallery-20261207"></head><body><main class="login-screen"><section class="login-card"><a class="brand" href="/"><span class="brand-mark">C</span><span>COMIC<br><span style="font-size:9px;color:#85838a;font-weight:400;letter-spacing:.24em">ADMINISTRATION</span></span></a><div class="eyebrow">PRIVATE WORKSPACE</div><h1>เข้าสู่ระบบหลังบ้าน</h1><p>กรอกรหัสเข้าใช้งานเพื่อจัดการเว็บไซต์ COMIC</p>' + message + '<form method="post" action="/api/auth/login"><div class="field"><label for="access-code">รหัสเข้าใช้งาน</label><input id="access-code" name="code" type="password" autocomplete="current-password" placeholder="กรอกรหัสเข้าใช้งาน" required autofocus></div><button class="btn-primary" type="submit" style="width:100%">เข้าสู่ระบบ ' + icon("arrow", 17) + '</button></form><div style="margin-top:26px"><a class="text-link" href="/"> ' + icon("arrow", 14) + ' กลับหน้าเว็บไซต์</a></div></section></main></body></html>';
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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><title>' + heading + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=artifact-gallery-20261207"></head><body>' + content + '</body></html>';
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