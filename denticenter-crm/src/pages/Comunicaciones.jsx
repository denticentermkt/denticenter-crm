import { useState } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --bg:       #0b1620;
    --surface:  #111f2e;
    --surface2: #162840;
    --border:   #1e3650;
    --border2:  #243f5e;

    --wa:       #25d366;
    --wa-dim:   rgba(37,211,102,0.12);
    --wa-glow:  rgba(37,211,102,0.25);

    --sms:      #5b8df6;
    --sms-dim:  rgba(91,141,246,0.12);

    --mail:     #f59e42;
    --mail-dim: rgba(245,158,66,0.12);

    --coral:    #fb7185;
    --mint:     #a7f3d0;
    --sky:      #7dd3fc;

    --t1: #ddeef8;
    --t2: #7ea8c4;
    --t3: #3d6480;
    --t4: #1e3a52;

    --radius: 12px;
  }

  body { font-family:'DM Sans',sans-serif; background:var(--bg); color:var(--t1); min-height:100vh; }

  .shell { display:flex; height:100vh; overflow:hidden; }

  /* ── SIDEBAR ── */
  .sidebar {
    width:220px; flex-shrink:0;
    background:var(--surface);
    border-right:1px solid var(--border);
    display:flex; flex-direction:column;
  }
  .sb-logo {
    padding:22px 18px 18px;
    border-bottom:1px solid var(--border);
    display:flex; align-items:center; gap:10px;
  }
  .sb-logo-icon {
    width:34px;height:34px;border-radius:9px;
    background:linear-gradient(135deg,#25d366,#128c5e);
    display:flex;align-items:center;justify-content:center;font-size:17px;
  }
  .sb-logo-name { font-family:'DM Serif Display',serif; font-size:16px; }
  .sb-logo-sub  { font-size:10px; color:var(--wa); letter-spacing:2px; text-transform:uppercase; font-weight:500; }

  .sb-nav { padding:14px 10px; flex:1; display:flex; flex-direction:column; gap:2px; }
  .sb-sec { font-size:10px; font-weight:600; color:var(--t3); letter-spacing:1.4px; text-transform:uppercase; padding:10px 8px 5px; }

  .sb-item {
    display:flex; align-items:center; gap:9px;
    padding:8px 10px; border-radius:8px;
    cursor:pointer; transition:all .14s;
    color:var(--t2); font-size:13px;
    border:1px solid transparent;
  }
  .sb-item:hover { background:var(--surface2); color:var(--t1); }
  .sb-item.active { background:rgba(37,211,102,.1); color:var(--wa); border-color:rgba(37,211,102,.2); font-weight:500; }

  .sb-badge {
    margin-left:auto; font-size:10px; font-weight:600;
    padding:1px 6px; border-radius:10px; min-width:18px; text-align:center;
  }
  .sb-badge.r { background:var(--coral); color:#fff; }
  .sb-badge.g { background:var(--wa); color:#0b1620; }

  .sb-foot {
    padding:14px 10px; border-top:1px solid var(--border);
  }
  .sb-user {
    display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;cursor:pointer;
    transition:background .14s;
  }
  .sb-user:hover{background:var(--surface2);}
  .av {
    width:30px;height:30px;border-radius:7px;
    background:linear-gradient(135deg,#25d366,#0ea5e9);
    display:flex;align-items:center;justify-content:center;
    font-size:12px;font-weight:700;color:#0b1620;flex-shrink:0;
  }
  .av-name{font-size:12px;font-weight:500;}
  .av-role{font-size:10.5px;color:var(--t3);}

  /* ── MAIN ── */
  .main { flex:1; display:flex; flex-direction:column; overflow:hidden; }

  .topbar {
    height:56px; flex-shrink:0;
    background:rgba(11,22,32,.85); backdrop-filter:blur(14px);
    border-bottom:1px solid var(--border);
    display:flex; align-items:center; padding:0 24px; gap:14px;
  }
  .topbar-title { font-family:'DM Serif Display',serif; font-size:19px; flex:1; }
  .topbar-sub { font-size:11px; color:var(--t3); font-weight:400; }

  .tab-row {
    display:flex; gap:4px;
    background:var(--surface2); border:1px solid var(--border);
    border-radius:9px; padding:3px;
  }
  .tab {
    display:flex;align-items:center;gap:6px;
    padding:6px 14px; border-radius:7px;
    cursor:pointer; font-size:12.5px; font-weight:500;
    color:var(--t2); transition:all .14s; white-space:nowrap;
  }
  .tab:hover{color:var(--t1);}
  .tab.active-wa  { background:var(--wa-dim);  color:var(--wa);   border:1px solid rgba(37,211,102,.25); }
  .tab.active-sms { background:var(--sms-dim); color:var(--sms);  border:1px solid rgba(91,141,246,.25); }
  .tab.active-mail{ background:var(--mail-dim);color:var(--mail); border:1px solid rgba(245,158,66,.25); }

  .topbar-btn {
    width:34px;height:34px;border-radius:8px;
    background:var(--surface2);border:1px solid var(--border);
    display:flex;align-items:center;justify-content:center;
    cursor:pointer;font-size:14px;transition:all .14s;
  }
  .topbar-btn:hover{border-color:var(--wa);}

  /* ── BODY LAYOUT ── */
  .comms-body { flex:1; display:flex; overflow:hidden; }

  /* CONTACT LIST */
  .contact-pane {
    width:280px; flex-shrink:0;
    border-right:1px solid var(--border);
    display:flex; flex-direction:column;
    background:var(--surface);
  }
  .cp-head {
    padding:14px 16px 10px;
    border-bottom:1px solid var(--border);
    display:flex; flex-direction:column; gap:8px;
  }
  .cp-head-row { display:flex; align-items:center; justify-content:space-between; }
  .cp-title { font-size:13px; font-weight:600; color:var(--t1); }
  .cp-count { font-size:11px; color:var(--t3); }
  .search {
    display:flex;align-items:center;gap:7px;
    background:var(--surface2);border:1px solid var(--border);border-radius:7px;
    padding:6px 10px; transition:border-color .14s;
  }
  .search:focus-within{border-color:var(--wa);}
  .search input{background:none;border:none;outline:none;color:var(--t1);font-size:12.5px;font-family:inherit;width:100%;}
  .search input::placeholder{color:var(--t3);}

  .contact-list { overflow-y:auto; flex:1; }
  .contact-list::-webkit-scrollbar{width:4px;}
  .contact-list::-webkit-scrollbar-track{background:transparent;}
  .contact-list::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}

  .contact-item {
    display:flex;align-items:center;gap:10px;
    padding:11px 16px; cursor:pointer;
    border-bottom:1px solid rgba(30,54,80,.4);
    transition:background .12s; position:relative;
  }
  .contact-item:hover{background:var(--surface2);}
  .contact-item.selected{background:rgba(37,211,102,.06);border-left:2px solid var(--wa);}

  .c-av {
    width:36px;height:36px;border-radius:9px;
    display:flex;align-items:center;justify-content:center;
    font-size:13px;font-weight:600;flex-shrink:0;
  }
  .c-info{flex:1;min-width:0;}
  .c-name{font-size:13px;font-weight:500;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .c-preview{font-size:11.5px;color:var(--t2);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .c-time{font-size:10.5px;color:var(--t3);white-space:nowrap;margin-bottom:auto;}
  .c-unread{
    position:absolute;right:16px;bottom:12px;
    background:var(--wa);color:#0b1620;
    font-size:10px;font-weight:700;
    padding:1px 5px;border-radius:10px;min-width:16px;text-align:center;
  }

  /* CHANNEL DOTS */
  .ch-dots{display:flex;gap:3px;margin-top:3px;}
  .ch-dot{width:6px;height:6px;border-radius:50%;}

  /* CHAT PANEL */
  .chat-pane {
    flex:1; display:flex; flex-direction:column; overflow:hidden;
  }

  .chat-header {
    padding:14px 20px; border-bottom:1px solid var(--border);
    background:var(--surface);
    display:flex; align-items:center; gap:12px;
  }
  .ch-av{
    width:40px;height:40px;border-radius:10px;
    display:flex;align-items:center;justify-content:center;
    font-size:15px;font-weight:600;flex-shrink:0;
  }
  .ch-name{font-size:14px;font-weight:600;color:var(--t1);}
  .ch-status{font-size:11.5px;color:var(--t2);margin-top:2px;}
  .ch-actions{display:flex;gap:8px;margin-left:auto;}
  .ch-btn{
    display:flex;align-items:center;gap:5px;
    padding:6px 12px;border-radius:7px;
    background:var(--surface2);border:1px solid var(--border);
    cursor:pointer;font-size:12px;font-family:inherit;color:var(--t1);
    transition:all .14s;white-space:nowrap;
  }
  .ch-btn:hover{border-color:var(--wa);color:var(--wa);}

  .channel-tabs {
    display:flex; gap:0;
    border-bottom:1px solid var(--border);
    background:var(--surface);
    padding:0 20px;
  }
  .ch-tab {
    display:flex;align-items:center;gap:6px;
    padding:10px 16px;cursor:pointer;font-size:12.5px;font-weight:500;
    color:var(--t3);border-bottom:2px solid transparent;transition:all .14s;
    margin-bottom:-1px;
  }
  .ch-tab:hover{color:var(--t1);}
  .ch-tab.active-wa  {color:var(--wa);  border-bottom-color:var(--wa);}
  .ch-tab.active-sms {color:var(--sms); border-bottom-color:var(--sms);}
  .ch-tab.active-mail{color:var(--mail);border-bottom-color:var(--mail);}

  .messages {
    flex:1; overflow-y:auto; padding:20px;
    display:flex; flex-direction:column; gap:12px;
    background:var(--bg);
    background-image:radial-gradient(ellipse 50% 40% at 80% 20%,rgba(37,211,102,.04) 0,transparent 60%);
  }
  .messages::-webkit-scrollbar{width:4px;}
  .messages::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}

  .day-label {
    text-align:center;font-size:11px;color:var(--t3);
    display:flex;align-items:center;gap:8px;
  }
  .day-label::before,.day-label::after{content:'';flex:1;height:1px;background:var(--border);}

  .msg { display:flex; gap:8px; max-width:72%; }
  .msg.out { margin-left:auto; flex-direction:row-reverse; }

  .msg-av{
    width:28px;height:28px;border-radius:7px;flex-shrink:0;margin-top:2px;
    display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;
  }

  .msg-bubble {
    padding:10px 13px; border-radius:12px;
    font-size:13px; line-height:1.5; color:var(--t1);
    position:relative;
  }
  .msg.in .msg-bubble  { background:var(--surface2); border:1px solid var(--border); border-radius:2px 12px 12px 12px; }
  .msg.out .msg-bubble { border-radius:12px 2px 12px 12px; }

  .msg.out.wa   .msg-bubble { background:rgba(37,211,102,.15); border:1px solid rgba(37,211,102,.25); }
  .msg.out.sms  .msg-bubble { background:rgba(91,141,246,.15); border:1px solid rgba(91,141,246,.25); }
  .msg.out.mail .msg-bubble { background:rgba(245,158,66,.15); border:1px solid rgba(245,158,66,.25); }

  .msg-meta { display:flex; align-items:center; gap:6px; margin-top:5px; }
  .msg-time { font-size:10.5px; color:var(--t3); }
  .msg-channel {
    font-size:10px; font-weight:600; padding:1px 6px; border-radius:4px;
    display:flex;align-items:center;gap:3px;
  }
  .msg-status { font-size:11px; color:var(--t3); }
  .msg-status.read { color:var(--wa); }

  .auto-tag {
    display:inline-flex;align-items:center;gap:4px;
    font-size:10.5px;font-weight:500;
    background:rgba(37,211,102,.08);color:var(--wa);
    padding:2px 7px;border-radius:4px;margin-bottom:4px;
  }

  /* COMPOSE */
  .compose {
    padding:14px 20px; border-top:1px solid var(--border);
    background:var(--surface);
    display:flex; flex-direction:column; gap:10px;
  }
  .compose-channel-pick { display:flex; gap:6px; }
  .c-pick {
    display:flex;align-items:center;gap:5px;
    padding:5px 12px;border-radius:7px;
    cursor:pointer;font-size:12px;font-weight:500;font-family:inherit;
    border:1px solid var(--border);background:var(--surface2);color:var(--t2);
    transition:all .14s;
  }
  .c-pick.active-wa  {background:var(--wa-dim); color:var(--wa);  border-color:rgba(37,211,102,.3);}
  .c-pick.active-sms {background:var(--sms-dim);color:var(--sms); border-color:rgba(91,141,246,.3);}
  .c-pick.active-mail{background:var(--mail-dim);color:var(--mail);border-color:rgba(245,158,66,.3);}

  .compose-row { display:flex; gap:10px; align-items:flex-end; }
  .compose-input {
    flex:1; background:var(--surface2); border:1px solid var(--border);
    border-radius:9px; padding:10px 14px;
    color:var(--t1); font-size:13.5px; font-family:inherit;
    resize:none; outline:none; line-height:1.5;
    transition:border-color .14s; min-height:44px; max-height:100px;
  }
  .compose-input:focus{border-color:var(--wa);}
  .compose-input::placeholder{color:var(--t3);}
  .compose-actions{display:flex;gap:7px;align-items:center;}
  .icon-btn{
    width:36px;height:36px;border-radius:8px;
    background:var(--surface2);border:1px solid var(--border);
    display:flex;align-items:center;justify-content:center;
    cursor:pointer;font-size:15px;transition:all .14s;
  }
  .icon-btn:hover{border-color:var(--wa);}
  .send-btn {
    height:36px;padding:0 18px;border-radius:8px;
    font-family:inherit;font-size:13px;font-weight:600;
    cursor:pointer;transition:all .14s;border:none;
    display:flex;align-items:center;gap:6px;white-space:nowrap;
  }
  .send-btn.wa   {background:var(--wa); color:#0b1620;}
  .send-btn.sms  {background:var(--sms);color:#fff;}
  .send-btn.mail {background:var(--mail);color:#0b1620;}
  .send-btn:hover{opacity:.88;transform:translateY(-1px);}

  /* RIGHT: PATIENT PROFILE */
  .profile-pane {
    width:260px;flex-shrink:0;
    border-left:1px solid var(--border);
    background:var(--surface);
    display:flex;flex-direction:column;overflow-y:auto;
  }
  .profile-pane::-webkit-scrollbar{width:4px;}
  .profile-pane::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}

  .prof-head {
    padding:18px 16px; border-bottom:1px solid var(--border);
    display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;
  }
  .prof-av{
    width:52px;height:52px;border-radius:13px;
    display:flex;align-items:center;justify-content:center;
    font-size:20px;font-weight:700;
  }
  .prof-name{font-size:14px;font-weight:600;color:var(--t1);}
  .prof-since{font-size:11.5px;color:var(--t3);}

  .ch-prefs{display:flex;gap:6px;justify-content:center;}
  .ch-pref{
    display:flex;align-items:center;gap:4px;font-size:11px;font-weight:500;
    padding:3px 9px;border-radius:6px;
  }

  .prof-section{padding:14px 16px;border-bottom:1px solid var(--border);}
  .prof-section-title{font-size:10.5px;font-weight:600;color:var(--t3);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:10px;}

  .prof-stat{
    display:flex;align-items:center;justify-content:space-between;
    padding:5px 0;font-size:12.5px;
  }
  .prof-stat-label{color:var(--t2);}
  .prof-stat-val{font-weight:500;color:var(--t1);}
  .prof-stat-val.warn{color:var(--coral);}
  .prof-stat-val.ok{color:var(--wa);}

  .hist-item{
    display:flex;align-items:flex-start;gap:8px;
    padding:7px 0;border-bottom:1px solid rgba(30,54,80,.4);
  }
  .hist-item:last-child{border-bottom:none;}
  .hist-ch-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px;}
  .hist-text{font-size:12px;color:var(--t1);line-height:1.4;}
  .hist-time{font-size:10.5px;color:var(--t3);margin-top:2px;}

  .auto-flow {
    display:flex;flex-direction:column;gap:6px;
  }
  .flow-item {
    display:flex;align-items:center;gap:8px;
    padding:7px 9px;border-radius:8px;
    background:var(--surface2);border:1px solid var(--border);
    font-size:12px;
  }
  .flow-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;}
  .flow-label{flex:1;color:var(--t2);}
  .flow-status{font-size:10.5px;font-weight:500;}
  .flow-status.active{color:var(--wa);}
  .flow-status.pending{color:var(--mail);}
  .flow-status.done{color:var(--t3);}

  /* AUTOMATION PANEL (tab) */
  .auto-panel{flex:1;overflow-y:auto;padding:24px;}
  .auto-panel::-webkit-scrollbar{width:4px;}
  .auto-panel::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}

  .auto-header{margin-bottom:20px;}
  .auto-title{font-family:'DM Serif Display',serif;font-size:22px;color:var(--t1);}
  .auto-sub{font-size:13px;color:var(--t2);margin-top:4px;}

  .flows-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}

  .flow-card {
    background:var(--surface);border:1px solid var(--border);
    border-radius:13px;padding:16px;
    display:flex;flex-direction:column;gap:10px;
    transition:border-color .15s,transform .15s;cursor:pointer;
  }
  .flow-card:hover{border-color:rgba(37,211,102,.25);transform:translateY(-1px);}

  .fc-head{display:flex;align-items:flex-start;justify-content:space-between;}
  .fc-icon{font-size:20px;}
  .toggle {
    width:36px;height:20px;border-radius:10px;
    cursor:pointer;transition:background .2s;position:relative;
    flex-shrink:0;
  }
  .toggle.on{background:var(--wa);}
  .toggle.off{background:var(--border2);}
  .toggle-knob{
    position:absolute;top:3px;width:14px;height:14px;
    background:#fff;border-radius:50%;transition:left .2s;
  }
  .toggle.on  .toggle-knob{left:19px;}
  .toggle.off .toggle-knob{left:3px;}

  .fc-trigger{font-size:11px;font-weight:600;color:var(--t3);letter-spacing:.8px;text-transform:uppercase;margin-bottom:2px;}
  .fc-name{font-size:14px;font-weight:600;color:var(--t1);}
  .fc-desc{font-size:12px;color:var(--t2);line-height:1.45;}

  .fc-channels{display:flex;gap:6px;flex-wrap:wrap;}
  .fc-ch{
    display:flex;align-items:center;gap:4px;
    font-size:11px;font-weight:500;padding:3px 8px;border-radius:6px;
  }

  .fc-stats{
    display:flex;gap:16px;padding-top:8px;border-top:1px solid var(--border);
  }
  .fc-stat-val{font-family:'DM Serif Display',serif;font-size:18px;color:var(--t1);}
  .fc-stat-label{font-size:10.5px;color:var(--t3);}

  /* STATS row */
  .stats-strip{
    display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;
  }
  .stat-mini{
    background:var(--surface);border:1px solid var(--border);border-radius:10px;
    padding:14px 16px;
  }
  .stat-mini-val{font-family:'DM Serif Display',serif;font-size:26px;color:var(--t1);}
  .stat-mini-label{font-size:11px;color:var(--t3);margin-top:2px;}
  .stat-mini-trend{font-size:11px;color:var(--wa);margin-top:4px;}

  @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  .fade-in{animation:fadeIn .3s ease both;}
`;

// ── DATA ──────────────────────────────────────────────────────────────────────

const contacts = [
  { id:1, name:"María González",    initials:"MG", color:"#2dd4bf", lastMsg:"Confirmado 👍 Nos vemos mañana", time:"10:32", unread:0,  channels:["wa","mail"] },
  { id:2, name:"Carlos Mendoza",    initials:"CM", color:"#7dd3fc", lastMsg:"¿A qué hora es mi cita?",         time:"9:15",  unread:2,  channels:["wa"] },
  { id:3, name:"Roberto Vega",      initials:"RV", color:"#fbbf24", lastMsg:"Recordatorio de pago enviado",    time:"Ayer",  unread:0,  channels:["wa","sms","mail"] },
  { id:4, name:"Ana Herrera",       initials:"AH", color:"#a7f3d0", lastMsg:"Gracias por el recordatorio!",   time:"Ayer",  unread:0,  channels:["sms"] },
  { id:5, name:"Lucía Castillo",    initials:"LC", color:"#f472b6", lastMsg:"Confirmación de implante",        time:"Lun",   unread:1,  channels:["wa","mail"] },
  { id:6, name:"Diego Morales",     initials:"DM", color:"#fb7185", lastMsg:"No puedo ir, cancelo",            time:"Lun",   unread:0,  channels:["wa"] },
];

const messagesData = {
  1: [
    { id:1, dir:"out", channel:"wa",   text:"Hola María 👋 Te recordamos que tienes cita mañana jueves a las 9:00 AM con el Dr. Ramírez para tu limpieza dental. ¿Confirmas tu asistencia?", time:"9:00", auto:true, status:"read" },
    { id:2, dir:"in",  channel:"wa",   text:"Confirmado 👍 Nos vemos mañana", time:"10:32" },
    { id:3, dir:"out", channel:"mail", text:"Estimada María, adjuntamos el resumen de tu última visita y las indicaciones post-limpieza. ¡Cualquier duda estamos para ti!", time:"10:35", auto:false, status:"sent" },
  ],
  2: [
    { id:1, dir:"out", channel:"wa",   text:"Hola Carlos! Tu próxima cita de ortodoncia es el jueves 5 de marzo a las 10:30 AM con la Dra. Flores. Te esperamos 😊", time:"Ayer 4pm", auto:true, status:"read" },
    { id:2, dir:"in",  channel:"wa",   text:"¿A qué hora es mi cita?", time:"9:15" },
    { id:3, dir:"out", channel:"wa",   text:"Tu cita es a las 10:30 AM hoy Carlos. ¡Ya casi! Recuerda traer tu aparato para revisión.", time:"9:17", auto:false, status:"delivered" },
  ],
  3: [
    { id:1, dir:"out", channel:"sms",  text:"Denticenter: Roberto, tienes un saldo pendiente de $4,500 MXN. Contáctanos para coordinar tu pago. Tel: 664-000-0000", time:"Ayer", auto:true, status:"sent" },
    { id:2, dir:"out", channel:"wa",   text:"Roberto, queremos ayudarte a liquidar tu tratamiento. ¿Podemos llamarte hoy? También aceptamos pagos por transferencia 💳", time:"Ayer", auto:false, status:"delivered" },
    { id:3, dir:"out", channel:"mail", text:"Estimado Roberto, adjuntamos el estado de cuenta de tu tratamiento. Por favor contáctanos para ponernos al corriente.", time:"Ayer", auto:true, status:"sent" },
  ],
};

const automationFlows = [
  { id:1, on:true,  icon:"📅", trigger:"Al agendar cita",    name:"Confirmación de Cita",       desc:"Envía un mensaje de bienvenida con los detalles de la cita recién agendada.", channels:["wa"],          sent:1842, rate:"94%" },
  { id:2, on:true,  icon:"⏰", trigger:"24h antes",          name:"Recordatorio 24 horas",       desc:"Recuerda la cita con opciones para confirmar, cancelar o reagendar fácilmente.", channels:["wa","sms"],    sent:1654, rate:"89%" },
  { id:3, on:true,  icon:"🔔", trigger:"1h antes",           name:"Recordatorio 1 hora",         desc:"Aviso final antes de la cita para reducir no-shows al mínimo posible.", channels:["wa"],          sent:1590, rate:"91%" },
  { id:4, on:true,  icon:"⭐", trigger:"2h después de cita", name:"Seguimiento Post-Cita",       desc:"Pregunta cómo se sintió el paciente y solicita recomendación o reseña.", channels:["wa"],          sent:980,  rate:"88%" },
  { id:5, on:true,  icon:"💌", trigger:"24h después",        name:"Resumen y Próximos Pasos",    desc:"Envía instrucciones de cuidado post-tratamiento e invita a reagendar.", channels:["wa","mail"],   sent:960,  rate:"87%" },
  { id:6, on:false, icon:"🔄", trigger:"90 días sin visita", name:"Campaña de Reactivación",    desc:"Contacta pacientes inactivos con una oferta especial para volver.", channels:["wa","mail"],   sent:312,  rate:"42%" },
  { id:7, on:true,  icon:"💳", trigger:"15 días pendiente",  name:"Recordatorio de Pago",       desc:"Mensaje amable recordando saldo pendiente con opciones de pago.", channels:["wa","sms"],    sent:87,   rate:"73%" },
  { id:8, on:false, icon:"📣", trigger:"Manual",             name:"Campaña Personalizada",      desc:"Envía un mensaje masivo a un segmento de pacientes según criterios.", channels:["wa","mail","sms"], sent:0, rate:"—" },
];

const chConfig = {
  wa:   { label:"WhatsApp", color:"#25d366", bg:"rgba(37,211,102,.12)",  icon:"💬" },
  sms:  { label:"SMS",      color:"#5b8df6", bg:"rgba(91,141,246,.12)",  icon:"📱" },
  mail: { label:"Email",    color:"#f59e42", bg:"rgba(245,158,66,.12)",  icon:"✉️" },
};

// ── COMPONENT ────────────────────────────────────────────────────────────────

export default function ComunicacionesModule({ onNavigate = () => {} }) {
  const NAV = {"Dashboard":"dashboard","Citas":"agenda","Cierre de Cita":"cierre","Comunicaciones":"comunicaciones"};  const [mainTab, setMainTab]           = useState("inbox");   // inbox | automation
  const [selectedContact, setContact]   = useState(contacts[0]);
  const [chatChannel, setChatChannel]   = useState("wa");
  const [composeChannel, setCompose]    = useState("wa");
  const [composeText, setComposeText]   = useState("");
  const [flows, setFlows]               = useState(automationFlows);
  const [filterSearch, setFilter]       = useState("");

  const msgs = messagesData[selectedContact.id] || [];

  const toggleFlow = (id) => setFlows(f => f.map(x => x.id === id ? {...x, on:!x.on} : x));

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(filterSearch.toLowerCase())
  );

  const handleSend = () => {
    if (!composeText.trim()) return;
    setComposeText("");
  };

  const mainTabClass = (t) => {
    if (t !== mainTab) return "tab";
    return `tab ${t === "inbox" ? "active-wa" : "active-sms"}`;
  };

  return (
    <>
      <style>{S}</style>
      <div className="shell">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sb-logo">
            <div className="sb-logo-icon">🦷</div>
            <div>
              <div className="sb-logo-name">Denticenter</div>
              <div className="sb-logo-sub">CRM</div>
            </div>
          </div>
          <nav className="sb-nav">
            <div className="sb-sec">Principal</div>
            {[["▦","Dashboard"],["👥","Pacientes","312"],["📅","Citas","8","g"]].map(([ic,lb,bd,bc],i)=>(
              <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}>
                <span>{ic}</span>{lb}
                {bd && <span className={`sb-badge ${bc||"r"}`}>{bd}</span>}
              </div>
            ))}
            <div className="sb-sec" style={{marginTop:8}}>Comunicación</div>
            <div className="sb-item active" onClick={()=>onNavigate("comunicaciones")}>
              <span>💬</span>Comunicaciones
              <span className="sb-badge r">3</span>
            </div>
            <div className="sb-sec" style={{marginTop:8}}>Clínico</div>
            {[["✅","Cierre de Cita"],["🦷","Tratamientos"],["💳","Cobros","3","r"]].map(([ic,lb,bd,bc],i)=>(
              <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}
                {bd && <span className={`sb-badge ${bc||"r"}`}>{bd}</span>}
              </div>
            ))}
            <div className="sb-sec" style={{marginTop:8}}>Gestión</div>
            {[["📊","Reportes"],["⚡","Automatización"]].map(([ic,lb],i)=>(
              <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}</div>
            ))}
          </nav>
          <div className="sb-foot">
            <div className="sb-user">
              <div className="av">AR</div>
              <div><div className="av-name">Admin Recepción</div><div className="av-role">Recepcionista</div></div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          {/* TOPBAR */}
          <div className="topbar">
            <div style={{flex:1}}>
              <div className="topbar-title">Comunicaciones</div>
              <div className="topbar-sub">WhatsApp · SMS · Email — canal unificado</div>
            </div>
            <div className="tab-row">
              <div className={mainTabClass("inbox")} onClick={()=>setMainTab("inbox")}>
                💬 Bandeja
              </div>
              <div className={mainTabClass("automation")} onClick={()=>setMainTab("automation")}>
                ⚡ Automatización
              </div>
            </div>
            <div className="topbar-btn" title="Nueva campaña">📣</div>
            <div className="topbar-btn" title="Plantillas">📄</div>
          </div>

          {/* BODY */}
          <div className="comms-body">

            {mainTab === "inbox" ? (
              <>
                {/* CONTACT LIST */}
                <div className="contact-pane">
                  <div className="cp-head">
                    <div className="cp-head-row">
                      <div className="cp-title">Conversaciones</div>
                      <div className="cp-count">{contacts.length} pacientes</div>
                    </div>
                    <div className="search">
                      <span style={{color:"var(--t3)",fontSize:12}}>🔍</span>
                      <input
                        placeholder="Buscar paciente..."
                        value={filterSearch}
                        onChange={e=>setFilter(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="contact-list">
                    {filteredContacts.map(c => (
                      <div
                        key={c.id}
                        className={`contact-item ${selectedContact.id===c.id?"selected":""}`}
                        onClick={()=>setContact(c)}
                      >
                        <div className="c-av" style={{background:`${c.color}22`,color:c.color}}>{c.initials}</div>
                        <div className="c-info">
                          <div className="c-name">{c.name}</div>
                          <div className="c-preview">{c.lastMsg}</div>
                          <div className="ch-dots">
                            {c.channels.map(ch=>(
                              <div key={ch} className="ch-dot" style={{background:chConfig[ch].color}} title={chConfig[ch].label}/>
                            ))}
                          </div>
                        </div>
                        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                          <div className="c-time">{c.time}</div>
                          {c.unread > 0 && <div className="c-unread">{c.unread}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CHAT */}
                <div className="chat-pane">
                  <div className="chat-header">
                    <div className="ch-av" style={{background:`${selectedContact.color}22`,color:selectedContact.color}}>
                      {selectedContact.initials}
                    </div>
                    <div>
                      <div className="ch-name">{selectedContact.name}</div>
                      <div className="ch-status">
                        {selectedContact.channels.map(ch=>(
                          <span key={ch} style={{color:chConfig[ch].color,marginRight:6,fontSize:11.5}}>
                            {chConfig[ch].icon} {chConfig[ch].label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="ch-actions">
                      <button className="ch-btn">👤 Ver expediente</button>
                      <button className="ch-btn">📅 Agendar cita</button>
                      <button className="ch-btn">✅ Cerrar cita</button>
                    </div>
                  </div>

                  {/* Channel sub-tabs */}
                  <div className="channel-tabs">
                    {selectedContact.channels.map(ch=>(
                      <div
                        key={ch}
                        className={`ch-tab ${chatChannel===ch ? `active-${ch}` : ""}`}
                        onClick={()=>{ setChatChannel(ch); setCompose(ch); }}
                      >
                        {chConfig[ch].icon} {chConfig[ch].label}
                      </div>
                    ))}
                    <div className="ch-tab" style={{marginLeft:"auto",fontSize:11,color:"var(--t3)"}}>
                      Historial completo →
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="messages">
                    <div className="day-label">Hoy — 5 de marzo 2026</div>
                    {msgs.filter(m=> m.channel === chatChannel || true).map((m,i)=>{
                      const ch = chConfig[m.channel];
                      return (
                        <div key={m.id} className={`msg ${m.dir} ${m.channel} fade-in`} style={{animationDelay:`${i*0.05}s`}}>
                          {m.dir==="in" && (
                            <div className="msg-av" style={{background:`${selectedContact.color}22`,color:selectedContact.color}}>
                              {selectedContact.initials}
                            </div>
                          )}
                          <div>
                            {m.auto && (
                              <div className="auto-tag">⚡ Automático · {ch.label}</div>
                            )}
                            <div className="msg-bubble">{m.text}</div>
                            <div className="msg-meta">
                              <span className="msg-time">{m.time}</span>
                              <span className="msg-channel" style={{background:ch.bg,color:ch.color}}>
                                {ch.icon} {ch.label}
                              </span>
                              {m.dir==="out" && (
                                <span className={`msg-status ${m.status==="read"?"read":""}`}>
                                  {m.status==="read"?"✓✓ Leído": m.status==="delivered"?"✓✓":"✓"}
                                </span>
                              )}
                            </div>
                          </div>
                          {m.dir==="out" && (
                            <div className="msg-av" style={{background:"rgba(37,211,102,.15)",color:"var(--wa)"}}>
                              AR
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Compose */}
                  <div className="compose">
                    <div className="compose-channel-pick">
                      <span style={{fontSize:11.5,color:"var(--t3)",alignSelf:"center",marginRight:4}}>Enviar por:</span>
                      {["wa","sms","mail"].map(ch=>(
                        <button
                          key={ch}
                          className={`c-pick ${composeChannel===ch?`active-${ch}`:""}`}
                          onClick={()=>setCompose(ch)}
                        >
                          {chConfig[ch].icon} {chConfig[ch].label}
                        </button>
                      ))}
                      <button className="c-pick" style={{marginLeft:"auto"}}>
                        📄 Plantillas
                      </button>
                    </div>
                    <div className="compose-row">
                      <textarea
                        className="compose-input"
                        placeholder={`Escribe un mensaje por ${chConfig[composeChannel].label}...`}
                        value={composeText}
                        onChange={e=>setComposeText(e.target.value)}
                        rows={2}
                      />
                      <div className="compose-actions">
                        <div className="icon-btn" title="Adjuntar archivo">📎</div>
                        <div className="icon-btn" title="Emoji">😊</div>
                        <button
                          className={`send-btn ${composeChannel}`}
                          onClick={handleSend}
                        >
                          {chConfig[composeChannel].icon} Enviar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PATIENT PROFILE */}
                <div className="profile-pane">
                  <div className="prof-head">
                    <div className="prof-av" style={{background:`${selectedContact.color}22`,color:selectedContact.color}}>
                      {selectedContact.initials}
                    </div>
                    <div className="prof-name">{selectedContact.name}</div>
                    <div className="prof-since">Paciente desde 2021</div>
                    <div className="ch-prefs">
                      {selectedContact.channels.map(ch=>(
                        <span key={ch} className="ch-pref" style={{background:chConfig[ch].bg,color:chConfig[ch].color}}>
                          {chConfig[ch].icon} {chConfig[ch].label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="prof-section">
                    <div className="prof-section-title">Resumen clínico</div>
                    {[
                      ["Próxima cita","5 mar · 9:00 AM","ok"],
                      ["Último tratamiento","Limpieza dental",""],
                      ["Tratamientos activos","Ninguno",""],
                      ["Saldo pendiente","$0","ok"],
                    ].map(([l,v,c])=>(
                      <div key={l} className="prof-stat">
                        <span className="prof-stat-label">{l}</span>
                        <span className={`prof-stat-val ${c}`}>{v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="prof-section">
                    <div className="prof-section-title">Historial de mensajes</div>
                    {[
                      {ch:"wa",  text:"Recordatorio enviado",  time:"Hoy 9:00 AM"},
                      {ch:"wa",  text:"Confirmó asistencia",    time:"Hoy 10:32"},
                      {ch:"mail",text:"Resumen de visita",      time:"Hoy 10:35"},
                      {ch:"wa",  text:"Recordatorio 24h",       time:"Ayer 9:00"},
                    ].map((h,i)=>(
                      <div key={i} className="hist-item">
                        <div className="hist-ch-dot" style={{background:chConfig[h.ch].color}}/>
                        <div>
                          <div className="hist-text">{h.text}</div>
                          <div className="hist-time">{h.time} · {chConfig[h.ch].label}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="prof-section">
                    <div className="prof-section-title">Flujos activos</div>
                    <div className="auto-flow">
                      {[
                        {color:"#25d366", label:"Recordatorio 24h",    status:"active",  s:"Activo"},
                        {color:"#25d366", label:"Recordatorio 1h",     status:"pending", s:"Pendiente"},
                        {color:"#f59e42", label:"Post-cita 2h",        status:"pending", s:"Pendiente"},
                        {color:"#7ea8c4", label:"Resumen 24h",         status:"done",    s:"Enviado ✓"},
                      ].map((f,i)=>(
                        <div key={i} className="flow-item">
                          <div className="flow-dot" style={{background:f.color}}/>
                          <span className="flow-label">{f.label}</span>
                          <span className={`flow-status ${f.status}`}>{f.s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* AUTOMATION TAB */
              <div className="auto-panel fade-in">
                <div className="auto-header">
                  <div className="auto-title">Flujos de Automatización</div>
                  <div className="auto-sub">Configura cuándo y por qué canal se contacta a cada paciente automáticamente.</div>
                </div>

                <div className="stats-strip">
                  {[
                    {val:"7,425", label:"Mensajes enviados (mes)", trend:"↑ 12% vs anterior"},
                    {val:"89%",   label:"Tasa de entrega",         trend:"↑ 2pts"},
                    {val:"34%",   label:"Tasa de respuesta",       trend:"↑ 5pts"},
                    {val:"2",     label:"No-shows evitados hoy",   trend:"~$3,200 recuperados"},
                  ].map((s,i)=>(
                    <div key={i} className="stat-mini">
                      <div className="stat-mini-val">{s.val}</div>
                      <div className="stat-mini-label">{s.label}</div>
                      <div className="stat-mini-trend">{s.trend}</div>
                    </div>
                  ))}
                </div>

                <div className="flows-grid">
                  {flows.map(f=>(
                    <div key={f.id} className="flow-card">
                      <div className="fc-head">
                        <div>
                          <div className="fc-trigger">{f.trigger}</div>
                          <div style={{display:"flex",alignItems:"center",gap:8,marginTop:2}}>
                            <span className="fc-icon">{f.icon}</span>
                            <span className="fc-name">{f.name}</span>
                          </div>
                        </div>
                        <div className={`toggle ${f.on?"on":"off"}`} onClick={()=>toggleFlow(f.id)}>
                          <div className="toggle-knob"/>
                        </div>
                      </div>
                      <div className="fc-desc">{f.desc}</div>
                      <div className="fc-channels">
                        {f.channels.map(ch=>(
                          <span key={ch} className="fc-ch" style={{background:chConfig[ch].bg,color:chConfig[ch].color}}>
                            {chConfig[ch].icon} {chConfig[ch].label}
                          </span>
                        ))}
                      </div>
                      <div className="fc-stats">
                        <div className="fc-stat">
                          <div className="fc-stat-val">{f.sent.toLocaleString()}</div>
                          <div className="fc-stat-label">enviados</div>
                        </div>
                        <div className="fc-stat">
                          <div className="fc-stat-val" style={{color:f.on?"var(--wa)":"var(--t3)"}}>{f.rate}</div>
                          <div className="fc-stat-label">entrega</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
