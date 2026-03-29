
import { useState, useRef, useEffect } from "react";

const FFLNYLogo = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="48" fill="#5BC8F5"/>
    <path d="M50 22 L50 55" stroke="#1B75BB" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="4,3"/>
    <path d="M44 30 L38 36 L34 44 L32 52 L33 60 L37 65 L43 66 L48 62 L50 55" stroke="#ED1C24" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M56 30 L62 36 L66 44 L68 52 L67 60 L63 65 L57 66 L52 62 L50 55" stroke="#ED1C24" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <line x1="38" y1="38" x2="31" y2="44" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="38" y1="38" x2="33" y2="36" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="34" y1="50" x2="27" y2="50" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="34" y1="50" x2="30" y2="54" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="62" y1="38" x2="69" y2="44" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="62" y1="38" x2="67" y2="36" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="66" y1="50" x2="73" y2="50" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <line x1="66" y1="50" x2="70" y2="54" stroke="#1B75BB" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,2"/>
    <text x="50" y="88" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="Arial" fill="#1B75BB" letterSpacing="0.5">FFLNY</text>
  </svg>
);

const css = `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --primary:#5BC8F5;--primary-dark:#1B75BB;--red:#ED1C24;
  --green:#22c55e;--orange:#f59e0b;
  --bg:#f0f8fd;--white:#fff;--surface2:#e8f4fb;
  --border:#cde9f7;--text:#0d2a3d;--muted:#4a7a94;
  --radius:14px;--shadow:0 2px 16px rgba(27,117,187,.1);
  --shadow-lg:0 8px 32px rgba(27,117,187,.18);
  --sans:'Inter',sans-serif;--display:'Nunito',sans-serif;
}
body{background:var(--bg);color:var(--text);font-family:var(--sans);min-height:100vh;}
.app{display:flex;flex-direction:column;min-height:100vh;max-width:1400px;margin:0 auto;}
.auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#e8f4fb,#d0ecf8 50%,#c2e5f5);}
.auth-card{background:var(--white);border-radius:20px;box-shadow:var(--shadow-lg);padding:44px 40px;width:420px;max-width:95vw;text-align:center;}
.auth-logo-ring{width:100px;height:100px;border-radius:50%;margin:0 auto 18px;background:#e8f4fb;display:flex;align-items:center;justify-content:center;border:3px solid var(--primary);}
.auth-title{font-family:var(--display);font-size:28px;font-weight:800;color:var(--primary-dark);margin-bottom:3px;}
.auth-sub{color:var(--muted);font-size:12px;margin-bottom:28px;}
.auth-tabs{display:flex;gap:4px;background:var(--surface2);border-radius:10px;padding:4px;margin-bottom:24px;}
.auth-tab{flex:1;padding:8px;border:none;border-radius:8px;font-family:var(--sans);font-size:13px;font-weight:600;cursor:pointer;background:transparent;color:var(--muted);transition:all .2s;}
.auth-tab.active{background:var(--white);color:var(--primary-dark);box-shadow:var(--shadow);}
.auth-field{margin-bottom:14px;text-align:left;}
.auth-field label{display:block;font-size:11px;font-weight:700;color:var(--primary-dark);margin-bottom:5px;letter-spacing:.5px;text-transform:uppercase;}
.auth-field input{width:100%;padding:11px 14px;border:2px solid var(--border);border-radius:10px;font-family:var(--sans);font-size:14px;outline:none;color:var(--text);transition:border-color .2s;}
.auth-field input:focus{border-color:var(--primary);}
.auth-btn{width:100%;padding:13px;border:none;border-radius:10px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:var(--white);font-family:var(--display);font-size:15px;font-weight:800;cursor:pointer;transition:opacity .2s;margin-top:6px;}
.auth-btn:hover{opacity:.9;}
.auth-err{color:var(--red);font-size:12px;margin-bottom:10px;}
.header{display:flex;align-items:center;justify-content:space-between;padding:12px 26px;background:var(--white);border-bottom:2px solid var(--border);box-shadow:var(--shadow);position:sticky;top:0;z-index:100;}
.logo-wrap{display:flex;align-items:center;gap:10px;cursor:pointer;}
.logo-name{font-family:var(--display);font-size:22px;font-weight:800;color:var(--primary-dark);}
.logo-powered{font-size:9px;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase;}
nav{display:flex;gap:4px;}
.nav-btn{padding:8px 15px;border-radius:8px;border:none;cursor:pointer;font-family:var(--sans);font-size:13px;font-weight:500;background:transparent;color:var(--muted);transition:all .2s;}
.nav-btn:hover{color:var(--primary-dark);background:var(--surface2);}
.nav-btn.active{background:var(--primary-dark);color:var(--white);}
.user-chip{display:flex;align-items:center;gap:7px;padding:6px 13px;border-radius:20px;background:var(--surface2);border:2px solid var(--border);cursor:pointer;font-size:12px;font-weight:600;color:var(--primary-dark);}
.streak-badge{background:linear-gradient(135deg,#f59e0b,#ef4444);color:white;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700;}
.hero{padding:22px 26px;background:linear-gradient(135deg,var(--white),#e8f4fb);border-bottom:2px solid var(--border);}
.hero-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
.stat-card{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);padding:16px 18px;transition:all .2s;}
.stat-card:hover{box-shadow:var(--shadow);transform:translateY(-2px);}
.stat-label{font-size:10px;font-weight:700;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:5px;}
.stat-value{font-family:var(--display);font-size:26px;font-weight:800;color:var(--primary-dark);}
.stat-unit{font-size:12px;font-weight:600;color:var(--muted);margin-left:3px;}
.stat-trend{font-size:11px;font-weight:600;margin-top:4px;}
.trend-good{color:var(--green);}.trend-warn{color:var(--orange);}
.main{display:flex;flex:1;}
.content{flex:1;padding:26px;overflow-y:auto;}
.sidebar{width:292px;padding:18px;border-left:2px solid var(--border);background:var(--white);}
.sec-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;}
.sec-title{font-family:var(--display);font-size:23px;font-weight:800;color:var(--primary-dark);}
.sec-sub{font-size:12px;color:var(--muted);margin-top:3px;}
.badge{padding:4px 11px;border-radius:20px;font-size:11px;font-weight:700;}
.badge-blue{background:rgba(91,200,245,.15);color:var(--primary-dark);border:1px solid rgba(91,200,245,.4);}
.badge-green{background:rgba(34,197,94,.12);color:#15803d;border:1px solid rgba(34,197,94,.3);}
.filter-bar{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:18px;}
.filter-btn{padding:5px 13px;border-radius:20px;border:2px solid var(--border);font-size:12px;font-weight:600;cursor:pointer;background:var(--white);color:var(--muted);transition:all .2s;}
.filter-btn:hover,.filter-btn.active{background:var(--primary-dark);color:white;border-color:var(--primary-dark);}
.research-list{display:flex;flex-direction:column;gap:14px;}
.rcard{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);padding:20px;transition:all .2s;}
.rcard:hover{border-color:var(--primary);box-shadow:var(--shadow);}
.rc-meta{display:flex;align-items:center;gap:7px;margin-bottom:9px;flex-wrap:wrap;}
.rc-source{font-size:11px;font-weight:700;color:var(--primary-dark);text-transform:uppercase;letter-spacing:.5px;}
.rc-date{font-size:11px;color:var(--muted);}
.rc-title{font-family:var(--display);font-size:16px;font-weight:700;color:var(--text);margin-bottom:7px;line-height:1.4;}
.rc-abstract{font-size:13px;color:var(--muted);line-height:1.7;}
.rc-actions{display:flex;gap:8px;margin-top:12px;}
.btn-sm{padding:6px 14px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;font-family:var(--sans);border:2px solid;transition:all .2s;}
.btn-primary{background:rgba(27,117,187,.1);color:var(--primary-dark);border-color:rgba(27,117,187,.3);}
.btn-primary:hover{background:var(--primary-dark);color:white;}
.btn-ghost{background:transparent;color:var(--muted);border-color:var(--border);}
.btn-ghost:hover{color:var(--text);background:var(--surface2);}
.simplified-box{margin-top:12px;padding:13px;border-radius:10px;background:rgba(91,200,245,.08);border:2px solid rgba(91,200,245,.3);font-size:13px;line-height:1.7;color:var(--text);}
.s-lbl{font-size:10px;font-weight:700;color:var(--primary-dark);letter-spacing:1px;text-transform:uppercase;margin-bottom:7px;}
.dots{display:inline-flex;gap:4px;align-items:center;}
.dot{width:6px;height:6px;border-radius:50%;background:var(--primary-dark);animation:pulse 1.2s infinite;}
.dot:nth-child(2){animation-delay:.2s;}.dot:nth-child(3){animation-delay:.4s;}
@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}
.refresh-btn{padding:7px 14px;border-radius:8px;border:2px solid var(--border);background:white;color:var(--primary-dark);font-size:12px;font-weight:600;cursor:pointer;transition:all .2s;}
.refresh-btn:hover{background:var(--primary-dark);color:white;border-color:var(--primary-dark);}
.refresh-btn:disabled{opacity:.5;cursor:not-allowed;}
.chat-wrap{display:flex;flex-direction:column;height:calc(100vh - 270px);background:var(--white);border:2px solid var(--border);border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);}
.chat-head{padding:14px 18px;border-bottom:2px solid var(--border);background:linear-gradient(135deg,var(--primary-dark),#1560a0);display:flex;align-items:center;gap:11px;}
.chat-av{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,.4);}
.chat-ai-name{color:white;font-weight:700;font-size:14px;}
.chat-ai-sub{color:rgba(255,255,255,.7);font-size:11px;}
.chat-msgs{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:13px;}
.chat-msgs::-webkit-scrollbar{width:4px;}
.chat-msgs::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}
.msg{max-width:78%;}.msg.user{align-self:flex-end;}.msg.ai{align-self:flex-start;}
.msg-bubble{padding:11px 15px;border-radius:14px;font-size:13.5px;line-height:1.6;white-space:pre-wrap;}
.msg.user .msg-bubble{background:linear-gradient(135deg,var(--primary-dark),#1560a0);color:white;}
.msg.ai .msg-bubble{background:var(--surface2);border:2px solid var(--border);color:var(--text);}
.msg-time{font-size:10px;color:var(--muted);margin-top:3px;text-align:right;}
.msg.ai .msg-time{text-align:left;}
.quick-ps{padding:0 18px 10px;display:flex;gap:6px;flex-wrap:wrap;}
.qp{padding:5px 11px;border-radius:20px;border:2px solid var(--border);font-size:11px;font-weight:600;color:var(--primary-dark);cursor:pointer;background:var(--white);transition:all .2s;}
.qp:hover{background:var(--primary-dark);color:white;border-color:var(--primary-dark);}
.chat-inp-row{padding:12px 16px;border-top:2px solid var(--border);display:flex;gap:9px;align-items:flex-end;}
.chat-inp{flex:1;background:var(--surface2);border:2px solid var(--border);border-radius:10px;padding:10px 13px;color:var(--text);font-family:var(--sans);font-size:13.5px;resize:none;outline:none;max-height:100px;transition:border-color .2s;}
.chat-inp:focus{border-color:var(--primary);}
.send-btn{width:40px;height:40px;border-radius:10px;border:none;background:linear-gradient(135deg,var(--primary-dark),#1560a0);color:white;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:opacity .2s;}
.send-btn:hover{opacity:.85;}.send-btn:disabled{opacity:.4;cursor:not-allowed;}
.map-box{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);}
.map-head{padding:14px 18px;border-bottom:2px solid var(--border);display:flex;align-items:center;justify-content:space-between;}
.map-title{font-family:var(--display);font-size:15px;font-weight:700;color:var(--primary-dark);}
.map-sub{font-size:11px;color:var(--muted);}
.city-popup{position:absolute;background:white;border:2px solid var(--primary);border-radius:11px;padding:12px 14px;box-shadow:0 8px 24px rgba(27,117,187,.2);pointer-events:none;min-width:170px;z-index:10;}
.cp-name{font-weight:700;font-size:13px;color:var(--primary-dark);}
.cp-aqi-val{font-size:12px;font-weight:700;margin-top:3px;}
.cp-bar-bg{height:5px;border-radius:3px;background:var(--surface2);margin:5px 0;overflow:hidden;}
.cp-bar-fill{height:100%;border-radius:3px;}
.cp-stats{display:flex;gap:10px;font-size:10px;color:var(--muted);margin-top:4px;}
.map-legend{display:flex;gap:12px;padding:9px 16px;border-top:2px solid var(--border);background:var(--surface2);}
.leg-item{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);font-weight:600;}
.leg-dot{width:10px;height:10px;border-radius:50%;}
.city-detail{padding:14px 18px;border-top:2px solid var(--border);background:var(--surface2);}
.tracker-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px;}
.tcard{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);padding:18px;}
.tcard-title{font-weight:700;font-size:14px;color:var(--primary-dark);margin-bottom:13px;}
.aqi-ring{width:86px;height:86px;border-radius:50%;border:6px solid var(--primary);display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0 auto 11px;background:rgba(91,200,245,.08);}
.aqi-num{font-family:var(--display);font-size:24px;font-weight:800;color:var(--primary-dark);}
.aqi-lbl{font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;}
.breath-anim{display:flex;align-items:center;justify-content:center;height:90px;margin-bottom:11px;}
.breath-ring{width:76px;height:76px;border-radius:50%;border:3px solid var(--green);display:flex;align-items:center;justify-content:center;animation:breathe 4s ease-in-out infinite;background:rgba(34,197,94,.06);}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
.bar-row{margin-bottom:9px;}
.bar-label{display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--muted);margin-bottom:4px;}
.prog-bg{height:7px;border-radius:4px;background:var(--surface2);overflow:hidden;}
.prog-fill{height:100%;border-radius:4px;transition:width .8s;}
.streak-board{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px;}
.scard{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);padding:16px;text-align:center;}
.scard-num{font-family:var(--display);font-size:28px;font-weight:800;color:var(--primary-dark);}
.scard-lbl{font-size:10px;color:var(--muted);font-weight:600;margin-top:3px;}
.scard-icon{font-size:22px;margin-bottom:6px;}
.post-box{background:var(--white);border:2px solid var(--border);border-radius:var(--radius);padding:18px;margin-bottom:18px;}
.post-box-title{font-weight:700;font-size:14px;color:var(--primary-dark);margin-bottom:13px;}
.act-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:12px;}
.act-btn{padding:9px 6px;border:2px solid var(--border);border-radius:10px;background:var(--white);cursor:pointer;text-align:center;transition:all .2s;font-size:11px;font-weight:600;color:var(--muted);}
.act-btn:hover,.act-btn.sel{background:var(--primary-dark);color:white;border-color:var(--primary-dark);}
.act-emoji{font-size:18px;display:block;margin-bottom:3px;}
.post-ta{width:100%;border:2px solid var(--border);border-radius:10px;padding:11px;font-family:var(--sans);font-size:13px;color:var(--text);resize:none;outline:none;transition:border-color .2s;background:var(--surface2);}
.post-ta:focus{border-color:var(--primary);}
.post-submit{padding:9px 22px;border:none;border-radius:8px;background:linear-gradient(135deg,var(--primary-dark),#1560a0);color:white;font-family:var(--display);font-size:13px;font-weight:700;cursor:pointer;transition:opacity .2s;}
.post-submit:hover{opacity:.85;}.post-submit:disabled{opacity:.5;cursor:not-allowed;}
.feed{display:flex;flex-direction:column;gap:11px;}
.feed-item{background:var(--white);border:2px solid var(--border);border-radius:12px;padding:14px;display:flex;gap:11px;}
.feed-av{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;border:2px solid var(--border);background:var(--surface2);}
.feed-name{font-weight:700;font-size:13px;color:var(--text);}
.feed-streak{background:linear-gradient(135deg,#f59e0b,#ef4444);color:white;border-radius:20px;padding:2px 7px;font-size:10px;font-weight:700;}
.feed-act{font-size:10px;font-weight:600;color:var(--primary-dark);background:var(--surface2);border-radius:20px;padding:2px 7px;}
.feed-text{font-size:12.5px;color:var(--muted);line-height:1.6;margin-top:4px;}
.feed-time{font-size:10px;color:var(--muted);margin-top:4px;}
.sw{margin-bottom:20px;}
.sw-title{font-size:10px;font-weight:700;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px;}
.score-card{background:linear-gradient(135deg,var(--primary-dark),#1560a0);border-radius:var(--radius);padding:18px;color:white;text-align:center;margin-bottom:10px;}
.score-val{font-family:var(--display);font-size:44px;font-weight:800;line-height:1;}
.score-label{font-size:13px;opacity:.8;margin-top:3px;}
.score-sub{font-size:11px;opacity:.6;margin-top:5px;}
.streak-card{background:linear-gradient(135deg,#f59e0b,#ef4444);border-radius:var(--radius);padding:16px;color:white;text-align:center;}
.streak-val{font-family:var(--display);font-size:40px;font-weight:800;line-height:1;}
.streak-lbl{font-size:13px;opacity:.9;}
.streak-hint{font-size:10px;opacity:.7;margin-top:4px;}
.alert-item{padding:9px 11px;border-radius:9px;border:2px solid;margin-bottom:7px;font-size:12px;line-height:1.5;}
.alert-warn{background:rgba(245,158,11,.08);border-color:rgba(245,158,11,.3);color:#92400e;}
.alert-info{background:rgba(91,200,245,.1);border-color:rgba(91,200,245,.3);color:var(--primary-dark);}
.alert-good{background:rgba(34,197,94,.08);border-color:rgba(34,197,94,.3);color:#166534;}
.doc-card{background:var(--surface2);border:2px solid var(--border);border-radius:9px;padding:11px;margin-bottom:7px;display:flex;gap:9px;align-items:center;cursor:pointer;transition:all .2s;}
.doc-card:hover{border-color:var(--primary);box-shadow:var(--shadow);}
.doc-icon{width:32px;height:32px;border-radius:7px;background:var(--primary-dark);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;}
.doc-name{font-size:12px;font-weight:700;color:var(--text);}
.doc-spec{font-size:10px;color:var(--muted);}
.doc-dist{font-size:10px;color:var(--primary-dark);font-weight:600;margin-top:2px;}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr 1fr;}.tracker-grid,.streak-board{grid-template-columns:1fr;}.sidebar{display:none;}}
`;

