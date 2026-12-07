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
  const css = "\n:root{color-scheme:dark;--void:#07080b;--ink:#0d0f14;--stone:#17191f;--paper:#e9e5dc;--ash:#9a9ba0;--bronze:#bca277;--blood:#8e252d;--rule:rgba(224,218,205,.16);--max:1440px}\n*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--void)}body{margin:0;background:var(--void);color:var(--paper);font-family:\"Anuphan\",\"IBM Plex Sans Thai\",\"Noto Sans Thai\",sans-serif;font-size:15px;line-height:1.7;overflow-x:hidden;-webkit-font-smoothing:antialiased}body:before{content:\"\";position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.12;background-image:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.23'/%3E%3C/svg%3E\")}body>*{position:relative;z-index:1}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}img,video{max-width:100%}::selection{background:#842b32;color:#fff}.wrap{width:min(calc(100% - 64px),var(--max));margin-inline:auto}\n.topbar{height:78px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:22px;border-bottom:1px solid var(--rule);background:rgba(7,8,11,.88);position:relative;z-index:20;padding:0 max(32px,calc((100vw - var(--max))/2)}.topbar:after{content:\"\";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(188,162,119,.48),transparent)}.brand{display:flex;align-items:center;gap:12px;font-size:11px;letter-spacing:.3em;font-weight:700;width:max-content}.brand-mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(188,162,119,.65);font-family:Georgia,serif;font-size:21px;color:#d7c49e;transform:rotate(45deg);box-shadow:inset 0 0 14px rgba(188,162,119,.1)}.brand-mark:after{content:\"C\";transform:rotate(-45deg)}.brand-mark{font-size:0}.brand-mark:after{font-size:21px}.brand span:last-child{line-height:1.35}.navlinks{display:flex;align-items:center;gap:34px;font-size:9px;letter-spacing:.24em;color:#96979c}.navlinks a{position:relative;padding:8px 0;transition:color .2s}.navlinks a:after{content:\"\";position:absolute;left:0;right:100%;bottom:0;height:1px;background:var(--bronze);transition:right .25s}.navlinks a:hover,.navlinks a.active{color:#f4efe5}.navlinks a:hover:after,.navlinks a.active:after{right:0}.nav-right{justify-self:end;display:flex;align-items:center;gap:14px}.nav-cta{display:flex;align-items:center;gap:12px;color:#d9c7a4;font-size:9px;letter-spacing:.16em;text-transform:uppercase}.nav-cta .nav-index{width:34px;height:34px;border:1px solid rgba(188,162,119,.55);display:grid;place-items:center;border-radius:50%;transition:background .25s,color .25s}.nav-cta:hover .nav-index{background:var(--bronze);color:#08090c}\n.immersive-hero{height:min(850px,calc(100svh - 78px));min-height:690px;position:relative;overflow:hidden;isolation:isolate;background:#0b0d12}.immersive-hero:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#090a0e 0%,rgba(9,10,14,.92) 26%,rgba(9,10,14,.26) 69%,rgba(9,10,14,.1) 100%),linear-gradient(0deg,#090a0e 0%,transparent 25%,rgba(0,0,0,.28) 100%),radial-gradient(ellipse at 74% 48%,rgba(113,39,45,.19),transparent 38%)}.hero-coordinate{position:absolute;top:48px;left:max(32px,calc((100vw - var(--max))/2));font:9px Georgia,serif;letter-spacing:.24em;color:#9c907a;z-index:5}.hero-coordinate:after{content:\"\";display:block;width:52px;height:1px;background:var(--bronze);margin-top:13px}.hero-scene{position:absolute;inset:0 0 0 23%;display:flex;align-items:center;justify-content:center;perspective:1600px;z-index:0}.hero-scene:before{content:\"\";position:absolute;inset:8% 3% 4%;background:radial-gradient(ellipse at 55% 52%,rgba(106,114,130,.15),transparent 42%),radial-gradient(ellipse at 68% 71%,rgba(125,31,42,.21),transparent 31%);filter:blur(35px)}.monolith-scene{width:min(100%,980px);height:100%;max-height:820px;position:relative;transform-style:preserve-3d;animation:monumentDrift 12s ease-in-out infinite;filter:drop-shadow(0 45px 55px rgba(0,0,0,.55))}.monolith-svg{width:100%;height:100%;display:block;overflow:visible}.scene-plane{position:absolute;top:9%;bottom:11%;width:13%;background:linear-gradient(90deg,#090b10,#30343c 24%,#15191f 52%,#080a0f);border:1px solid rgba(204,196,178,.2);box-shadow:inset 0 0 35px rgba(0,0,0,.8),22px 22px 50px rgba(0,0,0,.4)}.scene-plane.left{left:12%;transform:translateZ(80px) rotateY(32deg);clip-path:polygon(25% 0,100% 6%,81% 100%,0 94%)}.scene-plane.right{right:8%;top:17%;bottom:15%;transform:translateZ(20px) rotateY(-28deg);clip-path:polygon(0 5%,80% 0,100% 94%,17% 100%);background:linear-gradient(90deg,#11151c,#39404a 42%,#090b10)}.scene-beam{position:absolute;z-index:2;top:0;bottom:0;left:59%;width:3px;background:linear-gradient(180deg,transparent,rgba(176,47,56,.08) 16%,rgba(185,52,59,.9) 46%,rgba(133,35,43,.23) 82%,transparent);box-shadow:0 0 25px rgba(175,43,53,.55),0 0 80px rgba(175,43,53,.2);transform:translateZ(120px)}.scene-caption{position:absolute;z-index:5;right:8%;bottom:12%;font:9px Georgia,serif;letter-spacing:.28em;color:rgba(224,211,186,.68);writing-mode:vertical-rl}.hero-copy{position:absolute;left:max(32px,calc((100vw - var(--max))/2));bottom:12%;z-index:6;width:min(49%,620px)}.hero-kicker{font:10px Georgia,serif;letter-spacing:.28em;color:var(--bronze);text-transform:uppercase;margin-bottom:18px}.hero-title{font-size:clamp(64px,8.1vw,122px);line-height:.94;letter-spacing:-.075em;font-weight:500;color:#f0ede6;margin:0;text-shadow:0 12px 40px rgba(0,0,0,.52)}.hero-title span{display:block;color:#bcb5a8;font-weight:300;letter-spacing:-.055em}.hero-summary{max-width:440px;color:#a7a7ab;font-size:14px;line-height:1.95;margin:25px 0 30px}.hero-action-row{display:flex;align-items:center;gap:30px;flex-wrap:wrap}.read-command{display:inline-flex;align-items:center;gap:15px;padding:0 0 10px;border:0;border-bottom:1px solid rgba(188,162,119,.68);background:none;color:#f0e9dc;font-size:12px;letter-spacing:.08em;cursor:pointer;transition:gap .25s,color .25s}.read-command:hover{gap:23px;color:#d4b889}.command-no{font:10px Georgia,serif;color:var(--bronze);letter-spacing:.1em}.command-arrow{width:38px;height:38px;border:1px solid rgba(188,162,119,.65);border-radius:50%;display:grid;place-items:center;color:var(--bronze);transition:transform .25s,background .25s,color .25s}.read-command:hover .command-arrow{transform:rotate(-45deg);background:var(--bronze);color:#090a0d}.teaser-command{color:#aaa9a5;font-size:11px;letter-spacing:.12em;display:inline-flex;align-items:center;gap:10px}.teaser-command:hover{color:#e5d7bd}.hero-side-index{position:absolute;right:max(28px,calc((100vw - var(--max))/2));top:50%;transform:translateY(-50%);z-index:5;writing-mode:vertical-rl;font:9px Georgia,serif;letter-spacing:.32em;color:rgba(231,221,204,.52)}.hero-bottomline{position:absolute;bottom:0;left:max(32px,calc((100vw - var(--max))/2));right:max(32px,calc((100vw - var(--max))/2));z-index:7;border-top:1px solid rgba(227,219,204,.15);padding:17px 0;display:flex;justify-content:space-between;gap:18px;color:#777a82;font:8px Georgia,serif;letter-spacing:.2em;text-transform:uppercase}.hero-bottomline strong{color:#bca277;font-weight:400}\n@keyframes monumentDrift{0%,100%{transform:translateY(0) rotateY(-2deg) scale(1)}50%{transform:translateY(-9px) rotateY(1deg) scale(1.012)}}\n.credit-ribbon{background:#101217;border-top:1px solid rgba(188,162,119,.21);border-bottom:1px solid var(--rule);padding:22px 0}.credit-inner{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.credit-cell{padding-left:18px;border-left:1px solid rgba(188,162,119,.45)}.credit-cell small{display:block;color:#777e88;font-size:9px;letter-spacing:.16em;margin-bottom:6px}.credit-cell strong{display:block;font-size:13px;font-weight:400;color:#e5dfd4}\n.story-intro{padding:100px 0 95px;display:grid;grid-template-columns:.85fr 1.15fr;gap:10vw;align-items:start;position:relative}.story-intro:before{content:\"\";position:absolute;top:0;left:0;width:120px;height:1px;background:var(--bronze)}.story-index{font:10px Georgia,serif;color:var(--bronze);letter-spacing:.24em}.story-title{font-size:clamp(39px,5vw,70px);font-weight:400;letter-spacing:-.07em;line-height:1.08;margin:18px 0}.story-copy{color:#a5a6aa;font-size:14px;line-height:2;max-width:650px;margin-top:8px}.story-copy p{margin:0 0 25px}.section{padding:76px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:25px;margin-bottom:30px}.section-kicker{font:10px Georgia,serif;letter-spacing:.24em;color:var(--bronze);text-transform:uppercase}.section-title{font-size:clamp(31px,4.4vw,54px);font-weight:400;letter-spacing:-.055em;line-height:1.12;margin:10px 0 0}.muted{color:var(--ash)}.feature-rails{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}.feature-rail{padding:38px 34px;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:175px;transition:background .25s}.feature-rail+ .feature-rail{border-left:1px solid var(--rule)}.feature-rail:hover{background:rgba(255,255,255,.025)}.feature-rail small{font:9px Georgia,serif;color:var(--bronze);letter-spacing:.2em}.feature-rail h3{font-size:25px;font-weight:400;margin:8px 0 0;letter-spacing:-.04em}.rail-arrow{width:44px;height:44px;border:1px solid rgba(188,162,119,.55);border-radius:50%;display:grid;place-items:center;color:var(--bronze);flex:none;transition:transform .25s,background .25s}.feature-rail:hover .rail-arrow{transform:rotate(-45deg);background:var(--bronze);color:#090a0d}\n.page-hero{padding:96px 0 70px;position:relative;border-bottom:1px solid var(--rule);overflow:hidden;background:radial-gradient(ellipse at 80% 40%,rgba(113,39,43,.15),transparent 38%),#0a0c10}.page-hero h1{font-size:clamp(43px,7vw,86px);font-weight:400;letter-spacing:-.065em;line-height:1.08;margin:18px 0}.page-hero .lead{max-width:720px;color:#a7a8ad;font-size:14px;line-height:2}\n.detail-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:7vw;padding:72px 0 82px;align-items:center}.detail-cover{min-height:450px;position:relative;overflow:hidden;background:linear-gradient(135deg,#272c32,#0b0e14 65%,#15171b);border:1px solid rgba(188,162,119,.22);box-shadow:18px 24px 0 -14px rgba(130,40,48,.24),0 24px 60px rgba(0,0,0,.4)}.detail-cover:before{content:\"\";position:absolute;inset:13px;border:1px solid rgba(188,162,119,.25);background:repeating-linear-gradient(145deg,transparent 0 28px,rgba(221,202,166,.02) 29px 30px)}.detail-cover:after{content:\"\";position:absolute;inset:26px;border:1px solid rgba(188,162,119,.12)}.detail-cover .cover-word{position:absolute;left:28px;right:25px;bottom:34px;font-size:clamp(30px,4vw,53px);line-height:1.04;letter-spacing:-.055em;color:#e0d2b7}.detail-cover .cover-top{position:absolute;top:28px;left:28px;color:#c5a574;font:10px Georgia,serif;letter-spacing:.24em}.detail-info h2{font-size:clamp(32px,4vw,54px);line-height:1.17;font-weight:400;letter-spacing:-.055em;margin:14px 0 22px}.detail-info .desc{color:#aaaab0;line-height:2;max-width:640px}.detail-facts{display:flex;gap:30px;flex-wrap:wrap;margin:28px 0 33px;padding:20px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}.meta-label{display:block;font-size:9px;letter-spacing:.16em;color:#777d86;margin-bottom:7px}.meta-value{font-size:13px;color:#e0d9ce}\n.episode-list{border-top:1px solid var(--rule)}.episode-row{display:grid;grid-template-columns:75px 1fr auto;align-items:center;gap:20px;padding:22px 15px;border-bottom:1px solid var(--rule);transition:background .25s,transform .25s}.episode-row:hover{background:rgba(255,255,255,.025);transform:translateX(4px)}.episode-no{font:28px Georgia,serif;color:#777e88}.episode-title{font-size:16px;font-weight:500}.episode-description{color:#858a94;font-size:12px;margin-top:5px}.episode-open{display:flex;align-items:center;gap:10px;color:#c7aa7c;font-size:11px;letter-spacing:.08em}.empty-state{border:1px solid rgba(197,165,116,.18);padding:52px 24px;text-align:center;color:#9b9da5;background:linear-gradient(145deg,rgba(255,255,255,.025),transparent)}.empty-state strong{display:block;color:#e8e3dd;font-size:18px;font-weight:400;margin:12px 0 6px}\n.teaser-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;padding:58px 0}.teaser-card{border:1px solid rgba(221,211,193,.15);background:#11141a;transition:transform .3s,border-color .3s}.teaser-card:hover{transform:translateY(-4px);border-color:rgba(197,165,116,.35)}.video-wrap{aspect-ratio:16/9;background:#080a0e;display:grid;place-items:center;overflow:hidden}.video-wrap video,.video-wrap iframe{width:100%;height:100%;border:0;object-fit:cover}.video-placeholder{color:#777;font-size:11px;letter-spacing:.15em}.teaser-content{padding:22px}.teaser-content h3{font-size:20px;font-weight:400;margin-bottom:8px}.teaser-content p{font-size:13px;color:#9c9fa9;margin:0;line-height:1.8}\n.reader-head{padding:30px 0;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--rule)}.reader-head h1{font-size:27px;font-weight:400;margin:5px 0}.reader-images{max-width:940px;margin:48px auto 80px;padding:0 14px}.reader-images img{display:block;width:100%;height:auto;margin:0 auto;background:#17191f;box-shadow:0 18px 55px rgba(0,0,0,.24)}.reader-empty{max-width:680px;margin:60px auto;text-align:center;padding:55px 30px;border:1px dashed var(--rule);color:#aaa}\n.footer{border-top:1px solid var(--rule);padding:32px 0;color:#858995;font-size:10px;letter-spacing:.11em}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.login-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,rgba(116,42,45,.2),transparent 48%),#08090c}.login-card{width:min(100%,440px);padding:44px;border:1px solid rgba(221,211,193,.17);background:linear-gradient(145deg,#1a1d23,#0a0c11);box-shadow:0 24px 90px rgba(0,0,0,.55)}.login-card .brand{margin-bottom:46px}.login-card h1{font-size:32px;font-weight:400;margin:0 0 8px}.login-card p{color:#969aa4;font-size:13px;margin-bottom:30px}.field{display:flex;flex-direction:column;gap:8px;margin:0 0 18px}.field label{font-size:12px;color:#d0c8bb}.field input,.field textarea,.field select{width:100%;background:#0c0f14;color:#f3f0eb;border:1px solid rgba(255,255,255,.16);padding:13px 14px;outline:none;border-radius:0}.field input:focus,.field textarea:focus,.field select:focus{border-color:#ae6865;box-shadow:0 0 0 3px rgba(169,54,53,.1)}.field textarea{min-height:108px;resize:vertical}.field small{font-size:11px;color:#7f8490}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.field.full{grid-column:1/-1}.form-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px}.alert{padding:12px 14px;border:1px solid rgba(210,74,69,.45);background:rgba(169,54,53,.13);color:#edb5b1;font-size:12px;margin:0 0 20px}.alert.success{border-color:rgba(120,165,130,.35);background:rgba(65,120,80,.12);color:#bad4be}\n.dash-shell{min-height:100vh}.dash-top{height:72px;border-bottom:1px solid var(--rule);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;background:rgba(9,11,15,.95);backdrop-filter:blur(16px);z-index:4}.dash-body{display:grid;grid-template-columns:245px minmax(0,1fr);max-width:1480px;margin:auto;min-height:calc(100vh - 72px)}.dash-side{border-right:1px solid var(--rule);padding:34px 20px}.dash-side .side-title{font-size:10px;color:#858995;letter-spacing:.18em;margin:0 12px 18px}.dash-side a{display:flex;align-items:center;gap:13px;padding:12px 13px;color:#aaaeb8;font-size:13px;margin:3px 0;border:1px solid transparent}.dash-side a:hover,.dash-side a.active{color:#fff;background:#1b2028;border-color:rgba(221,211,193,.12)}.dash-side a.active svg{color:#c6aa80}.dash-main{padding:42px clamp(24px,5vw,70px);min-width:0}.dash-title{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:32px}.dash-title h1{font-size:32px;font-weight:400;letter-spacing:-.04em;margin:0}.dash-title p{font-size:13px;color:#9298a3;margin:5px 0 0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:32px}.stat{padding:22px;border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#1a2028,#11151d)}.stat span{display:block;color:#9297a2;font-size:11px}.stat strong{display:block;font-size:30px;font-weight:400;margin-top:7px}.panel{border:1px solid rgba(221,211,193,.13);background:linear-gradient(145deg,#171d26,#11151c);padding:26px;margin-bottom:22px;box-shadow:0 15px 35px rgba(0,0,0,.12)}.panel h2{font-size:18px;font-weight:400;margin:0 0 6px}.panel .panel-sub{color:#9297a2;font-size:12px;margin:0 0 22px}.content-row{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:18px 0;border-top:1px solid var(--rule)}.content-row strong{display:block;font-weight:500}.content-row small{display:block;color:#898e99;margin-top:4px;font-size:11px}.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.btn-secondary,.btn-danger{background:transparent;color:#d8d4ce;border:1px solid rgba(255,255,255,.2);padding:9px 13px;font-size:11px;cursor:pointer}.btn-secondary:hover{background:#252b32}.btn-danger{color:#e1aaa5;border-color:rgba(210,74,69,.4)}.status-pill{font-size:10px;letter-spacing:.08em;padding:5px 8px;border:1px solid rgba(255,255,255,.18);color:#b9b6b1}.status-pill.live{border-color:rgba(127,166,134,.4);color:#b7d3bd}.item-form{border-top:1px solid var(--rule);padding:22px 0}.item-form h3{font-size:15px;font-weight:400;margin:0 0 18px}.checkline{display:flex;align-items:center;gap:9px;color:#bdb9b5;font-size:12px}.checkline input{accent-color:#8b3034}.dash-footnote{color:#777d89;font-size:11px;margin-top:30px}\n@media(max-width:1080px){.topbar{padding:0 28px}.immersive-hero{min-height:720px}.hero-copy{width:52%}.hero-scene{left:20%}.hero-title{font-size:clamp(62px,8vw,96px)}}\n@media(max-width:760px){.topbar{height:66px;grid-template-columns:1fr auto;padding:0 18px}.brand-mark{width:30px;height:30px}.brand span:last-child{font-size:10px}.navlinks{display:none}.nav-right{grid-column:2}.nav-cta{font-size:8px;gap:8px}.nav-cta .nav-index{width:30px;height:30px}.immersive-hero{height:auto;min-height:0;padding:0 0 22px;display:flex;flex-direction:column;background:#0a0c11}.immersive-hero:before{background:linear-gradient(180deg,rgba(8,9,12,.04) 0%,rgba(8,9,12,.08) 32%,#090a0e 69%,#090a0e 100%),radial-gradient(ellipse at 55% 30%,rgba(105,35,45,.2),transparent 44%)}.hero-coordinate{top:18px;left:20px;font-size:7px;letter-spacing:.19em}.hero-coordinate:after{margin-top:7px;width:31px}.hero-scene{position:relative;inset:auto;height:470px;width:100%;margin:0;order:0;overflow:hidden}.hero-scene:after{content:\"\";position:absolute;inset:40% 0 0;background:linear-gradient(180deg,transparent,#090a0e 91%);z-index:3}.monolith-scene{height:460px;width:112%;max-width:none;margin-left:-5%;transform:scale(1.04);animation:monumentMobile 14s ease-in-out infinite}.scene-plane.left{left:7%;width:13%;top:7%;bottom:12%}.scene-plane.right{right:3%;width:13%;top:14%;bottom:12%}.scene-beam{left:58%;width:2px}.scene-caption{right:5%;bottom:13%;font-size:7px}.hero-copy{position:relative;left:auto;bottom:auto;width:auto;padding:0 22px;margin-top:-70px;order:1;z-index:6}.hero-kicker{font-size:8px;letter-spacing:.22em;margin-bottom:12px}.hero-title{font-size:clamp(54px,14vw,77px);line-height:.98}.hero-summary{font-size:12px;line-height:1.8;margin:15px 0 19px;max-width:350px}.hero-action-row{gap:18px}.read-command{font-size:11px;gap:10px;padding-bottom:8px}.command-arrow{width:34px;height:34px}.teaser-command{font-size:10px}.hero-side-index{right:12px;top:36%;font-size:7px;letter-spacing:.2em}.hero-bottomline{position:relative;left:auto;right:auto;bottom:auto;margin:27px 20px 0;padding:12px 0 0;width:auto;order:2;font-size:6px;letter-spacing:.13em}.hero-bottomline strong{font-size:6px}.credit-ribbon{padding:17px 0}.credit-inner{gap:12px}.credit-cell{padding-left:10px}.credit-cell small{font-size:7px;letter-spacing:.08em}.credit-cell strong{font-size:10px}.story-intro{grid-template-columns:1fr;gap:14px;padding:57px 0}.story-title{font-size:42px;margin:12px 0}.story-copy{font-size:12px}.feature-rails{grid-template-columns:1fr}.feature-rail{min-height:130px;padding:25px 20px}.feature-rail+.feature-rail{border-left:0;border-top:1px solid var(--rule)}.feature-rail h3{font-size:22px}.section{padding:55px 0}.page-hero{padding:55px 0 43px}.page-hero h1{font-size:44px}.page-hero .lead{font-size:13px}.detail-grid{grid-template-columns:1fr;gap:29px;padding:42px 0 55px}.detail-cover{min-height:330px}.detail-info h2{font-size:37px}.detail-facts{gap:19px;margin:21px 0 25px}.episode-row{grid-template-columns:40px 1fr auto;gap:12px;padding:17px 7px}.episode-no{font-size:22px}.episode-title{font-size:14px}.episode-open{font-size:0;gap:0}.teaser-list{grid-template-columns:1fr;padding:34px 0}.reader-head{align-items:flex-start;flex-direction:column}.reader-images{margin:27px auto 50px;padding:0}.footer-inner{flex-direction:column;gap:8px}.login-card{padding:30px 24px}.dash-top{padding:0 14px}.dash-body{display:block}.dash-side{display:flex;overflow:auto;gap:4px;border-right:0;border-bottom:1px solid var(--rule);padding:8px 11px;position:sticky;top:66px;background:#0b0d12;z-index:3}.dash-side .side-title{display:none}.dash-side a{white-space:nowrap;padding:9px 11px;margin:0;font-size:11px}.dash-main{padding:26px 14px}.dash-title h1{font-size:27px}.stats{gap:8px}.stat{padding:13px}.stat strong{font-size:24px}.stat span{font-size:10px}.panel{padding:18px}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.content-row{align-items:flex-start;flex-direction:column}.row-actions{width:100%}}\n@keyframes monumentMobile{0%,100%{transform:translateY(0) scale(1.04) rotateY(-2deg)}50%{transform:translateY(-8px) scale(1.07) rotateY(1deg)}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition:none!important}}\n";
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

