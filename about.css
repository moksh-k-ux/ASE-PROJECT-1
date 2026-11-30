:root{--amber:#FFB800;--amber-d:#E6A500;--bg:#0A0A0B;--bg2:#121214;--card:#17171A;--line:#2A2A2F;--tx:#F5F5F2;--mut:#A3A3A8}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:96px;overflow-x:clip}

body{
  background-color:var(--bg);
  background-image:
    radial-gradient(ellipse at 50% 0%, rgba(255,184,0,.065), transparent 42rem),
    linear-gradient(rgba(255,184,0,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,184,0,.04) 1px, transparent 1px);
  background-size:100% 100%, 64px 64px, 64px 64px;
  background-position:center center;
  color:var(--tx);
  font-family:Inter,system-ui,sans-serif;
  line-height:1.6;
  overflow-x:hidden;
}

::selection{background:var(--amber);color:#111}
::-webkit-scrollbar{width:10px;height:8px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:#39342b;border-radius:999px;border:2px solid var(--bg)}
::-webkit-scrollbar-thumb:hover{background:var(--amber-d)}

/* Fine geometric grid overlay */
body::before{
  content:"";
  position:fixed;
  inset:0;
  background-image:
    linear-gradient(30deg, transparent 49.7%, rgba(255,184,0,.045) 50%, transparent 50.3%),
    linear-gradient(150deg, transparent 49.7%, rgba(255,184,0,.045) 50%, transparent 50.3%);
  background-size:48px 84px;
  mask-image:linear-gradient(to bottom, rgba(0,0,0,.9), transparent 85%);
  pointer-events:none;
  z-index:-1;
}

h1,h2,h3,.brand,.stats b,.strip span{font-family:"Space Grotesk",Inter,sans-serif}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
#bar{position:fixed;top:0;left:0;height:3px;width:0;background:var(--amber);z-index:200}

/* Circular cursor lens */
#cursor-lens{
  position:fixed;
  top:0;
  left:0;
  width:88px;
  height:88px;
  border-radius:50%;
  overflow:hidden;
  background:rgba(255,255,255,.72);
  mix-blend-mode:difference;
  pointer-events:none;
  z-index:9999;
  transform:translate(-50%, -50%) scale(0);
  transition:transform .25s cubic-bezier(.22,1,.36,1), width .25s, height .25s;
  will-change:transform, left, top;
}
#cursor-lens.active{transform:translate(-50%, -50%) scale(1)}
#cursor-lens.expand{
  width:124px;
  height:124px;
  background:rgb(185,99,255);
  mix-blend-mode:normal;
}
.cursor-lens-text{position:absolute;inset:0;pointer-events:none}

/* Floating glass pill navbar */
header{
  position:fixed;
  top:16px;
  left:50%;
  transform:translateX(-50%);
  width:min(1120px, 92vw);
  z-index:100;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:10px 22px;
  border-radius:999px;
  background:rgba(18,18,20,.78);
  backdrop-filter:blur(16px);
  border:1px solid var(--line);
  transition:.3s;
}
header.stuck{
  background:rgba(10,10,11,.94);
  border-color:rgba(255,184,0,.35);
  box-shadow:0 14px 36px -12px rgba(0,0,0,.75);
}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:22px;letter-spacing:1px}
.brand img{width:36px;height:36px;transition:transform .35s cubic-bezier(.22,1,.36,1)}
.brand:hover img{transform:rotate(-8deg) scale(1.06)}
nav{display:flex;align-items:center;gap:24px;font-size:15px;font-weight:500}
nav a{color:var(--mut);transition:.2s;position:relative}
nav a:not(.btn):not(.active)::after{content:"";position:absolute;left:0;bottom:-4px;width:0;height:2px;background:var(--amber);transition:width .25s ease}
nav a:not(.btn):not(.active):hover::after{width:100%}
nav a:hover{color:var(--amber)}
nav a.active:not(.btn){
  background:var(--amber);
  color:#111;
  padding:6px 16px;
  border-radius:999px;
  font-weight:600;
}
#burger{display:none;background:none;border:0;cursor:pointer;flex-direction:column;gap:5px;padding:6px}
#burger i{display:block;width:24px;height:2px;background:var(--tx)}