const CITIES = [
  {name:"New York, USA",x:225,y:165,aqi:42,level:"good",pm25:8.2,flag:"🇺🇸",pop:"8.3M"},
  {name:"London, UK",x:440,y:130,aqi:38,level:"good",pm25:7.1,flag:"🇬🇧",pop:"9.1M"},
  {name:"Paris, France",x:456,y:148,aqi:46,level:"good",pm25:9.4,flag:"🇫🇷",pop:"11M"},
  {name:"Beijing, China",x:745,y:160,aqi:156,level:"unhealthy",pm25:47.2,flag:"🇨🇳",pop:"21.5M"},
  {name:"Mumbai, India",x:655,y:225,aqi:132,level:"unhealthy",pm25:38.1,flag:"🇮🇳",pop:"20.6M"},
  {name:"São Paulo, Brazil",x:290,y:320,aqi:74,level:"moderate",pm25:18.3,flag:"🇧🇷",pop:"22.4M"},
  {name:"Los Angeles, USA",x:120,y:195,aqi:87,level:"moderate",pm25:22.1,flag:"🇺🇸",pop:"13M"},
  {name:"Tokyo, Japan",x:800,y:175,aqi:55,level:"moderate",pm25:12.8,flag:"🇯🇵",pop:"37.4M"},
  {name:"Cairo, Egypt",x:515,y:215,aqi:118,level:"unhealthy",pm25:31.4,flag:"🇪🇬",pop:"21M"},
  {name:"Sydney, Australia",x:810,y:385,aqi:28,level:"good",pm25:5.1,flag:"🇦🇺",pop:"5.3M"},
  {name:"Lagos, Nigeria",x:465,y:265,aqi:95,level:"moderate",pm25:25.3,flag:"🇳🇬",pop:"14.8M"},
  {name:"Toronto, Canada",x:215,y:152,aqi:35,level:"good",pm25:6.8,flag:"🇨🇦",pop:"2.9M"},
];

