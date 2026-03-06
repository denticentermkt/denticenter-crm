import { useState } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --bg:       #0b1620;
    --surface:  #111f2e;
    --surface2: #162840;
    --surface3: #1a3050;
    --border:   #1e3650;
    --border2:  #243f5e;

    --teal:     #2dd4bf;
    --teal-dim: rgba(45,212,191,.12);
    --coral:    #fb7185;
    --amber:    #fbbf24;
    --sky:      #7dd3fc;
    --mint:     #a7f3d0;
    --violet:   #a78bfa;

    --t1: #ddeef8;
    --t2: #7ea8c4;
    --t3: #3d6480;
    --t4: #1e3a52;
  }

  body { font-family:'DM Sans',sans-serif; background:var(--bg); color:var(--t1); min-height:100vh; overflow:hidden; }

  .shell { display:flex; height:100vh; overflow:hidden; }

  /* SIDEBAR */
  .sidebar {
    width:210px; flex-shrink:0;
    background:var(--surface); border-right:1px solid var(--border);
    display:flex; flex-direction:column;
  }
  .sb-logo { padding:20px 16px 16px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:10px; }
  .sb-logo-icon { width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#2dd4bf,#0891b2);display:flex;align-items:center;justify-content:center;font-size:16px; }
  .sb-logo-name { font-family:'DM Serif Display',serif; font-size:15px; }
  .sb-logo-sub  { font-size:9.5px; color:var(--teal); letter-spacing:2px; text-transform:uppercase; }
  .sb-nav { padding:12px 8px; flex:1; display:flex; flex-direction:column; gap:1px; }
  .sb-sec { font-size:9.5px;font-weight:600;color:var(--t3);letter-spacing:1.4px;text-transform:uppercase;padding:10px 8px 4px; }
  .sb-item { display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:7px;cursor:pointer;transition:all .13s;color:var(--t2);font-size:12.5px;border:1px solid transparent; }
  .sb-item:hover{background:var(--surface2);color:var(--t1);}
  .sb-item.active{background:var(--teal-dim);color:var(--teal);border-color:rgba(45,212,191,.2);font-weight:500;}
  .sb-badge{margin-left:auto;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:8px;}
  .sb-badge.r{background:var(--coral);color:#fff;}
  .sb-badge.g{background:var(--teal);color:#0b1620;}
  .sb-badge.a{background:var(--amber);color:#0b1620;}
  .sb-foot{padding:12px 8px;border-top:1px solid var(--border);}
  .sb-user{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:7px;cursor:pointer;transition:background .13s;}
  .sb-user:hover{background:var(--surface2);}
  .av{width:28px;height:28px;border-radius:7px;background:linear-gradient(135deg,#2dd4bf,#0ea5e9);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#0b1620;flex-shrink:0;}
  .av-name{font-size:12px;font-weight:500;}
  .av-role{font-size:10px;color:var(--t3);}

  /* MAIN */
  .main { flex:1; display:flex; flex-direction:column; overflow:hidden; min-width:0; }

  /* TOPBAR */
  .topbar {
    height:54px; flex-shrink:0;
    background:rgba(11,22,32,.9); backdrop-filter:blur(14px);
    border-bottom:1px solid var(--border);
    display:flex; align-items:center; padding:0 20px; gap:12px;
  }
  .topbar-title { font-family:'DM Serif Display',serif; font-size:18px; }
  .topbar-date  { font-size:11.5px; color:var(--t2); }
  .nav-arrow {
    width:30px;height:30px;border-radius:7px;
    background:var(--surface2);border:1px solid var(--border);
    display:flex;align-items:center;justify-content:center;
    cursor:pointer;font-size:14px;transition:all .13s;
  }
  .nav-arrow:hover{border-color:var(--teal);}
  .today-btn {
    padding:5px 12px;border-radius:7px;
    background:var(--teal-dim);border:1px solid rgba(45,212,191,.25);
    color:var(--teal);font-family:inherit;font-size:12px;font-weight:600;
    cursor:pointer;transition:all .13s;
  }
  .today-btn:hover{background:rgba(45,212,191,.2);}

  .view-toggle { display:flex;gap:3px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:3px; }
  .vt { padding:4px 12px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:500;color:var(--t2);transition:all .13s; }
  .vt:hover{color:var(--t1);}
  .vt.active{background:var(--surface3);color:var(--t1);}

  .doctor-filter {
    display:flex;align-items:center;gap:7px;
    background:var(--surface2);border:1px solid var(--border);
    border-radius:7px;padding:5px 10px;max-width:180px;
    transition:border-color .13s;
  }
  .doctor-filter:focus-within{border-color:var(--teal);}
  .doctor-filter select{background:none;border:none;outline:none;color:var(--t1);font-size:12px;font-family:inherit;width:100%;cursor:pointer;}
  .doctor-filter select option{background:#162840;}

  .topbar-right{margin-left:auto;display:flex;align-items:center;gap:8px;}
  .tb-btn{width:32px;height:32px;border-radius:7px;background:var(--surface2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;transition:all .13s;}
  .tb-btn:hover{border-color:var(--teal);}
  .new-apt-btn{
    display:flex;align-items:center;gap:6px;
    padding:6px 14px;border-radius:8px;
    background:var(--teal);color:#0b1620;
    font-family:inherit;font-size:12.5px;font-weight:700;
    cursor:pointer;border:none;transition:all .13s;
  }
  .new-apt-btn:hover{background:#26bfad;transform:translateY(-1px);}

  /* STATUS LEGEND */
  .legend-bar {
    height:34px; flex-shrink:0;
    background:var(--surface);border-bottom:1px solid var(--border);
    display:flex; align-items:center; padding:0 20px; gap:16px;
  }
  .legend-item { display:flex;align-items:center;gap:5px;font-size:11px;color:var(--t2); }
  .legend-dot  { width:9px;height:9px;border-radius:3px; }

  /* CALENDAR AREA */
  .cal-wrap { flex:1; display:flex; overflow:hidden; }

  /* TIME GUTTER */
  .time-gutter {
    width:52px; flex-shrink:0;
    background:var(--surface);
    border-right:1px solid var(--border);
    display:flex; flex-direction:column;
    overflow:hidden;
  }
  .tg-header { height:52px; border-bottom:1px solid var(--border); flex-shrink:0; }

  /* GRID */
  .grid-scroll { flex:1; overflow:auto; }
  .grid-scroll::-webkit-scrollbar{width:6px;height:6px;}
  .grid-scroll::-webkit-scrollbar-track{background:var(--bg);}
  .grid-scroll::-webkit-scrollbar-thumb{background:var(--border2);border-radius:3px;}

  .grid-inner { display:flex; flex-direction:column; min-width:max-content; }

  /* DOC HEADERS */
  .doc-headers {
    display:flex; position:sticky; top:0; z-index:20;
    background:var(--surface); border-bottom:1px solid var(--border);
  }

  .time-col-header { width:52px; flex-shrink:0; border-right:1px solid var(--border); }

  .doc-header {
    width:170px; flex-shrink:0;
    padding:10px 10px 8px;
    border-right:1px solid var(--border);
    display:flex; flex-direction:column; gap:3px;
  }
  .doc-header-top { display:flex;align-items:center;gap:6px; }
  .doc-color-bar { width:3px;height:28px;border-radius:2px;flex-shrink:0; }
  .doc-name { font-size:12.5px;font-weight:600;color:var(--t1);line-height:1.2; }
  .doc-specialty { font-size:10.5px;color:var(--t3); }
  .doc-apt-count { margin-left:auto;font-size:10px;font-weight:600;padding:1px 6px;border-radius:5px;background:var(--surface2);color:var(--t2); }

  /* ROWS */
  .grid-rows { display:flex; position:relative; }

  .time-col {
    width:52px; flex-shrink:0;
    display:flex; flex-direction:column;
    border-right:1px solid var(--border);
  }
  .time-cell {
    height:60px; flex-shrink:0;
    display:flex; align-items:flex-start; justify-content:flex-end;
    padding:4px 8px 0 0;
    border-bottom:1px solid rgba(30,54,80,.3);
  }
  .time-label { font-size:10px; color:var(--t3); font-weight:500; }

  /* DOCTOR COLUMNS */
  .doc-col {
    width:170px; flex-shrink:0;
    border-right:1px solid var(--border);
    position:relative;
  }
  .slot {
    height:60px;
    border-bottom:1px solid rgba(30,54,80,.25);
    transition:background .1s;
    cursor:pointer;
  }
  .slot:hover{background:rgba(45,212,191,.04);}
  .slot.half-hour { border-bottom:1px dashed rgba(30,54,80,.18); }
  .slot.current-hour { background:rgba(45,212,191,.03); }

  /* NOW LINE */
  .now-line {
    position:absolute; left:0; right:0;
    height:2px; background:var(--teal);
    z-index:15; pointer-events:none;
    box-shadow:0 0 8px rgba(45,212,191,.5);
  }
  .now-dot {
    position:absolute; left:-4px; top:-4px;
    width:10px;height:10px;border-radius:50%;
    background:var(--teal);
    box-shadow:0 0 8px rgba(45,212,191,.6);
  }

  /* APPOINTMENTS */
  .apt {
    position:absolute; left:3px; right:3px;
    border-radius:7px; overflow:hidden;
    cursor:pointer;
    transition:all .15s;
    z-index:10;
    border-left:3px solid;
  }
  .apt:hover { z-index:30; transform:scale(1.02); box-shadow:0 4px 20px rgba(0,0,0,.4); }

  .apt-inner { padding:4px 7px; height:100%; display:flex; flex-direction:column; justify-content:space-between; }
  .apt-name { font-size:11.5px; font-weight:600; color:#fff; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .apt-treat { font-size:10px; color:rgba(255,255,255,.7); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:1px; }
  .apt-bottom { display:flex; align-items:center; justify-content:space-between; margin-top:auto; }
  .apt-time-label { font-size:9.5px; color:rgba(255,255,255,.6); }
  .apt-status-dot { width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.5); }
  .apt-dx { font-size:9px; color:rgba(255,255,255,.5); }

  /* MINI SHORT APT */
  .apt.short .apt-inner { padding:2px 6px; flex-direction:row; align-items:center; gap:4px; }
  .apt.short .apt-name  { font-size:10.5px; flex:1; }
  .apt.short .apt-treat { display:none; }

  /* MODAL */
  .modal-overlay {
    position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);
    z-index:100;display:flex;align-items:center;justify-content:center;
    animation:fadeIn .2s ease;
  }
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

  .modal {
    background:var(--surface);border:1px solid var(--border2);
    border-radius:16px;width:440px;max-height:85vh;overflow-y:auto;
    box-shadow:0 24px 60px rgba(0,0,0,.5);
    animation:slideUp .25s ease;
  }
  .modal::-webkit-scrollbar{width:4px;}
  .modal::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px;}

  .modal-header {
    padding:20px 22px 16px;
    border-bottom:1px solid var(--border);
    display:flex;align-items:flex-start;gap:12px;
  }
  .modal-color-strip { width:4px;border-radius:2px;align-self:stretch;flex-shrink:0; }
  .modal-title-block { flex:1; }
  .modal-patient  { font-family:'DM Serif Display',serif;font-size:20px;color:var(--t1); }
  .modal-treat    { font-size:13px;color:var(--t2);margin-top:2px; }
  .modal-close    { width:28px;height:28px;border-radius:7px;background:var(--surface2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;color:var(--t2);transition:all .13s; }
  .modal-close:hover{border-color:var(--coral);color:var(--coral);}

  .modal-status-row { display:flex;align-items:center;gap:8px;padding:14px 22px;border-bottom:1px solid var(--border); }
  .status-chip {
    display:flex;align-items:center;gap:5px;
    padding:5px 12px;border-radius:20px;
    font-size:12px;font-weight:600;
  }
  .modal-body { padding:18px 22px; display:flex;flex-direction:column;gap:14px; }
  .info-grid { display:grid;grid-template-columns:1fr 1fr;gap:10px; }
  .info-item { background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:10px 12px; }
  .info-label { font-size:10px;font-weight:600;color:var(--t3);letter-spacing:.8px;text-transform:uppercase;margin-bottom:4px; }
  .info-val   { font-size:13.5px;font-weight:500;color:var(--t1); }

  .modal-actions { display:flex;gap:8px;flex-wrap:wrap; }
  .m-btn {
    flex:1;padding:9px 12px;border-radius:8px;
    font-family:inherit;font-size:12.5px;font-weight:600;
    cursor:pointer;transition:all .13s;
    display:flex;align-items:center;justify-content:center;gap:6px;
    min-width:100px;
  }
  .m-btn.primary{background:var(--teal);color:#0b1620;border:none;}
  .m-btn.primary:hover{background:#26bfad;}
  .m-btn.secondary{background:var(--surface2);border:1px solid var(--border);color:var(--t1);}
  .m-btn.secondary:hover{border-color:var(--teal);color:var(--teal);}
  .m-btn.danger{background:rgba(251,113,133,.12);border:1px solid rgba(251,113,133,.2);color:var(--coral);}
  .m-btn.danger:hover{background:rgba(251,113,133,.2);}

  .comm-chips{display:flex;gap:6px;flex-wrap:wrap;}
  .comm-chip{
    display:flex;align-items:center;gap:4px;padding:5px 10px;border-radius:6px;
    font-family:inherit;font-size:11.5px;font-weight:500;cursor:pointer;
    transition:all .13s;border:1px solid;
  }
`;

// ── DATA ────────────────────────────────────────────────────────────────────

const DOCTORS = [
  { id:"dr_ramirez", name:"Dr. Ramírez",  specialty:"Cirugía General",  color:"#2dd4bf" },
  { id:"dra_flores", name:"Dra. Flores",  specialty:"Ortodoncia",        color:"#a78bfa" },
  { id:"dr_torres",  name:"Dr. Torres",   specialty:"Endodoncia",        color:"#f59e42" },
  { id:"dra_garcia", name:"Dra. García",  specialty:"Periodoncia",       color:"#7dd3fc" },
  { id:"dr_luna",    name:"Dr. Luna",     specialty:"Implantología",     color:"#fb7185" },
  { id:"dra_medina", name:"Dra. Medina",  specialty:"Blanqueamiento",    color:"#a7f3d0" },
];

const STATUS_CONFIG = {
  confirmed:   { label:"Confirmado",    bg:"rgba(45,212,191,.18)",   border:"#2dd4bf", dot:"#2dd4bf",  textColor:"#e0faf7" },
  checkin:     { label:"En sala",       bg:"rgba(167,243,208,.18)",  border:"#a7f3d0", dot:"#a7f3d0",  textColor:"#e0faf7" },
  checkout:    { label:"Completado",    bg:"rgba(125,211,252,.18)",  border:"#7dd3fc", dot:"#7dd3fc",  textColor:"#e0faf7" },
  pending:     { label:"Sin confirmar", bg:"rgba(251,191,36,.18)",   border:"#fbbf24", dot:"#fbbf24",  textColor:"#fff9e0" },
  cancelled:   { label:"Cancelado",     bg:"rgba(251,113,133,.18)",  border:"#fb7185", dot:"#fb7185",  textColor:"#ffe0e5" },
  transfer:    { label:"Transferido",   bg:"rgba(167,139,250,.18)",  border:"#a78bfa", dot:"#a78bfa",  textColor:"#f0eeff" },
  notavail:    { label:"No disponible", bg:"rgba(62,90,120,.35)",    border:"#3d6480", dot:"#3d6480",  textColor:"#8eafc4" },
};

// slot: start offset in minutes from 8:00 AM, duration in minutes
const APPOINTMENTS = [
  // Dr. Ramírez
  { id:1,  docId:"dr_ramirez",  name:"Calen Castañeda",  dx:"Dx94038",  treat:"Limpieza dental",      status:"checkout",  start:60,  dur:45 },
  { id:2,  docId:"dr_ramirez",  name:"Carlos Barragán",  dx:"Dx7465",   treat:"Extracción",            status:"checkout",  start:120, dur:45 },
  { id:3,  docId:"dr_ramirez",  name:"Elizabeth Sánchez",dx:"Dx146718", treat:"Blanqueamiento",        status:"checkout",  start:180, dur:50 },
  { id:4,  docId:"dr_ramirez",  name:"Marie Johnson",    dx:"Dx81077",  treat:"Consulta general",      status:"confirmed", start:240, dur:60 },
  { id:5,  docId:"dr_ramirez",  name:"David Rodríguez",  dx:"Dx146851", treat:"Implante",              status:"confirmed", start:360, dur:75 },
  { id:6,  docId:"dr_ramirez",  name:"Sandra Márquez",   dx:"Dx53697",  treat:"Revisión ortodoncia",   status:"confirmed", start:420, dur:45 },
  { id:7,  docId:"dr_ramirez",  name:"María Flores",     dx:"Dx147257", treat:"Limpieza",              status:"confirmed", start:480, dur:45 },
  { id:8,  docId:"dr_ramirez",  name:"José Valladares",  dx:"Dx147375", treat:"Extracción molar",      status:"confirmed", start:540, dur:60 },
  // Dra. Flores
  { id:9,  docId:"dra_flores",  name:"María Santillán",  dx:"Dx41043",  treat:"Ortodoncia",            status:"confirmed", start:60,  dur:90 },
  { id:10, docId:"dra_flores",  name:"Jim Kone",         dx:"Dx48413",  treat:"Transferido",           status:"transfer",  start:120, dur:45 },
  { id:11, docId:"dra_flores",  name:"Oscar Sandoval",   dx:"Dx147397", treat:"Consulta brackets",     status:"checkin",   start:180, dur:60 },
  { id:12, docId:"dra_flores",  name:"Roxana Flores",    dx:"Dx93136",  treat:"Ajuste ortodoncia",     status:"confirmed", start:480, dur:45 },
  // Dr. Torres
  { id:13, docId:"dr_torres",   name:"Oleg Yevteyev",   dx:"Dx46541",  treat:"Endodoncia",            status:"transfer",  start:0,   dur:45 },
  { id:14, docId:"dr_torres",   name:"Tim Clark",        dx:"Dx146679", treat:"Transferido",           status:"transfer",  start:60,  dur:45 },
  { id:15, docId:"dr_torres",   name:"Iszak Corona",     dx:"Dx92994",  treat:"Endodoncia molar",      status:"confirmed", start:180, dur:60 },
  { id:16, docId:"dr_torres",   name:"Miriam Guzmán",   dx:"Dx146208", treat:"Revisión canal",        status:"confirmed", start:270, dur:60 },
  { id:17, docId:"dr_torres",   name:"Jovany Arroyo",    dx:"Dx104224", treat:"Endodoncia premolar",   status:"confirmed", start:330, dur:45 },
  { id:18, docId:"dr_torres",   name:"Antoinette Jones", dx:"Dx99012",  treat:"Consulta endodoncia",   status:"confirmed", start:450, dur:60 },
  // Dra. García
  { id:19, docId:"dra_garcia",  name:"Margarita Leal",   dx:"Dx53390",  treat:"Limpieza profunda",     status:"confirmed", start:0,   dur:45 },
  { id:20, docId:"dra_garcia",  name:"Darla Maddalone",  dx:"Dx1914",   treat:"Periodoncia",           status:"confirmed", start:120, dur:60 },
  { id:21, docId:"dra_garcia",  name:"Rafael Milián",    dx:"Dx147269", treat:"Detartraje",            status:"confirmed", start:180, dur:45 },
  { id:22, docId:"dra_garcia",  name:"Laura Arroyo",     dx:"Dx146208", treat:"Periodoncia avanzada",  status:"confirmed", start:270, dur:60 },
  { id:23, docId:"dra_garcia",  name:"Cynthia Pernicano",dx:"Dx93750",  treat:"Revisión encías",       status:"confirmed", start:330, dur:45 },
  { id:24, docId:"dra_garcia",  name:"Tatsumi Mercer",   dx:"Dx147304", treat:"Periodoncia fase 2",    status:"confirmed", start:450, dur:60 },
  { id:25, docId:"dra_garcia",  name:"Fidel Arroyo",     dx:"Dx104456", treat:"Consulta",              status:"confirmed", start:510, dur:60 },
  { id:26, docId:"dra_garcia",  name:"Alexander Arroyo", dx:"Dx135185", treat:"Revisión encías",       status:"confirmed", start:570, dur:45 },
  // Dr. Luna
  { id:27, docId:"dr_luna",     name:"Ricardo Jacobo",   dx:"Dx92091",  treat:"Implante titanio",      status:"checkout",  start:120, dur:60 },
  { id:28, docId:"dr_luna",     name:"Sarah Johnson",    dx:"Dx46884",  treat:"Implante revisión",     status:"checkin",   start:180, dur:45 },
  { id:29, docId:"dr_luna",     name:"Imelda Zapien",    dx:"Dx49435",  treat:"Post-implante",         status:"confirmed", start:270, dur:60 },
  { id:30, docId:"dr_luna",     name:"Mohammad Khan",    dx:"Dx43714",  treat:"Implante molar",        status:"confirmed", start:450, dur:75 },
  { id:31, docId:"dr_luna",     name:"Aaron Arroyo",     dx:"Dx135221", treat:"Evaluación implante",   status:"confirmed", start:510, dur:60 },
  // Dra. Medina
  { id:32, docId:"dra_medina",  name:"María Flores",     dx:"Dx147257", treat:"Blanqueamiento LED",    status:"confirmed", start:450, dur:60 },
  { id:33, docId:"dra_medina",  name:"Evelin González",  dx:"Dx145773", treat:"Blanqueamiento",        status:"confirmed", start:360, dur:60 },
  { id:34, docId:"dra_medina",  name:"Ariya Khan",       dx:"Dx43715",  treat:"Blanqueamiento plus",   status:"confirmed", start:420, dur:45 },
  { id:35, docId:"dra_medina",  name:"Sandra Márquez",   dx:"Dx53697",  treat:"Control bleaching",     status:"cancelled", start:480, dur:45 },
  { id:36, docId:"dra_medina",  name:"Rosario Bustamantes",dx:"Dx147374",treat:"Consulta inicial",     status:"confirmed", start:570, dur:45 },
];

// Hours 8 AM – 7 PM = 11 hours = 660 min
const HOURS = Array.from({length:12}, (_,i) => i + 8);
const PX_PER_MIN = 1; // 60px per hour
const GRID_START_MIN = 0; // offset from 8:00 AM

const formatHour = h => h <= 12 ? `${h}:00` : `${h-12}:00`;

const nowMinutes = () => {
  const now = new Date();
  return (now.getHours() - 8) * 60 + now.getMinutes();
};

export default function AgendaModule({ onNavigate = () => {} }) {
  const NAV = {"Dashboard":"dashboard","Citas":"agenda","Cierre de Cita":"cierre","Comunicaciones":"comunicaciones"};
  const [selectedApt, setSelectedApt] = useState(null);
  const [filterDoc, setFilterDoc]     = useState("all");
  const [view, setView]               = useState("day");

  const visibleDocs = filterDoc === "all"
    ? DOCTORS
    : DOCTORS.filter(d => d.id === filterDoc);

  const aptsByDoc = (docId) =>
    APPOINTMENTS.filter(a => a.docId === docId);

  const nowMin = nowMinutes();
  const nowTop = nowMin * PX_PER_MIN;

  const openApt = (apt, doc) => setSelectedApt({ ...apt, doc });
  const closeModal = () => setSelectedApt(null);

  return (
    <>
      <style>{S}</style>
      <div className="shell">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sb-logo">
            <div className="sb-logo-icon">🦷</div>
            <div><div className="sb-logo-name">Denticenter</div><div className="sb-logo-sub">CRM</div></div>
          </div>
          <nav className="sb-nav">
            <div className="sb-sec">Principal</div>
            {[["▦","Dashboard"],["👥","Pacientes","312","g"]].map(([ic,lb,bd,bc],i)=>(
              <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}
                {bd&&<span className={`sb-badge ${bc||"r"}`}>{bd}</span>}
              </div>
            ))}
            <div className="sb-sec" style={{marginTop:6}}>Agenda</div>
            <div className="sb-item active" onClick={()=>onNavigate("agenda")}><span>📅</span>Citas<span className="sb-badge g">36</span></div>
            <div className="sb-item" onClick={()=>onNavigate("comunicaciones")}><span>💬</span>Comunicaciones<span className="sb-badge r">3</span></div>
            <div className="sb-sec" style={{marginTop:6}}>Clínico</div>
            {[["✅","Cierre de Cita"],["🦷","Tratamientos"],["💳","Cobros","3","a"]].map(([ic,lb,bd,bc],i)=>(
              <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}
                {bd&&<span className={`sb-badge ${bc||"r"}`}>{bd}</span>}
              </div>
            ))}
            <div className="sb-sec" style={{marginTop:6}}>Gestión</div>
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
            <div>
              <div className="topbar-title">Agenda</div>
              <div className="topbar-date">Jueves, 5 de marzo 2026</div>
            </div>

            <div className="nav-arrow">‹</div>
            <button className="today-btn">Hoy</button>
            <div className="nav-arrow">›</div>

            <div className="view-toggle">
              {["Día","Semana","Mes"].map((v,i)=>(
                <div key={i} className={`vt ${view===v.toLowerCase()?"active":""}`} onClick={()=>setView(v.toLowerCase())}>{v}</div>
              ))}
            </div>

            <div className="doctor-filter">
              <span style={{fontSize:12,color:"var(--t3)"}}>👤</span>
              <select value={filterDoc} onChange={e=>setFilterDoc(e.target.value)}>
                <option value="all">Todos los doctores</option>
                {DOCTORS.map(d=>(
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="topbar-right">
              <div className="tb-btn" title="Buscar paciente">🔍</div>
              <div className="tb-btn" title="Imprimir agenda">🖨</div>
              <button className="new-apt-btn">+ Nueva cita</button>
            </div>
          </div>

          {/* LEGEND */}
          <div className="legend-bar">
            <span style={{fontSize:11,color:"var(--t3)",fontWeight:600,marginRight:4}}>Estados:</span>
            {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
              <div key={key} className="legend-item">
                <div className="legend-dot" style={{background:cfg.dot}}/>
                {cfg.label}
              </div>
            ))}
          </div>

          {/* CALENDAR */}
          <div className="cal-wrap">
            <div className="grid-scroll">
              <div className="grid-inner">

                {/* DOCTOR HEADERS */}
                <div className="doc-headers">
                  <div className="time-col-header" />
                  {visibleDocs.map(doc => {
                    const count = aptsByDoc(doc.id).length;
                    return (
                      <div key={doc.id} className="doc-header">
                        <div className="doc-header-top">
                          <div className="doc-color-bar" style={{background:doc.color}}/>
                          <div>
                            <div className="doc-name">{doc.name}</div>
                            <div className="doc-specialty">{doc.specialty}</div>
                          </div>
                          <div className="doc-apt-count">{count}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* GRID ROWS */}
                <div className="grid-rows">

                  {/* TIME COLUMN */}
                  <div className="time-col">
                    {HOURS.map(h => (
                      <div key={h} className="time-cell">
                        <span className="time-label">{formatHour(h)}</span>
                      </div>
                    ))}
                  </div>

                  {/* DOCTOR COLUMNS */}
                  {visibleDocs.map(doc => {
                    const apts = aptsByDoc(doc.id);
                    return (
                      <div key={doc.id} className="doc-col">
                        {/* BACKGROUND SLOTS */}
                        {HOURS.map(h => (
                          <div
                            key={h}
                            className={`slot ${h === new Date().getHours() ? "current-hour" : ""}`}
                          />
                        ))}

                        {/* NOW LINE (only on first visible doc or all) */}
                        {nowMin >= 0 && nowMin < 660 && doc.id === visibleDocs[0].id && (
                          <div className="now-line" style={{top: nowTop}}>
                            <div className="now-dot"/>
                          </div>
                        )}

                        {/* APPOINTMENTS */}
                        {apts.map(apt => {
                          const st   = STATUS_CONFIG[apt.status] || STATUS_CONFIG.pending;
                          const top  = apt.start * PX_PER_MIN;
                          const h    = apt.dur * PX_PER_MIN;
                          const short = apt.dur <= 30;
                          return (
                            <div
                              key={apt.id}
                              className={`apt ${short?"short":""}`}
                              style={{
                                top: top + 1,
                                height: h - 2,
                                background: st.bg,
                                borderLeftColor: st.border,
                              }}
                              onClick={() => openApt(apt, doc)}
                            >
                              <div className="apt-inner">
                                <div>
                                  <div className="apt-name" style={{color:st.textColor}}>{apt.name}</div>
                                  {!short && <div className="apt-treat">{apt.treat}</div>}
                                </div>
                                <div className="apt-bottom">
                                  <span className="apt-dx">{apt.dx}</span>
                                  <div className="apt-status-dot" style={{background:st.dot}}/>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          </div>
        </main>

        {/* MODAL */}
        {selectedApt && (() => {
          const apt = selectedApt;
          const st  = STATUS_CONFIG[apt.status] || STATUS_CONFIG.pending;
          const startH = 8 + Math.floor(apt.start / 60);
          const startM = apt.start % 60;
          const endMin = apt.start + apt.dur;
          const endH   = 8 + Math.floor(endMin / 60);
          const endMm  = endMin % 60;
          const fmt = (h,m) => `${h <= 12 ? h : h-12}:${m.toString().padStart(2,"0")} ${h < 12 ? "AM" : "PM"}`;
          return (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={e=>e.stopPropagation()}>
                <div className="modal-header">
                  <div className="modal-color-strip" style={{background:apt.doc.color}}/>
                  <div className="modal-title-block">
                    <div className="modal-patient">{apt.name}</div>
                    <div className="modal-treat">{apt.treat} · {apt.dx}</div>
                  </div>
                  <div className="modal-close" onClick={closeModal}>✕</div>
                </div>

                <div className="modal-status-row">
                  <div className="status-chip" style={{background:st.bg, color:st.dot, border:`1px solid ${st.border}40`}}>
                    <span style={{width:7,height:7,borderRadius:"50%",background:st.dot,display:"inline-block"}}/>
                    {st.label}
                  </div>
                  <div style={{fontSize:12,color:"var(--t2)"}}>
                    {fmt(startH, startM)} – {fmt(endH, endMm)} · {apt.dur} min
                  </div>
                </div>

                <div className="modal-body">
                  <div className="info-grid">
                    <div className="info-item">
                      <div className="info-label">Doctor</div>
                      <div className="info-val" style={{color:apt.doc.color}}>{apt.doc.name}</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Especialidad</div>
                      <div className="info-val">{apt.doc.specialty}</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Expediente</div>
                      <div className="info-val">{apt.dx}</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Duración</div>
                      <div className="info-val">{apt.dur} minutos</div>
                    </div>
                  </div>

                  <div>
                    <div className="info-label" style={{marginBottom:8}}>Contactar paciente</div>
                    <div className="comm-chips">
                      {[
                        {ch:"💬",label:"WhatsApp",bg:"rgba(37,211,102,.12)",color:"#25d366",border:"rgba(37,211,102,.3)"},
                        {ch:"📱",label:"SMS",     bg:"rgba(91,141,246,.12)",color:"#5b8df6",border:"rgba(91,141,246,.3)"},
                        {ch:"✉️",label:"Email",   bg:"rgba(245,158,66,.12)",color:"#f59e42",border:"rgba(245,158,66,.3)"},
                      ].map(c=>(
                        <button key={c.ch} className="comm-chip" style={{background:c.bg,color:c.color,borderColor:c.border}}>
                          {c.ch} {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="modal-actions">
                    <button className="m-btn primary">✅ Cerrar cita</button>
                    <button className="m-btn secondary">✏️ Editar</button>
                    <button className="m-btn secondary">👤 Expediente</button>
                  </div>
                  <div className="modal-actions">
                    <button className="m-btn secondary">🔄 Reagendar</button>
                    <button className="m-btn danger">✕ Cancelar cita</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </>
  );
}