function monolithMarkup() { return "<svg class=\"monolith-svg\" viewBox=\"0 0 1000 900\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<defs>\n <linearGradient id=\"slabA\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#62636a\"/><stop offset=\".19\" stop-color=\"#292d35\"/><stop offset=\".6\" stop-color=\"#10141c\"/><stop offset=\"1\" stop-color=\"#05070b\"/></linearGradient>\n <linearGradient id=\"slabB\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".7\"><stop stop-color=\"#9a9a94\"/><stop offset=\".15\" stop-color=\"#42444a\"/><stop offset=\".62\" stop-color=\"#171b22\"/><stop offset=\"1\" stop-color=\"#090b10\"/></linearGradient>\n <linearGradient id=\"face\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#9a968c\"/><stop offset=\".17\" stop-color=\"#56575b\"/><stop offset=\".42\" stop-color=\"#252a32\"/><stop offset=\".75\" stop-color=\"#11151c\"/><stop offset=\"1\" stop-color=\"#06080d\"/></linearGradient>\n <linearGradient id=\"faceLight\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#c0b7a3\" stop-opacity=\".65\"/><stop offset=\".35\" stop-color=\"#565b65\" stop-opacity=\".18\"/><stop offset=\"1\" stop-color=\"#080b12\" stop-opacity=\".05\"/></linearGradient>\n <linearGradient id=\"rust\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#c26b60\"/><stop offset=\".5\" stop-color=\"#75242c\"/><stop offset=\"1\" stop-color=\"#170d14\"/></linearGradient>\n <radialGradient id=\"shine\"><stop stop-color=\"#b9a98d\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#b9a98d\" stop-opacity=\"0\"/></radialGradient>\n <filter id=\"soft\"><feGaussianBlur stdDeviation=\"24\"/></filter>\n <filter id=\"drop\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"12\"/><feOffset dx=\"26\" dy=\"38\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".6\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>\n <filter id=\"redGlow\"><feGaussianBlur stdDeviation=\"12\"/></filter>\n <clipPath id=\"maskClip\"><path d=\"M520 130C650 116 748 202 764 332c15 123-26 264-110 352-68 71-177 97-275 48-85-43-127-136-126-241 1-140 63-319 267-361Z\"/></clipPath>\n</defs>\n<ellipse cx=\"572\" cy=\"788\" rx=\"330\" ry=\"62\" fill=\"#000\" opacity=\".8\" filter=\"url(#soft)\"/>\n<path d=\"M720 62L914 122 840 774 644 836Z\" fill=\"#121720\" stroke=\"#62646b\" stroke-opacity=\".25\"/>\n<path d=\"M804 110L950 160 890 735 773 780Z\" fill=\"url(#slabB)\" opacity=\".63\"/>\n<path d=\"M170 168L344 72 384 760 190 822Z\" fill=\"url(#slabA)\" stroke=\"#77736c\" stroke-opacity=\".28\"/>\n<path d=\"M170 168L344 72 322 270 145 365Z\" fill=\"#858077\" opacity=\".25\"/>\n<path d=\"M290 180L440 82 411 820 248 786Z\" fill=\"url(#slabB)\" opacity=\".76\" filter=\"url(#drop)\"/>\n<path d=\"M296 200L421 112 389 760\" fill=\"none\" stroke=\"#b6aa92\" stroke-opacity=\".23\" stroke-width=\"2\"/>\n<path d=\"M746 186L843 245 771 826 674 794Z\" fill=\"#080b11\" stroke=\"#696a6d\" stroke-opacity=\".26\"/>\n<path d=\"M716 244L844 290 777 806 655 775Z\" fill=\"url(#slabA)\" opacity=\".94\"/>\n<ellipse cx=\"600\" cy=\"472\" rx=\"288\" ry=\"300\" fill=\"url(#shine)\" opacity=\".7\" filter=\"url(#soft)\"/>\n<path d=\"M520 130C650 116 748 202 764 332c15 123-26 264-110 352-68 71-177 97-275 48-85-43-127-136-126-241 1-140 63-319 267-361Z\" fill=\"url(#face)\" stroke=\"#b4aa97\" stroke-opacity=\".34\" stroke-width=\"3\" filter=\"url(#drop)\"/>\n<g clip-path=\"url(#maskClip)\">\n <path d=\"M350 184C492 105 653 125 748 236 679 231 594 262 532 334c-69 81-108 198-101 350-91-45-142-138-142-243 0-111 25-207 61-257Z\" fill=\"url(#faceLight)\"/>\n <path d=\"M650 202C586 246 553 311 556 377c2 49 26 88 68 110-42 9-79 33-102 68 76-10 148-55 182-128 34-71 20-160-54-225Z\" fill=\"#080b11\" opacity=\".82\"/>\n <path d=\"M540 327c-42 31-65 82-58 128 7 44 38 73 78 82-36 23-63 60-72 104\" fill=\"none\" stroke=\"#c0b7a6\" stroke-opacity=\".37\" stroke-width=\"5\"/>\n <path d=\"M454 472c41-26 89-30 139-6-31 25-73 39-120 34\" fill=\"#090c12\" stroke=\"#aca18e\" stroke-opacity=\".4\" stroke-width=\"2\"/>\n <path d=\"M426 526c61 42 115 46 175 19\" fill=\"none\" stroke=\"#05070b\" stroke-width=\"16\" stroke-linecap=\"round\"/>\n <path d=\"M418 532c52 26 119 27 169-1\" fill=\"none\" stroke=\"#b6aa96\" stroke-opacity=\".55\" stroke-width=\"2\"/>\n <path d=\"M585 581c-44 60-106 87-183 86 67 45 155 28 210-15 42-33 71-82 86-138-20 33-58 57-113 67Z\" fill=\"#0a0d12\"/>\n <path d=\"M464 254l-25 89 50-26 37-80\" fill=\"#bbc0c1\" opacity=\".08\"/>\n <path d=\"M438 386l-38 135m72-179-30 149m-10 77-26 96m178-314 24 96m-16 77 33 81\" fill=\"none\" stroke=\"#c5bdac\" stroke-opacity=\".13\" stroke-width=\"2\"/>\n <path d=\"M512 154l-20 110 28 41-51 68 26 67-51 78\" fill=\"none\" stroke=\"#d6c7a9\" stroke-opacity=\".55\" stroke-width=\"2\"/>\n <path d=\"M512 154l-20 110 28 41-51 68 26 67-51 78\" fill=\"none\" stroke=\"#090b10\" stroke-opacity=\".8\" stroke-width=\"7\" transform=\"translate(4 6)\"/>\n <path d=\"M591 620l-42 70 60-10 49-81\" fill=\"none\" stroke=\"#c3b49b\" stroke-opacity=\".25\" stroke-width=\"3\"/>\n</g>\n<path d=\"M314 616C396 673 478 720 586 713c106-7 176-64 222-142l58 143c-82 120-211 162-354 130-93-20-175-84-225-157Z\" fill=\"#11161e\" stroke=\"#77756e\" stroke-opacity=\".3\" stroke-width=\"3\"/>\n<path d=\"M355 682c90 70 182 90 273 59 72-24 128-71 170-135\" fill=\"none\" stroke=\"#c2ae8c\" stroke-opacity=\".3\" stroke-width=\"2\"/>\n<path d=\"M440 718l-73 94 124 42 67-119Z\" fill=\"url(#slabA)\" stroke=\"#8e887d\" stroke-opacity=\".25\"/>\n<path d=\"M540 720l-50 127 155-16 42-138Z\" fill=\"#080b10\" stroke=\"#9a8c76\" stroke-opacity=\".2\"/>\n<path d=\"M460 185l-44-122 76 71-10 88Z\" fill=\"#3c424c\" stroke=\"#b2a58f\" stroke-opacity=\".35\"/>\n<path d=\"M710 218l112-130-37 193-94 54Z\" fill=\"#181e28\" stroke=\"#aaa08d\" stroke-opacity=\".26\"/>\n<path d=\"M277 318l-117-78 131 27 29 87Z\" fill=\"#222832\" stroke=\"#938a7c\" stroke-opacity=\".25\"/>\n<path d=\"M780 390l136-45-125 94-60 5Z\" fill=\"#252a31\" stroke=\"#8e8679\" stroke-opacity=\".2\"/>\n<path d=\"M350 820L695 835 803 870 295 870Z\" fill=\"#181b20\" stroke=\"#93866d\" stroke-opacity=\".25\"/>\n<path d=\"M394 838L678 850\" stroke=\"#b8a47f\" stroke-opacity=\".27\" stroke-width=\"2\"/>\n<g fill=\"url(#rust)\" opacity=\".7\" filter=\"url(#redGlow)\">\n <path d=\"M174 260l8 225 12-60 5-190Z\"/><path d=\"M815 150l-9 300-12-95 4-210Z\"/>\n</g>\n<path d=\"M185 242v290\" stroke=\"#9d333d\" stroke-width=\"3\" stroke-opacity=\".72\"/>\n<path d=\"M820 122v353\" stroke=\"#8c2935\" stroke-width=\"2\" stroke-opacity=\".7\"/>\n<g fill=\"#d0c1a5\" opacity=\".7\">\n <path d=\"M237 126l21-35 7 43-27 22Z\"/><path d=\"M839 560l34-21-11 53-31 14Z\"/><path d=\"M315 570l22-41 5 53-22 31Z\"/><path d=\"M742 85l16-30 8 42-19 16Z\"/>\n</g>\n<g fill=\"none\" stroke=\"#bba782\" stroke-opacity=\".35\">\n <path d=\"M245 118l-70-76 16 124M820 565l94 53-103-13M320 582l-70 95 94-57\"/>\n <path d=\"M510 130l-7-92 45 77M695 715l92 88-119-56\"/>\n</g>\n<path d=\"M90 870H910\" stroke=\"#b5a17d\" stroke-opacity=\".22\" stroke-width=\"2\"/>\n<path d=\"M130 884H870\" stroke=\"#b5a17d\" stroke-opacity=\".09\"/>\n</svg>"; }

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
  return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101116"><meta name="description" content="เว็บไซต์นำเสนอผลงานคอมมิค"><title>' + escapeHtml(title) + ' — COMIC</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@300;400;500;600;700&family=IBM+Plex+Sans+Thai:wght@300;400;500;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/site.css?v=obsidian-monument-20261207"></head><body>' + nav + content + footer + '</body></html>';
}
function renderHome(s) {
  const content = '<main><section class="immersive-hero"><div class="hero-coordinate">THE WITCH TRIALS / CENTRAL EUROPE / 1484</div><div class="hero-scene"><div class="monolith-scene">' + monolithMarkup() + '<div class="scene-plane left"></div><div class="scene-plane right"></div><div class="scene-beam"></div><div class="scene-caption">A MONUMENT TO THE UNSEEN</div></div></div><div class="hero-side-index">DOCUMENT / 001 · THE SHADOW ARCHIVE</div><div class="hero-copy"><div class="hero-kicker">A VISUAL COMIC PRESENTATION</div><h1 class="hero-title">ส่งงาน<span>คอมมิค</span></h1><p class="hero-summary">' + escapeHtml(s.homeIntro) + '</p><div class="hero-action-row"><a class="read-command" href="/comic"><span class="command-no">01</span><span>Click เพื่ออ่านคอมมิคได้เลยค่ะ</span><span class="command-arrow">' + icon("arrow", 16) + '</span></a><a class="teaser-command" href="/teaser">' + icon("play", 14) + ' <span>รับชม Teaser</span></a></div></div><div class="hero-bottomline"><span>COMIC PROJECT / ' + escapeHtml(s.penName) + '</span><strong>HISTORY · FEAR · TRUTH</strong><span>SCROLL TO EXPLORE ↓</span></div></section><section class="credit-ribbon"><div class="wrap credit-inner"><div class="credit-cell"><small>จัดทำโดย</small><strong>' + escapeHtml(s.authorName) + '</strong></div><div class="credit-cell"><small>นามปากกา</small><strong>' + escapeHtml(s.penName) + '</strong></div><div class="credit-cell"><small>นำเสนอ</small><strong>' + escapeHtml(s.teacherName) + '</strong></div></div></section><section class="wrap story-intro"><div><span class="story-index">ARCHIVE NO. 001 / THE RECORD</span><h2 class="story-title">เมื่อความกลัว<br>กลายเป็นคำตัดสิน</h2></div><div class="story-copy"><p>' + escapeHtml(s.comicDescription) + '</p><a class="read-command" href="/comic"><span class="command-no">02</span><span>เข้าสู่เรื่องราว</span><span class="command-arrow">' + icon("arrow", 16) + '</span></a></div></section><section class="feature-rails"><a class="feature-rail" href="/teaser"><div><small>01 / FIRST LOOK</small><h3>' + escapeHtml(s.teaserTitle) + '</h3></div><span class="rail-arrow">' + icon("arrow", 18) + '</span></a><a class="feature-rail" href="/comic"><div><small>02 / THE CHRONICLE</small><h3>เลือกอ่านตอนคอมมิค</h3></div><span class="rail-arrow">' + icon("arrow", 18) + '</span></a></section></main>';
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