const AQI_CLR = l => ({good:"#22c55e",moderate:"#f59e0b",unhealthy:"#ef4444"}[l]||"#22c55e");
const nowTime = () => new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});

const STATIC_ARTICLES = [
  {id:1,category:"COPD",source:"NEJM",date:"March 2026",title:"Triple Therapy Reduces COPD Exacerbations by 34% in Phase III Trial",abstract:"A multicenter, double-blind trial of 4,151 patients demonstrated that once-daily triple inhaled therapy significantly reduced moderate-to-severe exacerbation rates versus dual bronchodilator therapy. Secondary endpoints including FEV₁ and quality-of-life scores were also met.",tags:["COPD","Clinical Trial","Inhalation"]},
  {id:2,category:"Smoking Cessation",source:"The Lancet",date:"February 2026",title:"Combined Varenicline + Behavioral Support Doubles 12-Month Abstinence Rates",abstract:"Meta-analysis of 28 RCTs (n=19,204) found that combining varenicline with structured behavioral support yielded 31.4% abstinence versus 15.2% for placebo. Effect sizes were consistent across socioeconomic subgroups.",tags:["Smoking","Meta-Analysis","Cessation"]},
  {id:3,category:"Air Quality",source:"Nature Medicine",date:"March 2026",title:"Long-Term PM2.5 Exposure Linked to Accelerated Lung Function Decline",abstract:"Longitudinal cohort analysis of 87,000 urban residents over 10 years found each 5 μg/m³ PM2.5 increase associated with a 23.8 mL additional FEV₁ decline. Effects were amplified in pediatric and elderly cohorts.",tags:["Air Quality","PM2.5","Epidemiology"]},
  {id:4,category:"Lung Cancer",source:"JAMA Oncology",date:"January 2026",title:"AI-Assisted Low-Dose CT Screening Improves Early-Stage Detection by 41%",abstract:"Prospective study of 12,300 high-risk smokers showed AI-assisted LDCT identified Stage I/II NSCLC in 7.3% versus 5.2% with standard review. False positive rates were reduced by 28%.",tags:["Lung Cancer","Screening","AI/ML"]},
  {id:5,category:"Asthma",source:"JACI",date:"February 2026",title:"Tezepelumab Demonstrates Durable Asthma Control at 104 Weeks Across All Phenotypes",abstract:"52-week extension data showed sustained 75% reduction in annual asthma exacerbation rates with tezepelumab across eosinophilic and non-eosinophilic phenotypes. Results suggest broad utility irrespective of baseline eosinophil count.",tags:["Asthma","Biologics","Clinical Trial"]},
];