/* buttons */
.btn{position:relative;overflow:hidden;display:inline-block;background:var(--amber);color:#111;font-weight:600;padding:13px 28px;border-radius:999px;border:2px solid var(--amber);transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s,background .25s,color .25s;font-size:15px}
.btn::before{content:"";position:absolute;top:0;left:-120%;width:80%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);transition:left .55s ease;pointer-events:none}
.btn:hover::before{left:140%}
.btn:hover{background:transparent;color:var(--amber);transform:translateY(-3px);box-shadow:0 10px 28px -8px rgba(255,184,0,.45)}
.btn.ghost{background:transparent;color:var(--tx);border-color:var(--line)}
.btn.ghost:hover{border-color:var(--amber);color:var(--amber)}
.btn.sm{padding:8px 18px;color:#111}
nav a.btn.sm:hover{color:var(--amber)}
.btn.dark{background:#111;color:var(--amber);border-color:#111}
.btn.dark:hover{background:transparent;color:#111;box-shadow:0 10px 28px -8px rgba(0,0,0,.35)}

/* hero */
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:150px 5vw 90px;max-width:1440px;margin:0 auto}
.hero::before{content:"";position:absolute;left:5vw;right:5vw;top:104px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,184,0,.48),transparent)}
.glow{position:absolute;left:50%;top:32%;transform:translate(-50%,-50%);width:min(760px,85vw);height:min(620px,78vw);background:radial-gradient(ellipse,rgba(255,184,0,.11),transparent 68%);filter:blur(18px);pointer-events:none;transition:transform .3s ease-out}
.hero > *:not(.glow){position:relative;z-index:1}

.hero-brand-lockup{
  margin-bottom:28px;
  display:flex;
  flex-direction:column;
  align-items:center;
  user-select:none;
  animation:hero-drop .85s cubic-bezier(.22,1,.36,1) both;
  transition:transform .35s cubic-bezier(.22,1,.36,1);
}
.hero-brand-lockup:hover{transform:rotate(-3deg) scale(1.025)}
.hero-mega{
  font-family:"Space Grotesk",Inter,sans-serif;
  font-weight:700;
  font-style:normal;
  font-size:clamp(150px, 31vw, 420px);
  line-height:.78;
  letter-spacing:-.085em;
  color:#FFFFFF;
  text-shadow:0 24px 70px rgba(0,0,0,.8);
  transition:text-shadow .35s ease;
}
.hero-brand-lockup:hover .hero-mega{text-shadow:0 18px 70px rgba(255,184,0,.18)}
.hero-tagline{
  margin-top:22px;
  font-family:"Space Grotesk",Inter,sans-serif;
  font-weight:700;
  font-style:normal;
  font-size:clamp(13px, 1.5vw, 18px);
  letter-spacing:4px;
  color:var(--amber);
  text-transform:uppercase;
}

@keyframes hero-drop{
  from{opacity:0}
  to{opacity:1}
}

.eyebrow{color:var(--amber);font-weight:600;font-size:13px;letter-spacing:3px;text-transform:uppercase;margin-bottom:18px}
.hero h2{font-size:clamp(28px,4.4vw,54px);line-height:1.12;max-width:22ch;letter-spacing:-1px;margin-top:12px}
.hl{color:var(--amber);white-space:nowrap}
.typewriter{display:inline-block;min-width:10ch;border-right:3px solid currentColor;animation:caret .75s steps(1) infinite;text-align:left}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@keyframes caret{50%{border-color:transparent}}
.lead{max-width:60ch;color:var(--mut);font-size:18px;margin:20px 0 32px}
.cta{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}