const SAMPLE_FEED = [
  {name:"Maria S.",loc:"São Paulo",flag:"🇧🇷",streak:30,act:"smoke_free",text:"30 days smoke-free! The streak counter keeps me going every single day 💙",time:"2 min ago"},
  {name:"Rahul K.",loc:"Mumbai",flag:"🇮🇳",streak:12,act:"research",text:"Pulmo AI helped me understand my spirometry results before seeing my pulmonologist. Amazing resource.",time:"18 min ago"},
  {name:"James T.",loc:"Houston, TX",flag:"🇺🇸",streak:7,act:"exercise",text:"AQI alert saved me from running outside in high ozone. Indoor workout instead — streak maintained! 💪",time:"1 hr ago"},
  {name:"Emma W.",loc:"London, UK",flag:"🇬🇧",streak:45,act:"advocacy",text:"Sharing Pulmo with our COPD support group. The research simplifier is a game-changer for patients.",time:"3 hr ago"},
];

const ACTIVITIES = [
  {id:"smoke_free",label:"Smoke-Free",emoji:"🚭"},
  {id:"exercise",label:"Exercise",emoji:"🏃"},
  {id:"breathing",label:"Breathing",emoji:"🧘"},
  {id:"doctor",label:"Dr Visit",emoji:"🩺"},
  {id:"research",label:"Research",emoji:"📄"},
  {id:"advocacy",label:"Advocacy",emoji:"📣"},
];