/* marquee strip */
.strip{background:var(--amber);color:#111;overflow:hidden;white-space:nowrap;padding:14px 0;transform:rotate(-1deg);margin:0;width:100%}
.strip div{display:inline-block;animation:scroll 26s linear infinite}
.strip:hover div{animation-play-state:paused}
.strip span{font-size:26px;font-weight:700;letter-spacing:4px;padding:0 28px}
.strip span::after{content:"✦";margin-left:56px}
@keyframes scroll{to{transform:translateX(-50%)}}

/* stats */
.stats{display:grid;grid-template-columns:repeat(3,1fr);max-width:1000px;margin:90px auto 20px;padding:0 5vw;text-align:center}
.stats div{padding:20px;border-left:1px solid var(--line);transition:transform .3s cubic-bezier(.22,1,.36,1)}
.stats div:hover{transform:translateY(-4px)}
.stats div:first-child{border:0}
.stats b{display:block;font-size:clamp(48px,7vw,84px);color:var(--amber);line-height:1}
.stats span{color:var(--mut);font-size:15px;text-transform:uppercase;letter-spacing:2px}

/* sections & interactive spotlight + 3D tilt cards */
.sec{max-width:1200px;margin:0 auto;padding:90px 5vw 10px}
.sec{position:relative}
.sec:not(#events):not(#why)::before{
  content:"";
  position:absolute;
  left:5vw;
  top:54px;
  width:52px;
  height:2px;
  background:var(--amber);
  opacity:.8;
}
.sec h2,.join h2{font-size:clamp(30px,4.6vw,54px);line-height:1.1;letter-spacing:-1px;max-width:20ch}
.sec h2{text-transform:uppercase;letter-spacing:-.04em}
.sub{color:var(--mut);margin-top:12px;max-width:60ch}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:40px;perspective:1000px}

.card,.dom{
  --mx:50%;
  --my:50%;
  --rx:0deg;
  --ry:0deg;
  background:rgba(23,23,26,.92);
  backdrop-filter:blur(8px);
  border:1px solid var(--line);
  border-radius:18px;
  position:relative;
  overflow:hidden;
  transform-style:preserve-3d;
  transition:transform .25s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s;
}
.card{padding:30px}
.dom{padding:24px}

.grid3 .card:nth-child(3n + 1){transform-origin:left bottom}
.grid3 .card:nth-child(3n + 2){transform-origin:center bottom}
.grid3 .card:nth-child(3n){transform-origin:right bottom}

.card::before,.dom::before{
  content:"";
  position:absolute;
  inset:0;
  background:radial-gradient(420px circle at var(--mx) var(--my), rgba(255,184,0,.16), transparent 65%);
  opacity:0;
  transition:opacity .35s ease;
  pointer-events:none;
  z-index:0;
}
.card::after,.dom::after{
  content:"";
  position:absolute;
  inset:0;
  border-radius:inherit;
  padding:1px;
  background:radial-gradient(280px circle at var(--mx) var(--my), rgba(255,184,0,.85), transparent 65%);
  -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite:xor;
  mask-composite:exclude;
  opacity:0;
  transition:opacity .35s ease;
  pointer-events:none;
}
.card:hover::before,.dom:hover::before,
.card:hover::after,.dom:hover::after{opacity:1}

.card:hover,.dom:hover{
  border-color:rgba(255,184,0,.45);
  transform:perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) translateY(-6px);
  box-shadow:0 22px 44px -18px rgba(255,184,0,.28);
}
.card > *,.dom > *{position:relative;z-index:1}

.card .num{font-style:normal;font-family:"Space Grotesk",Inter,sans-serif;color:var(--amber);font-weight:700;font-size:15px;letter-spacing:2px;display:inline-block;transition:transform .3s ease}
.card:hover .num{transform:translateX(4px)}
.card h3{font-size:23px;margin:12px 0 8px;transition:color .25s}
.card:hover h3{color:var(--amber)}
.card p{color:var(--mut);font-size:15.5px}

/* events */
.ev-tabs{display:flex;gap:12px;margin:36px 0 22px;overflow-x:auto;padding-bottom:6px}
.ev-tab{flex:1;min-width:170px;text-align:left;background:var(--card);border:1px solid var(--line);color:var(--tx);border-radius:14px;padding:16px 18px;cursor:pointer;font-family:inherit;transition:transform .25s cubic-bezier(.22,1,.36,1),border-color .25s,background .25s}
.ev-tab b{display:block;font-family:"Space Grotesk",Inter,sans-serif;font-size:17px}
.ev-tab span{color:var(--mut);font-size:13px}
.ev-tab:hover{border-color:var(--amber);transform:translateY(-3px)}
.ev-tab.on{background:var(--amber);border-color:var(--amber);color:#111}
.ev-tab.on span{color:#3a2c00}
.ev-panel{display:grid;grid-template-columns:minmax(0,380px) 1fr;gap:34px;background:rgba(18,18,20,.92);backdrop-filter:blur(8px);border:1px solid var(--line);border-radius:22px;padding:28px;animation:fade .5s;transition:border-color .3s}
.ev-panel:hover{border-color:rgba(255,184,0,.35)}
@keyframes fade{from{opacity:0;transform:translateY(10px)}}
.poster{position:relative;border:0;background:#000;border-radius:14px;overflow:hidden;cursor:zoom-in;aspect-ratio:3/4;display:block}
.poster img{width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.poster:hover img{transform:scale(1.06)}
.poster em{position:absolute;left:12px;bottom:12px;background:rgba(0,0,0,.78);color:var(--amber);font-style:normal;font-size:12px;padding:5px 11px;border-radius:99px;border:1px solid rgba(255,184,0,.3);transition:transform .25s}
.poster:hover em{transform:translateY(-2px)}
.poster-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:"Space Grotesk",Inter,sans-serif;font-size:30px;font-weight:700;color:var(--amber);padding:20px;text-align:center;background:linear-gradient(135deg,#1c1c20,#0d0d0f)}
.pill{display:inline-block;border:1px solid var(--amber);color:var(--amber);border-radius:99px;padding:4px 14px;font-size:13px;font-weight:600}
.ev-info h3{font-size:clamp(28px,3.6vw,42px);margin:14px 0 10px;letter-spacing:-.5px}
.ev-info>p{color:var(--mut);margin-bottom:22px}
.ev-info dl{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:26px}
.ev-info dl div{background:var(--card);border-radius:12px;padding:12px 16px;border:1px solid var(--line);transition:border-color .25s,transform .25s}
.ev-info dl div:hover{border-color:rgba(255,184,0,.45);transform:translateY(-2px)}
.ev-info dt{font-size:12px;color:var(--amber);text-transform:uppercase;letter-spacing:1.5px}
.ev-info dd{font-weight:500}
#lightbox{position:fixed;inset:0;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center;z-index:300;padding:24px;cursor:zoom-out}
#lightbox.open{display:flex}
#lightbox img{max-height:92vh;border-radius:10px}

/* team */
.team-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:20px;margin-top:40px;perspective:1000px}
.dom h3{display:flex;justify-content:space-between;align-items:center;font-size:19px;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:8px}
.dom h3 span{background:var(--amber);color:#111;font-size:13px;border-radius:99px;padding:2px 10px}
.dom ul{list-style:none}
.dom li{display:flex;align-items:center;gap:14px;padding:10px 8px;border-radius:10px;transition:background .25s,transform .25s cubic-bezier(.22,1,.36,1)}
.dom li:hover{background:rgba(255,184,0,.07);transform:translateX(6px)}
.av{width:44px;height:44px;border-radius:50%;background:#26262b center/cover;color:var(--amber);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;font-size:14px;border:1.5px solid var(--amber);flex:none;transition:transform .3s,box-shadow .3s}
.dom li:hover .av{transform:scale(1.08);box-shadow:0 0 14px rgba(255,184,0,.4)}
.dom b{display:block;font-weight:600;transition:color .25s}
.dom li:hover b{color:var(--amber)}
.dom small{color:var(--mut)}

/* CTA */
.join{margin:100px 5vw 0;background:var(--amber);color:#111;border-radius:28px;padding:70px 6vw;text-align:center;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s}
.join:hover{transform:translateY(-4px);box-shadow:0 24px 50px -20px rgba(255,184,0,.4)}
.join h2{margin:0 auto 12px}
.join p{margin-bottom:28px;font-size:18px}

/* footer */
footer{margin-top:100px;border-top:1px solid var(--line);padding:56px 5vw 28px;background:rgba(10,10,11,.9)}
.f-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:40px}
footer h4{color:var(--amber);font-size:13px;letter-spacing:2px;text-transform:uppercase;margin-bottom:14px}
footer a:not(.brand){display:block;color:var(--mut);margin-bottom:8px;font-size:15px;transition:color .2s,transform .2s}
footer a:not(.brand):hover{color:var(--amber);transform:translateX(4px)}
footer p{color:var(--mut);font-size:15px;margin-top:14px}
footer .amber{color:var(--amber);font-weight:600}
.copy{text-align:center;margin-top:44px;font-size:13px;border-top:1px solid var(--line);padding-top:22px}

/* reveal */
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s,transform .7s}
.reveal.in{opacity:1;transform:none}
.card.reveal.in:hover,.dom.reveal.in:hover{
  transform:perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) translateY(-6px);
}

.grid3 .reveal.in:nth-child(2),
.team-grid .reveal.in:nth-child(2){transition-delay:.08s}
.grid3 .reveal.in:nth-child(3),
.team-grid .reveal.in:nth-child(3){transition-delay:.16s}
.grid3 .reveal.in:nth-child(5),
.team-grid .reveal.in:nth-child(5){transition-delay:.24s}
.grid3 .reveal.in:nth-child(6),
.team-grid .reveal.in:nth-child(6){transition-delay:.32s}

.scroll-transition:not(.scroll-transition-visible){
  opacity:0;
  transform:translateX(48px);
  transition:opacity .55s ease,transform .55s cubic-bezier(.22,1,.36,1);
}
.scroll-transition.scroll-transition-from-left{transform:translateX(-48px)}
.scroll-transition.scroll-transition-visible{opacity:1;transform:translateX(0)}
.scroll-transition.scroll-transition-out-left{opacity:0;transform:translateX(-48px)}
.scroll-transition.scroll-transition-out-right{opacity:0;transform:translateX(48px)}

@media (hover:none), (pointer:coarse), (prefers-reduced-motion:reduce){
  #cursor-lens{display:none}
  .typewriter{animation:none}
  .hero-brand-lockup{animation:none}
  .hero-brand-lockup:hover{transform:none}
  .card,.dom,.btn,.ev-tab,.dom li{transition:none}
}

@media (prefers-reduced-motion:reduce){
  .scroll-transition{opacity:1;transform:none;transition:none}
}

@media(max-width:860px){
  header{
    top:0;
    left:0;
    transform:none;
    width:100%;
    border-radius:0;
    border-left:0;
    border-right:0;
    border-top:0;
    padding:14px 5vw;
  }
  #burger{display:flex}
  nav{position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:flex-start;gap:0;background:var(--bg);border-bottom:1px solid var(--line);max-height:0;overflow:hidden;transition:.35s;padding:0 5vw}
  #nav.open nav{max-height:420px;padding:12px 5vw 22px}
  nav a{padding:11px 0;width:100%}
  nav a.active:not(.btn){background:transparent;color:var(--amber);padding:11px 0;border-radius:0}
  header.stuck,#nav.open{background:rgba(10,10,11,.97)}
  .grid3{grid-template-columns:1fr}
  .ev-panel{grid-template-columns:1fr}
  .f-grid{grid-template-columns:1fr}
  .stats span{font-size:12px;letter-spacing:1px}
  .hero{padding-top:120px}
  .hero-mega{font-size:clamp(96px, 28vw, 170px)}
  .hero-tagline{font-size:13px;letter-spacing:2px}
  .hero::before{display:none}
  .hero-brand-lockup{margin-bottom:20px}
}