async function callClaude(messages, system, withSearch=false) {
  const body = {model:"claude-sonnet-4-20250514",max_tokens:1000,messages};
  if (system) body.system = system;
  if (withSearch) body.tools = [{type:"web_search_20250305",name:"web_search"}];
  const r = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const data = await r.json();
  return (data.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("\n")||"Unable to respond right now.";
}

function AuthScreen({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({name:"",email:"",password:""});
  const [err, setErr] = useState("");
  const [users, setUsers] = useState(()=>{try{return JSON.parse(sessionStorage.getItem("pulmo_users")||"[]");}catch(e){return[];}});

  const submit = () => {
    setErr("");
    if (tab==="login") {
      const u = users.find(u=>u.email===form.email&&u.password===form.password);
      if (!u){setErr("Invalid credentials. Try signing up!");return;}
      onLogin(u);
    } else {
      if (!form.name.trim()||!form.email.trim()||!form.password.trim()){setErr("All fields required.");return;}
      if (users.find(u=>u.email===form.email)){setErr("Email already registered.");return;}
      const nu={id:Date.now(),name:form.name,email:form.email,password:form.password,streak:0,lastActive:null};
      const upd=[...users,nu];
      sessionStorage.setItem("pulmo_users",JSON.stringify(upd));
      setUsers(upd);
      onLogin(nu);
    }
  };

  return (
    <div className="auth-wrap">
      <style>{css}</style>
      <div className="auth-card">
        <div className="auth-logo-ring"><FFLNYLogo size={70}/></div>
        <div className="auth-title">Pulmo</div>
        <div className="auth-sub">Powered by For Future Lungs New York</div>
        <div className="auth-tabs">
          {[["login","Sign In"],["signup","Create Account"]].map(([t,l])=>(
            <button key={t} className={`auth-tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{l}</button>
          ))}
        </div>
        {err && <div className="auth-err">{err}</div>}
        {tab==="signup"&&<div className="auth-field"><label>Full Name</label><input placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div>}
        <div className="auth-field"><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div>
        <div className="auth-field"><label>Password</label><input type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
        <button className="auth-btn" onClick={submit}>{tab==="login"?"Sign In →":"Join Pulmo →"}</button>
      </div>
    </div>
  );
}

function WorldMap() {
  const [hover,setHover]=useState(null);
  const [selected,setSelected]=useState(null);
  const [vbox,setVbox]=useState("0 0 1000 500");

  const zoomTo=(city)=>{
    if(selected?.name===city.name){setSelected(null);setVbox("0 0 1000 500");return;}
    setSelected(city);
    setVbox(`${city.x-150} ${city.y-100} 300 200`);
  };

  return (
    <div className="map-box">
      <div className="map-head">
        <div><div className="map-title">🌍 Global Lung Health Network</div><div className="map-sub">Click any city to zoom in · {CITIES.length} cities monitored</div></div>
        {selected&&<button className="refresh-btn" onClick={()=>{setSelected(null);setVbox("0 0 1000 500");}}>← World View</button>}
      </div>
      <div style={{position:"relative",height:selected?300:350}}>
        <svg viewBox={vbox} style={{width:"100%",height:"100%",transition:"all .6s ease"}} preserveAspectRatio="xMidYMid meet">
          <rect width="1000" height="500" fill="#c8e6f5"/>
          <path d="M80,80 L200,70 L260,90 L290,140 L310,180 L280,230 L250,280 L210,290 L180,270 L120,220 L90,160 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M210,260 L270,255 L310,270 L330,320 L310,370 L280,400 L250,390 L230,360 L215,310 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M420,80 L500,75 L530,95 L520,130 L480,155 L450,150 L430,130 L410,110 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M440,155 L510,150 L540,175 L550,230 L540,290 L510,340 L480,350 L450,320 L435,260 L435,200 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M530,65 L700,55 L800,70 L850,110 L840,160 L790,190 L730,185 L670,200 L620,195 L560,170 L530,140 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M620,195 L680,195 L700,260 L660,290 L630,270 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          <path d="M750,330 L850,325 L870,360 L850,400 L790,415 L750,390 L740,360 Z" fill="#d4e8b0" stroke="#a8d080" strokeWidth="1.5"/>
          {CITIES.map((c,i)=>(
            <g key={i} style={{cursor:"pointer"}} onClick={()=>zoomTo(c)} onMouseEnter={()=>setHover(c)} onMouseLeave={()=>setHover(null)}>
              <circle cx={c.x} cy={c.y} r={selected?.name===c.name?9:hover?.name===c.name?7:5}
                fill={AQI_CLR(c.level)} stroke="white" strokeWidth="2"
                style={{transition:"r .2s",filter:selected?.name===c.name?`drop-shadow(0 0 6px ${AQI_CLR(c.level)})`:"none"}}/>
              {!selected&&<text x={c.x} y={c.y-10} textAnchor="middle" fontSize="8" fill="#1B75BB" fontWeight="700" style={{pointerEvents:"none"}}>{c.flag}</text>}
              {selected?.name===c.name&&<text x={c.x} y={c.y-14} textAnchor="middle" fontSize="14" style={{pointerEvents:"none"}}>{c.flag}</text>}
            </g>
          ))}
        </svg>
        {hover&&!selected&&(
          <div className="city-popup" style={{top:Math.min((hover.y/500)*100-22,58)+"%",left:Math.min((hover.x/1000)*100+2,65)+"%"}}>
            <div className="cp-name">{hover.flag} {hover.name}</div>
            <div className="cp-aqi-val" style={{color:AQI_CLR(hover.level)}}>AQI {hover.aqi} — {hover.level}</div>
            <div className="cp-bar-bg"><div className="cp-bar-fill" style={{width:Math.min(hover.aqi/2,100)+"%",background:AQI_CLR(hover.level)}}/></div>
            <div className="cp-stats"><span>PM2.5: {hover.pm25} μg/m³</span><span>Pop: {hover.pop}</span></div>
          </div>
        )}
      </div>
      {selected&&(
        <div className="city-detail">
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <span style={{fontSize:30}}>{selected.flag}</span>
            <div>
              <div style={{fontFamily:"var(--display)",fontSize:17,fontWeight:800,color:"var(--primary-dark)"}}>{selected.name}</div>
              <div style={{fontSize:11,color:"var(--muted)"}}>Population: {selected.pop}</div>
            </div>
            <div style={{marginLeft:"auto",textAlign:"right"}}>
              <div style={{fontFamily:"var(--display)",fontSize:26,fontWeight:800,color:AQI_CLR(selected.level)}}>{selected.aqi}</div>
              <div style={{fontSize:10,fontWeight:700,color:AQI_CLR(selected.level),textTransform:"uppercase"}}>{selected.level} AQI</div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            {[["PM2.5",selected.pm25+" μg/m³","var(--primary-dark)"],["Lung Risk",selected.level==="good"?"Low":selected.level==="moderate"?"Medium":"High",AQI_CLR(selected.level)],["Active Users",Math.floor(Math.random()*15+2)+"K","var(--primary-dark)"]].map(([l,v,c],i)=>(
              <div key={i} style={{background:"white",borderRadius:9,padding:"10px",border:"2px solid var(--border)",textAlign:"center"}}>
                <div style={{fontSize:9,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",marginBottom:3}}>{l}</div>
                <div style={{fontFamily:"var(--display)",fontWeight:800,fontSize:14,color:c}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="map-legend">
        {[["good","Good (<50)"],["moderate","Moderate (50–100)"],["unhealthy","Unhealthy (>100)"]].map(([l,lbl])=>(
          <div key={l} className="leg-item"><div className="leg-dot" style={{background:AQI_CLR(l)}}/>{lbl}</div>
        ))}
      </div>
    </div>
  );
}

function ResearchPage() {
  const [filter,setFilter]=useState("All");
  const [articles,setArticles]=useState(STATIC_ARTICLES);
  const [simplified,setSimplified]=useState({});
  const [loadingId,setLoadingId]=useState(null);
  const [refreshing,setRefreshing]=useState(false);
  const [lastRefresh,setLastRefresh]=useState(new Date());
  const cats=["All","COPD","Asthma","Lung Cancer","Air Quality","Smoking Cessation"];
  const filtered=filter==="All"?articles:articles.filter(a=>a.category===filter||a.tags?.includes(filter));

  const fetchLive=async()=>{
    setRefreshing(true);
    try{
      const text=await callClaude([{role:"user",content:'Search for 5 very recent (2025-2026) peer-reviewed lung health research articles. Return ONLY a JSON array (no markdown) with fields: id, title, source, date, abstract (2 sentences), category (one of: COPD/Asthma/Lung Cancer/Air Quality/Smoking Cessation), tags (array of 3 strings).'}],null,true);
      const s=text.indexOf("["),e=text.lastIndexOf("]");
      if(s!==-1&&e!==-1){const p=JSON.parse(text.slice(s,e+1));if(Array.isArray(p)&&p.length>0){setArticles(p.map((a,i)=>({...a,id:i+1})));setLastRefresh(new Date());}}
    }catch(e){}
    setRefreshing(false);
  };

  const simplify=async(a)=>{
    if(simplified[a.id]){setSimplified(p=>({...p,[a.id]:null}));return;}
    setLoadingId(a.id);
    const text=await callClaude([{role:"user",content:`Explain in 3 simple sentences for a non-scientist. Title: ${a.title}. Abstract: ${a.abstract}`}],"Friendly health educator. No jargon. Never start with I.");
    setLoadingId(null);
    setSimplified(p=>({...p,[a.id]:text}));
  };

  return (
    <div>
      <div className="sec-header">
        <div><div className="sec-title">Research Hub</div><div className="sec-sub">Updated {lastRefresh.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</div></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span className="badge badge-blue">{articles.length} articles</span>
          <button className="refresh-btn" onClick={fetchLive} disabled={refreshing}>{refreshing?"🔄 Fetching…":"🌐 Refresh Live"}</button>
        </div>
      </div>
      <div className="filter-bar">{cats.map(c=><button key={c} className={`filter-btn ${filter===c?"active":""}`} onClick={()=>setFilter(c)}>{c}</button>)}</div>
      <div className="research-list">
        {filtered.map(a=>(
          <div key={a.id} className="rcard">
            <div className="rc-meta">
              <span className="rc-source">{a.source}</span><span className="rc-date">· {a.date}</span>
              {(a.tags||[]).slice(0,2).map(t=><span key={t} className="badge badge-blue" style={{fontSize:"10px"}}>{t}</span>)}
            </div>
            <div className="rc-title">{a.title}</div>
            <div className="rc-abstract">{a.abstract}</div>
            {loadingId===a.id&&<div className="simplified-box"><div className="s-lbl">Simplifying…</div><div className="dots"><span className="dot"/><span className="dot"/><span className="dot"/></div></div>}
            {simplified[a.id]&&<div className="simplified-box"><div className="s-lbl">✦ Plain Language</div>{simplified[a.id]}</div>}
            <div className="rc-actions">
              <button className="btn-sm btn-primary" onClick={()=>simplify(a)}>{simplified[a.id]?"Hide":"✦ Simplify for Me"}</button>
              <button className="btn-sm btn-ghost">Full Paper →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const INIT_MSGS=[{role:"ai",text:"Hi! I'm Pulmo AI, your personal lung health assistant powered by For Future Lungs New York.\n\nAsk me about lung conditions, medications, air quality, smoking cessation, or finding specialists near you.",time:"Now"}];
const QPS=["What causes COPD?","Signs of lung cancer?","Find pulmonologists near me","Exercises for lung health","How to quit smoking","Indoor air quality tips"];

function ChatPage(){
  const [msgs,setMsgs]=useState(INIT_MSGS);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);

  const send=async(text)=>{
    const m=text||input.trim();
    if(!m||loading)return;
    setInput("");
    const uMsg={role:"user",text:m,time:nowTime()};
    setMsgs(p=>[...p,uMsg]);
    setLoading(true);
    const history=[...msgs,uMsg].map(x=>({role:x.role==="ai"?"assistant":"user",content:x.text}));
    const reply=await callClaude(history,"You are Pulmo AI, a compassionate lung health assistant for For Future Lungs New York. Answer lung health questions warmly and concisely (3-5 sentences). Never start with I. Always recommend a physician for personal medical decisions.");
    setLoading(false);
    setMsgs(p=>[...p,{role:"ai",text:reply,time:nowTime()}]);
  };

  return (
    <div>
      <div className="sec-header">
        <div><div className="sec-title">AI Assistant</div><div className="sec-sub">Ask anything about lung health or finding a specialist</div></div>
        <span className="badge badge-green">● Online</span>
      </div>
      <div className="chat-wrap">
        <div className="chat-head">
          <div className="chat-av"><FFLNYLogo size={28}/></div>
          <div><div className="chat-ai-name">Pulmo AI</div><div className="chat-ai-sub">For Future Lungs New York</div></div>
        </div>
        <div className="chat-msgs">
          {msgs.map((m,i)=>(
            <div key={i} className={`msg ${m.role}`}>
              <div className="msg-bubble">{m.text}</div>
              <div className="msg-time">{m.time}</div>
            </div>
          ))}
          {loading&&<div className="msg ai"><div className="msg-bubble"><div className="dots"><span className="dot"/><span className="dot"/><span className="dot"/></div></div></div>}
          <div ref={bottomRef}/>
        </div>
        <div className="quick-ps">{QPS.map(q=><button key={q} className="qp" onClick={()=>send(q)}>{q}</button>)}</div>
        <div className="chat-inp-row">
          <textarea className="chat-inp" rows={1} placeholder="Ask about lung health, find doctors, medications…" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}}/>
          <button className="send-btn" onClick={()=>send()} disabled={!input.trim()||loading}>➤</button>
        </div>
      </div>
    </div>
  );
}

function TrackerPage(){
  return (
    <div>
      <div className="sec-header">
        <div><div className="sec-title">Global Health Tracker</div><div className="sec-sub">Air quality, breathing health & smoke exposure</div></div>
        <span className="badge badge-blue">● Live</span>
      </div>
      <WorldMap/>
      <div className="tracker-grid">
        <div className="tcard">
          <div className="tcard-title">🌬️ Your Air Quality (NYC)</div>
          <div className="aqi-ring"><span className="aqi-num">42</span><span className="aqi-lbl">AQI</span></div>
          <div style={{textAlign:"center",fontSize:13,fontWeight:700,color:"#22c55e",marginBottom:13}}>Good — Safe to breathe outdoors</div>
          {[["PM2.5","8.2 μg/m³",22,"#22c55e"],["NO₂","18.4 ppb",30,"#1B75BB"],["Ozone","31.2 ppb",40,"#f59e0b"]].map(([l,v,p,c])=>(
            <div key={l} className="bar-row">
              <div className="bar-label"><span>{l}</span><span style={{color:c,fontWeight:700}}>{v}</span></div>
              <div className="prog-bg"><div className="prog-fill" style={{width:p+"%",background:c}}/></div>
            </div>
          ))}
        </div>
        <div className="tcard">
          <div className="tcard-title">🫁 Breathing Health</div>
          <div className="breath-anim"><div className="breath-ring"><span style={{fontSize:26}}>🫁</span></div></div>
          <div style={{textAlign:"center",fontSize:11,color:"var(--muted)",marginBottom:13}}>Breathe with the animation · 4s in, 4s out</div>
          {[["Today's Steps","6,842 steps",68,"#22c55e"],["Smoke Exposure","None today",0,"#ef4444"],["Indoor Air Score","82/100",82,"#1B75BB"]].map(([l,v,p,c])=>(
            <div key={l} className="bar-row">
              <div className="bar-label"><span>{l}</span><span style={{color:p===0?"#22c55e":c,fontWeight:700}}>{v}</span></div>
              <div className="prog-bg"><div className="prog-fill" style={{width:p+"%",background:c}}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommunityPage({user,onUpdateUser}){
  const [posts,setPosts]=useState(SAMPLE_FEED);
  const [selAct,setSelAct]=useState(null);
  const [postText,setPostText]=useState("");
  const [submitting,setSubmitting]=useState(false);

  const submit=()=>{
    if(!selAct||!postText.trim())return;
    setSubmitting(true);
    const today=new Date().toDateString();
    let ns=user.streak;
    if(user.lastActive!==today){const yd=new Date(Date.now()-86400000).toDateString();ns=user.lastActive===yd?user.streak+1:1;}
    const act=ACTIVITIES.find(a=>a.id===selAct);
    setPosts(p=>[{name:user.name,loc:"Your Location",flag:"🌍",streak:ns,act:selAct,text:postText,time:"Just now"},...p]);
    onUpdateUser({...user,streak:ns,lastActive:today});
    setPostText("");setSelAct(null);setSubmitting(false);
  };

  return (
    <div>
      <div className="sec-header">
        <div><div className="sec-title">Community</div><div className="sec-sub">People worldwide improving lung health together</div></div>
        <span className="badge badge-green">● 4,821 online</span>
      </div>
      <div className="streak-board">
        {[{icon:"🔥",num:user.streak,label:"Your Streak",red:true},{icon:"🌍",num:"247K",label:"Active Users"},{icon:"🚭",num:"18,402",label:"Smoke-Free Days"},{icon:"📄",num:"1,204",label:"Articles Simplified"},{icon:"🩺",num:"3,891",label:"Doctor Connections"},{icon:"💬",num:"92K",label:"AI Sessions/Week"}].map((s,i)=>(
          <div key={i} className="scard">
            <div className="scard-icon">{s.icon}</div>
            <div className="scard-num" style={s.red?{color:"#ef4444"}:{}}>{s.num}</div>
            <div className="scard-lbl">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="post-box">
        <div className="post-box-title">🌟 Log Today's Activity — Keep Your Streak!</div>
        <div className="act-grid">
          {ACTIVITIES.map(a=><button key={a.id} className={`act-btn ${selAct===a.id?"sel":""}`} onClick={()=>setSelAct(a.id)}><span className="act-emoji">{a.emoji}</span>{a.label}</button>)}
        </div>
        {selAct&&<>
          <textarea className="post-ta" rows={3} placeholder="Share your experience with the community…" value={postText} onChange={e=>setPostText(e.target.value)}/>
          <div style={{display:"flex",alignItems:"center",gap:10,marginTop:10}}>
            <button className="post-submit" onClick={submit} disabled={!postText.trim()||submitting}>{submitting?"Posting…":"Post & Log Activity 🔥"}</button>
            {user.streak>0&&<span className="streak-badge">🔥 {user.streak} day streak!</span>}
          </div>
        </>}
      </div>
      <div style={{fontFamily:"var(--display)",fontWeight:700,fontSize:15,color:"var(--primary-dark)",marginBottom:12}}>Community Feed</div>
      <div className="feed">
        {posts.map((p,i)=>{
          const act=ACTIVITIES.find(a=>a.id===p.act);
          return (
            <div key={i} className="feed-item">
              <div className="feed-av">{p.flag}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4}}>
                  <span className="feed-name">{p.name}</span>
                  <span style={{fontSize:10,color:"var(--muted)"}}>· {p.loc}</span>
                  {p.streak>0&&<span className="feed-streak">🔥 {p.streak}d</span>}
                  {act&&<span className="feed-act">{act.emoji} {act.label}</span>}
                </div>
                <div className="feed-text">{p.text}</div>
                <div className="feed-time">{p.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Sidebar({user}){
  return (
    <div className="sidebar">
      <div className="sw">
        <div className="sw-title">Your Lung Score</div>
        <div className="score-card"><div className="score-val">78</div><div className="score-label">Good Health</div><div className="score-sub">↑ +4 pts this week</div></div>
      </div>
      <div className="sw">
        <div className="sw-title">Streak</div>
        <div className="streak-card"><div className="streak-val">{user.streak}</div><div className="streak-lbl">Day Streak 🔥</div><div className="streak-hint">Log an activity to keep it going!</div></div>
      </div>
      <div className="sw">
        <div className="sw-title">Alerts</div>
        <div className="alert-item alert-warn">⚠ Elevated ozone expected tomorrow PM in NYC.</div>
        <div className="alert-item alert-info">🔬 3 new asthma biologic studies this week.</div>
        <div className="alert-item alert-good">✓ Today's air quality is excellent!</div>
      </div>
      <div className="sw">
        <div className="sw-title">Nearby Specialists</div>
        {[{e:"🩺",n:"Dr. Sarah Chen",s:"Pulmonologist",d:"0.8 mi · NYP Weill Cornell"},{e:"🫁",n:"Dr. Marcus Williams",s:"Thoracic Surgery",d:"1.2 mi · Mount Sinai"},{e:"🧬",n:"Dr. Priya Nair",s:"Pulm. / Sleep Med.",d:"2.1 mi · NYU Langone"}].map((d,i)=>(
          <div key={i} className="doc-card"><div className="doc-icon">{d.e}</div><div><div className="doc-name">{d.n}</div><div className="doc-spec">{d.s}</div><div className="doc-dist">{d.d}</div></div></div>
        ))}
      </div>
    </div>
  );
}

export default function Pulmo(){
  const [user,setUser]=useState(null);
  const [page,setPage]=useState("research");

  const updateUser=(u)=>{
    setUser(u);
    try{const users=JSON.parse(sessionStorage.getItem("pulmo_users")||"[]");sessionStorage.setItem("pulmo_users",JSON.stringify(users.map(x=>x.id===u.id?u:x)));}catch(e){}
  };

  if(!user)return <><style>{css}</style><AuthScreen onLogin={setUser}/></>;

  const PAGES=[{id:"research",label:"Research Hub"},{id:"chat",label:"AI Assistant"},{id:"tracker",label:"Global Tracker"},{id:"community",label:"Community"}];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <header className="header">
          <div className="logo-wrap" onClick={()=>setPage("research")}>
            <FFLNYLogo size={44}/>
            <div><div className="logo-name">Pulmo</div><div className="logo-powered">For Future Lungs New York</div></div>
          </div>
          <nav>
            {PAGES.map(p=><button key={p.id} className={`nav-btn ${page===p.id?"active":""}`} onClick={()=>setPage(p.id)}>{p.label}</button>)}
          </nav>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {user.streak>0&&<span className="streak-badge">🔥 {user.streak}d</span>}
            <div className="user-chip" onClick={()=>setUser(null)}>👤 {user.name} · Sign Out</div>
          </div>
        </header>
        <div className="hero">
          <div className="hero-grid">
            {[{l:"NYC Air Quality",v:"42",u:"AQI",t:"↑ Good · Safe to breathe",c:"trend-good"},{l:"Your Lung Score",v:"78",u:"/100",t:"↑ +4 pts this week",c:"trend-good"},{l:"Global Users",v:"247",u:"K",t:"● 84 countries active",c:"trend-good"},{l:"Your Streak",v:String(user.streak),u:"days 🔥",t:"Log an activity!",c:"trend-warn"}].map((s,i)=>(
              <div key={i} className="stat-card">
                <div className="stat-label">{s.l}</div>
                <div className="stat-value">{s.v}<span className="stat-unit">{s.u}</span></div>
                <div className={`stat-trend ${s.c}`}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="main">
          <div className="content">
            {page==="research"&&<ResearchPage/>}
            {page==="chat"&&<ChatPage/>}
            {page==="tracker"&&<TrackerPage/>}
            {page==="community"&&<CommunityPage user={user} onUpdateUser={updateUser}/>}
          </div>
          <Sidebar user={user}/>
        </div>
      </div>
    </>
  );
}
