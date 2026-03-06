import { useState, useMemo } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --bg:        #0c1a14;
    --surface:   #111e17;
    --surface2:  #172410;
    --surface3:  #1d2e1a;
    --border:    #1f3320;
    --border2:   #2a4530;

    --green:     #4ade80;
    --green-dim: rgba(74,222,128,.12);
    --green-glow:rgba(74,222,128,.22);
    --teal:      #2dd4bf;
    --teal-dim:  rgba(45,212,191,.1);
    --amber:     #fbbf24;
    --amber-dim: rgba(251,191,36,.12);
    --coral:     #fb7185;
    --coral-dim: rgba(251,113,133,.12);
    --sky:       #7dd3fc;
    --violet:    #a78bfa;
    --violet-dim:rgba(167,139,250,.12);
    --orange:    #f97316;
    --orange-dim:rgba(249,115,22,.12);

    --t1: #e4f5ea;
    --t2: #7aab88;
    --t3: #3d6648;
    --t4: #1e3824;
  }

  body { font-family:'DM Sans',sans-serif; background:var(--bg); color:var(--t1); min-height:100vh; overflow:hidden; }
  .shell { display:flex; height:100vh; overflow:hidden; }

  /* ── SIDEBAR ── */
  .sidebar { width:210px;flex-shrink:0;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column; }
  .sb-logo { padding:20px 16px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px; }
  .sb-logo-icon { width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#4ade80,#16a34a);display:flex;align-items:center;justify-content:center;font-size:16px; }
  .sb-logo-name { font-family:'Fraunces',serif;font-size:15px;color:var(--t1); }
  .sb-logo-sub  { font-size:9.5px;color:var(--green);letter-spacing:2px;text-transform:uppercase; }
  .sb-nav { padding:12px 8px;flex:1;display:flex;flex-direction:column;gap:1px; }
  .sb-sec { font-size:9.5px;font-weight:600;color:var(--t3);letter-spacing:1.4px;text-transform:uppercase;padding:10px 8px 4px; }
  .sb-item { display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:7px;cursor:pointer;transition:all .13s;color:var(--t2);font-size:12.5px;border:1px solid transparent; }
  .sb-item:hover { background:var(--surface2);color:var(--t1); }
  .sb-item.active { background:var(--green-dim);color:var(--green);border-color:rgba(74,222,128,.2);font-weight:500; }
  .sb-badge { margin-left:auto;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:8px; }
  .sb-badge.r { background:var(--coral);color:#fff; }
  .sb-badge.g { background:var(--green);color:#0c1a14; }
  .sb-badge.a { background:var(--amber);color:#0c1a14; }
  .sb-foot { padding:12px 8px;border-top:1px solid var(--border); }
  .sb-user { display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:7px;cursor:pointer; }
  .av { width:28px;height:28px;border-radius:7px;background:linear-gradient(135deg,#4ade80,#2dd4bf);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#0c1a14;flex-shrink:0; }
  .av-name { font-size:12px;font-weight:500;color:var(--t1); }
  .av-role { font-size:10px;color:var(--t3); }

  /* ── MAIN ── */
  .main { flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0; }

  /* ── TOPBAR ── */
  .topbar { height:54px;flex-shrink:0;background:rgba(12,26,20,.9);backdrop-filter:blur(14px);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 24px;gap:14px; }
  .tb-back { display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:7px;background:var(--surface2);border:1px solid var(--border);color:var(--t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .13s;font-family:inherit; }
  .tb-back:hover { border-color:var(--green);color:var(--green); }
  .tb-title { font-family:'Fraunces',serif;font-size:18px;color:var(--t1); }
  .tb-sub { font-size:11.5px;color:var(--t2); }

  /* Step progress bar */
  .step-progress { display:flex;align-items:center;gap:0;margin-left:auto; }
  .sp-item { display:flex;align-items:center;gap:0; }
  .sp-node {
    display:flex;align-items:center;gap:6px;
    padding:5px 12px;border-radius:20px;
    font-size:11.5px;font-weight:500;color:var(--t3);
    cursor:pointer;transition:all .15s;white-space:nowrap;
  }
  .sp-node:hover { color:var(--t2); }
  .sp-node.active { background:var(--green-dim);color:var(--green);border:1px solid rgba(74,222,128,.25); }
  .sp-node.done   { color:var(--green); }
  .sp-num { width:18px;height:18px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;background:var(--border2);color:var(--t3);transition:all .2s; }
  .sp-node.active .sp-num { background:var(--green);color:#0c1a14; }
  .sp-node.done   .sp-num { background:var(--green);color:#0c1a14; }
  .sp-line { width:16px;height:1px;background:var(--border2); }
  .sp-line.done { background:var(--green);opacity:.5; }

  /* ── BODY ── */
  .body { flex:1;display:flex;overflow:hidden; }

  /* ── LEFT PANEL ── */
  .left-panel { width:290px;flex-shrink:0;border-right:1px solid var(--border);display:flex;flex-direction:column;background:var(--surface);overflow-y:auto; }
  .left-panel::-webkit-scrollbar { width:4px; }
  .left-panel::-webkit-scrollbar-thumb { background:var(--border2);border-radius:2px; }

  .patient-card { padding:16px;border-bottom:1px solid var(--border);background:linear-gradient(135deg,rgba(74,222,128,.06),transparent); }
  .pc-live { font-size:10px;font-weight:600;color:var(--green);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:10px;display:flex;align-items:center;gap:6px; }
  .pc-dot  { width:7px;height:7px;border-radius:50%;background:var(--green);animation:pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.3)} }
  .pc-header { display:flex;align-items:center;gap:10px;margin-bottom:12px; }
  .pc-av { width:42px;height:42px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;flex-shrink:0; }
  .pc-name { font-family:'Fraunces',serif;font-size:16px;color:var(--t1); }
  .pc-dx   { font-size:11.5px;color:var(--t2);margin-top:1px; }
  .pc-stats { display:grid;grid-template-columns:1fr 1fr;gap:7px; }
  .pc-stat { background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:7px 9px; }
  .pc-stat-lbl { font-size:9px;font-weight:600;color:var(--t3);letter-spacing:.8px;text-transform:uppercase;margin-bottom:3px; }
  .pc-stat-val { font-size:12.5px;font-weight:600;color:var(--t1); }
  .pc-stat-val.ok     { color:var(--green); }
  .pc-stat-val.warn   { color:var(--amber); }
  .pc-stat-val.info   { color:var(--sky);font-size:11px; }
  .pc-stat-val.violet { color:var(--violet); }

  /* Steps nav in sidebar */
  .steps-nav { padding:12px 10px;display:flex;flex-direction:column;gap:2px; }
  .sn-item { display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:8px;cursor:pointer;transition:all .13s;border:1px solid transparent;color:var(--t2);font-size:12.5px; }
  .sn-item:hover { background:var(--surface2);color:var(--t1); }
  .sn-item.active { background:var(--green-dim);color:var(--green);border-color:rgba(74,222,128,.2); }
  .sn-item.done   { color:var(--t2); }
  .sn-num { width:22px;height:22px;border-radius:6px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;background:var(--border2);color:var(--t3);transition:all .2s; }
  .sn-item.active .sn-num { background:var(--green);color:#0c1a14; }
  .sn-item.done   .sn-num { background:var(--green);color:#0c1a14; }
  .sn-info { flex:1; }
  .sn-label { line-height:1.2; }
  .sn-sub   { font-size:10.5px;color:var(--t3);margin-top:1px; }

  /* Financial summary */
  .fin-summary { margin:10px;padding:13px;background:var(--surface2);border:1px solid var(--border2);border-radius:10px; }
  .fin-title { font-size:9.5px;font-weight:700;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:9px; }
  .fin-row { display:flex;justify-content:space-between;align-items:center;padding:3px 0;font-size:12px; }
  .fin-row.sep { border-top:1px solid var(--border2);margin-top:6px;padding-top:8px;font-weight:700;font-size:13px; }
  .fin-lbl { color:var(--t2); }
  .fin-val { font-weight:500;color:var(--t1); }
  .fin-val.green  { color:var(--green); }
  .fin-val.amber  { color:var(--amber); }
  .fin-val.coral  { color:var(--coral); }
  .fin-val.violet { color:var(--violet); }
  .fin-val.sky    { color:var(--sky); }

  /* ── CONTENT ── */
  .content-area { flex:1;overflow-y:auto;padding:22px;display:flex;flex-direction:column;gap:18px; }
  .content-area::-webkit-scrollbar { width:5px; }
  .content-area::-webkit-scrollbar-thumb { background:var(--border2);border-radius:3px; }

  /* Section card */
  .sec { background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden; }
  .sec-header { padding:15px 20px 12px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px; }
  .sec-icon  { font-size:17px; }
  .sec-title { font-family:'Fraunces',serif;font-size:16px;color:var(--t1);flex:1; }
  .sec-badge { font-size:11px;font-weight:600;padding:2px 9px;border-radius:20px; }
  .sec-body  { padding:18px 20px; }

  /* ── FIELD UTILITIES ── */
  .field-label { font-size:10.5px;font-weight:600;color:var(--t3);letter-spacing:.8px;text-transform:uppercase;margin-bottom:7px; }
  .field-input { background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:9px 12px;color:var(--t1);font-family:inherit;font-size:13px;outline:none;transition:border-color .13s;width:100%; }
  .field-input:focus { border-color:var(--green); }
  .field-input::placeholder { color:var(--t3); }
  .field-input option { background:#172410; }
  .notes-ta { width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:11px 13px;color:var(--t1);font-family:'DM Sans',sans-serif;font-size:13px;line-height:1.6;resize:none;outline:none;transition:border-color .13s;min-height:90px; }
  .notes-ta:focus { border-color:var(--green); }
  .notes-ta::placeholder { color:var(--t3); }
  .grid2 { display:grid;grid-template-columns:1fr 1fr;gap:12px; }
  .grid3 { display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px; }

  /* ── TOOTH CHART ── */
  .tooth-chart-grid { display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:8px; }
  .quadrant-lbl { font-size:9px;color:var(--t3);text-align:center;margin-bottom:4px;font-weight:600;letter-spacing:.8px;text-transform:uppercase; }
  .tooth-row { display:flex;gap:3px;justify-content:center; }
  .tooth { width:28px;height:32px;border-radius:5px;background:var(--surface2);border:1px solid var(--border);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:all .13s;gap:1px; }
  .tooth:hover { border-color:var(--green);background:var(--green-dim); }
  .tooth.selected { background:var(--green-dim);border-color:var(--green); }
  .tooth-icon { font-size:12px; }
  .tooth-num  { font-size:8.5px;font-weight:700;color:var(--t3); }
  .tooth.selected .tooth-num { color:var(--green); }

  /* ── CDT SEARCH ── */
  .cdt-wrap { position:relative; }
  .cdt-search { width:100%;background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:9px 13px 9px 36px;color:var(--t1);font-family:inherit;font-size:13px;outline:none;transition:border-color .13s; }
  .cdt-search:focus { border-color:var(--green); }
  .cdt-search::placeholder { color:var(--t3); }
  .cdt-si { position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:13px;color:var(--t3);pointer-events:none; }
  .cdt-dd { position:absolute;top:calc(100% + 4px);left:0;right:0;background:var(--surface);border:1px solid var(--border2);border-radius:10px;z-index:50;max-height:240px;overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,.5); }
  .cdt-dd::-webkit-scrollbar { width:4px; }
  .cdt-dd::-webkit-scrollbar-thumb { background:var(--border2);border-radius:2px; }
  .cdt-opt { display:flex;align-items:center;gap:9px;padding:9px 13px;cursor:pointer;transition:background .1s;border-bottom:1px solid rgba(31,51,32,.4); }
  .cdt-opt:last-child { border-bottom:none; }
  .cdt-opt:hover { background:var(--green-dim); }
  .cdt-tag { font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px;flex-shrink:0;font-family:monospace; }
  .cdt-info { flex:1; }
  .cdt-es { font-size:12.5px;color:var(--t1); }
  .cdt-en { font-size:10.5px;color:var(--t3);margin-top:1px; }
  .cdt-fee-tag { font-size:12px;font-weight:600;color:var(--green);white-space:nowrap; }

  /* cat pills */
  .cat-pills { display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px; }
  .cat-pill { padding:3px 9px;border-radius:20px;font-size:11px;font-weight:500;cursor:pointer;border:1px solid var(--border);color:var(--t2);background:var(--surface2);transition:all .13s; }
  .cat-pill.active { background:var(--green-dim);color:var(--green);border-color:rgba(74,222,128,.3); }

  /* ── PLAN TABLE ── */
  .plan-section-hdr { display:flex;align-items:center;justify-content:space-between;margin-bottom:10px; }
  .plan-phase-label { font-size:11px;font-weight:700;color:var(--violet);letter-spacing:.8px;text-transform:uppercase;display:flex;align-items:center;gap:6px; }
  .add-phase-btn { font-size:11px;font-weight:600;color:var(--teal);background:var(--teal-dim);border:1px solid rgba(45,212,191,.2);padding:3px 10px;border-radius:6px;cursor:pointer;font-family:inherit; }

  .plan-table-header { display:grid;grid-template-columns:70px 1fr 70px 80px 80px 80px 32px;gap:8px;padding:5px 10px;margin-bottom:4px; }
  .plan-row {
    display:grid;grid-template-columns:70px 1fr 70px 80px 80px 80px 32px;
    gap:8px;align-items:center;
    padding:9px 10px;border-radius:9px;margin-bottom:5px;
    border:1px solid var(--border);background:var(--surface2);
    transition:border-color .13s;
    animation:rowIn .2s ease;
  }
  @keyframes rowIn { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:none} }
  .plan-row:hover { border-color:var(--border2); }
  .plan-row.done-row { opacity:.6; }
  .plan-row.done-row .plan-desc { text-decoration:line-through;color:var(--t3); }

  .col-lbl { font-size:9.5px;font-weight:600;color:var(--t3);letter-spacing:.7px;text-transform:uppercase; }
  .plan-code { font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px;font-family:monospace;white-space:nowrap; }
  .plan-desc { font-size:12.5px;color:var(--t1); }
  .plan-desc-sub { font-size:10.5px;color:var(--t3);margin-top:1px; }
  .plan-tooth-in { background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:4px 6px;color:var(--t1);font-family:inherit;font-size:11.5px;outline:none;width:100%;transition:border-color .13s;text-align:center; }
  .plan-tooth-in:focus { border-color:var(--green); }
  .plan-fee-in { background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:4px 6px;color:var(--t1);font-family:inherit;font-size:11.5px;outline:none;width:100%;text-align:right;transition:border-color .13s; }
  .plan-fee-in:focus { border-color:var(--green); }
  .ins-cell { font-size:11.5px;color:var(--sky);text-align:right; }
  .pat-cell { font-size:12.5px;font-weight:600;color:var(--t1);text-align:right; }
  .del-btn { width:24px;height:24px;border-radius:5px;background:var(--coral-dim);border:1px solid rgba(251,113,133,.2);color:var(--coral);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:all .13s; }
  .del-btn:hover { background:rgba(251,113,133,.25); }

  /* Status select on plan row */
  .status-sel { background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:3px 6px;color:var(--t1);font-family:inherit;font-size:10.5px;outline:none;cursor:pointer; }
  .status-sel option { background:#172410; }

  .empty-state { text-align:center;padding:26px;color:var(--t3);font-size:13px; }
  .empty-icon  { font-size:26px;margin-bottom:7px; }

  /* Plan totals footer */
  .plan-totals { display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border2); }
  .pt-card { background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:11px 13px; }
  .pt-label { font-size:9.5px;font-weight:600;color:var(--t3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px; }
  .pt-val   { font-family:'Fraunces',serif;font-size:20px; }

  /* Priority badge */
  .priority-badge { font-size:10px;font-weight:700;padding:2px 6px;border-radius:4px;white-space:nowrap; }

  /* Presentation mode toggle */
  .pres-toggle { display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px;background:var(--violet-dim);border:1px solid rgba(167,139,250,.25);cursor:pointer;font-size:12.5px;font-weight:500;color:var(--violet);font-family:inherit;transition:all .13s; }
  .pres-toggle:hover { background:rgba(167,139,250,.2); }

  /* Presentation card */
  .pres-card { background:linear-gradient(135deg,rgba(167,139,250,.06),rgba(45,212,191,.04));border:1px solid rgba(167,139,250,.2);border-radius:12px;padding:18px;margin-bottom:14px; }
  .pres-patient { font-family:'Fraunces',serif;font-size:22px;color:var(--t1);margin-bottom:4px; }
  .pres-sub { font-size:12px;color:var(--t2); }
  .pres-items { display:flex;flex-direction:column;gap:8px;margin-top:14px; }
  .pres-item { display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--surface2);border:1px solid var(--border);border-radius:9px; }
  .pres-priority { width:20px;height:20px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0; }
  .pres-desc { flex:1; }
  .pres-desc-name { font-size:13px;font-weight:500;color:var(--t1); }
  .pres-desc-code { font-size:11px;color:var(--t3);margin-top:1px; }
  .pres-fees { text-align:right; }
  .pres-total { font-family:'Fraunces',serif;font-size:16px;color:var(--t1); }
  .pres-ins   { font-size:11px;color:var(--sky);margin-top:1px; }

  /* ── PROCEDURES (Step 3) ── */
  .proc-header { display:grid;grid-template-columns:70px 1fr 70px 80px 80px 80px 32px;gap:8px;padding:5px 10px;margin-bottom:4px; }
  .proc-row { display:grid;grid-template-columns:70px 1fr 70px 80px 80px 80px 32px;gap:8px;align-items:center;padding:9px 10px;border-radius:9px;margin-bottom:5px;border:1px solid var(--border);background:var(--surface2);transition:border-color .13s;animation:rowIn .2s ease; }
  .proc-fee-in { background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:4px 6px;color:var(--t1);font-family:inherit;font-size:11.5px;outline:none;width:100%;text-align:right; }

  /* Quick-add from plan */
  .from-plan-chips { display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px; }
  .fpc { display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:500;cursor:pointer;border:1px dashed;transition:all .13s;font-family:inherit; }
  .fpc:hover { opacity:.8; }

  /* ── INSURANCE (Step 4) ── */
  .ins-bar-row { display:flex;align-items:center;gap:10px;margin-bottom:7px; }
  .ins-bar-lbl { font-size:11.5px;color:var(--t2);width:110px;flex-shrink:0; }
  .ins-bar-track { flex:1;height:6px;background:var(--border);border-radius:3px;overflow:hidden; }
  .ins-bar-fill  { height:100%;border-radius:3px;transition:width .5s; }
  .ins-bar-pct   { font-size:11.5px;font-weight:700;width:34px;text-align:right; }

  /* ── PAYMENT (Step 5) ── */
  .pay-totals { display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:18px; }
  .pay-tc { background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:13px 15px; }
  .pay-tc-lbl { font-size:9.5px;font-weight:600;color:var(--t3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px; }
  .pay-tc-val { font-family:'Fraunces',serif;font-size:24px; }
  .method-grid { display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-bottom:16px; }
  .method-btn { padding:10px 8px;border-radius:8px;border:1px solid var(--border);background:var(--surface2);cursor:pointer;transition:all .13s;display:flex;flex-direction:column;align-items:center;gap:4px;font-family:inherit; }
  .method-btn:hover { border-color:var(--border2); }
  .method-btn.active { background:var(--green-dim);border-color:rgba(74,222,128,.3); }
  .method-icon  { font-size:18px; }
  .method-label { font-size:10.5px;font-weight:500;color:var(--t2); }
  .method-btn.active .method-label { color:var(--green); }
  .pay-input-row { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px; }
  .pay-amount-in { background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:11px 13px;color:var(--t1);font-family:'Fraunces',serif;font-size:22px;outline:none;transition:border-color .13s;width:100%;text-align:right; }
  .pay-amount-in:focus { border-color:var(--green); }
  .balance-box { padding:13px 15px;border-radius:10px;display:flex;align-items:center;justify-content:space-between; }
  .balance-box.ok  { background:var(--green-dim);border:1px solid rgba(74,222,128,.2); }
  .balance-box.par { background:var(--amber-dim);border:1px solid rgba(251,191,36,.2); }

  /* ── FOOTER ── */
  .footer-cta { padding:13px 22px;border-top:1px solid var(--border);background:rgba(12,26,20,.9);backdrop-filter:blur(10px);display:flex;align-items:center;gap:10px;flex-shrink:0; }
  .cta-info { flex:1; }
  .cta-lbl  { font-size:11px;color:var(--t2); }
  .cta-amt  { font-family:'Fraunces',serif;font-size:20px;color:var(--t1); }
  .cta-amt span { font-size:12px;color:var(--t3);font-family:'DM Sans',sans-serif; }
  .btn-sec  { padding:8px 16px;border-radius:8px;font-family:inherit;font-size:12.5px;font-weight:500;background:var(--surface2);border:1px solid var(--border);color:var(--t1);cursor:pointer;transition:all .13s; }
  .btn-sec:hover { border-color:var(--green);color:var(--green); }
  .btn-pri  { padding:9px 22px;border-radius:9px;font-family:inherit;font-size:13px;font-weight:700;background:var(--green);border:none;color:#0c1a14;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:6px; }
  .btn-pri:hover { background:#3dcf70;transform:translateY(-1px);box-shadow:0 6px 18px rgba(74,222,128,.25); }
  .btn-pri:disabled { opacity:.4;cursor:not-allowed;transform:none;box-shadow:none; }
  .btn-violet { padding:8px 16px;border-radius:8px;font-family:inherit;font-size:12.5px;font-weight:600;background:var(--violet-dim);border:1px solid rgba(167,139,250,.25);color:var(--violet);cursor:pointer;transition:all .13s; }
  .btn-violet:hover { background:rgba(167,139,250,.2); }

  /* COMPLETE */
  .complete-screen { flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:40px;text-align:center;animation:fadeUp .4s ease; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:none} }
  .complete-icon  { font-size:54px;margin-bottom:4px; }
  .complete-title { font-family:'Fraunces',serif;font-size:26px;color:var(--green); }
  .complete-sub   { font-size:13.5px;color:var(--t2);max-width:420px;line-height:1.65; }
  .complete-actions { display:flex;gap:9px;flex-wrap:wrap;justify-content:center;margin-top:6px; }
  .ca-btn { padding:9px 16px;border-radius:9px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;border:1px solid; }
`;

// ── DATA ─────────────────────────────────────────────────────────────────────

const CDT_CATALOG = [
  { code:"D0120", cat:"diagnostic",   es:"Evaluación oral periódica",         fee:45   },
  { code:"D0150", cat:"diagnostic",   es:"Evaluación oral integral",           fee:85   },
  { code:"D0210", cat:"diagnostic",   es:"Radiografías – serie completa",      fee:150  },
  { code:"D0220", cat:"diagnostic",   es:"Radiografía periapical",             fee:35   },
  { code:"D0330", cat:"diagnostic",   es:"Radiografía panorámica",             fee:120  },
  { code:"D1110", cat:"preventive",   es:"Profilaxis – adulto",                fee:95   },
  { code:"D1120", cat:"preventive",   es:"Profilaxis – niño",                  fee:65   },
  { code:"D1206", cat:"preventive",   es:"Barniz de flúor tópico",             fee:40   },
  { code:"D1351", cat:"preventive",   es:"Sellante – por diente",              fee:55   },
  { code:"D2330", cat:"restorative",  es:"Resina – una superficie, anterior",  fee:180  },
  { code:"D2331", cat:"restorative",  es:"Resina – dos superficies, anterior", fee:220  },
  { code:"D2390", cat:"restorative",  es:"Resina – cuatro superficies",        fee:320  },
  { code:"D2740", cat:"restorative",  es:"Corona – porcelana/cerámica",        fee:1100 },
  { code:"D2750", cat:"restorative",  es:"Corona – porcelana sobre metal",     fee:950  },
  { code:"D2950", cat:"restorative",  es:"Espigo y muñón",                     fee:280  },
  { code:"D3310", cat:"endodontics",  es:"Conductos – diente anterior",        fee:650  },
  { code:"D3320", cat:"endodontics",  es:"Conductos – premolar",               fee:750  },
  { code:"D3330", cat:"endodontics",  es:"Conductos – molar",                  fee:950  },
  { code:"D4341", cat:"periodontics", es:"Raspado y alisado – cuadrante",      fee:280  },
  { code:"D4910", cat:"periodontics", es:"Mantenimiento periodontal",           fee:150  },
  { code:"D7140", cat:"oral_surgery", es:"Extracción de diente erupcionado",   fee:175  },
  { code:"D7210", cat:"oral_surgery", es:"Extracción quirúrgica",              fee:320  },
  { code:"D7240", cat:"oral_surgery", es:"Extracción – diente impactado óseo", fee:480  },
  { code:"D6010", cat:"implants",     es:"Colocación de implante",             fee:1800 },
  { code:"D6058", cat:"implants",     es:"Corona de porcelana sobre implante", fee:1200 },
  { code:"D8080", cat:"orthodontics", es:"Ortodoncia completa – adolescente",  fee:3500 },
  { code:"D8090", cat:"orthodontics", es:"Ortodoncia completa – adulto",       fee:4200 },
  { code:"D8670", cat:"orthodontics", es:"Visita periódica de ortodoncia",     fee:95   },
  { code:"D9110", cat:"adjunctive",   es:"Tratamiento paliativo de emergencia",fee:85   },
  { code:"D9210", cat:"adjunctive",   es:"Anestesia local",                    fee:60   },
];

const CAT = {
  diagnostic:   { color:"#7dd3fc", bg:"rgba(125,211,252,.12)", label:"Diagnóstico" },
  preventive:   { color:"#4ade80", bg:"rgba(74,222,128,.12)",  label:"Preventivo"  },
  restorative:  { color:"#fbbf24", bg:"rgba(251,191,36,.12)",  label:"Restaurativo"},
  endodontics:  { color:"#fb7185", bg:"rgba(251,113,133,.12)", label:"Endodoncia"  },
  periodontics: { color:"#a78bfa", bg:"rgba(167,139,250,.12)", label:"Periodoncia" },
  oral_surgery: { color:"#f97316", bg:"rgba(249,115,22,.12)",  label:"Cirugía"     },
  implants:     { color:"#2dd4bf", bg:"rgba(45,212,191,.12)",  label:"Implantes"   },
  orthodontics: { color:"#f472b6", bg:"rgba(244,114,182,.12)", label:"Ortodoncia"  },
  adjunctive:   { color:"#9ca3af", bg:"rgba(156,163,175,.12)", label:"Adjunto"     },
};

const INS_COVERAGE = {
  diagnostic:100, preventive:100, restorative:80,
  endodontics:60, periodontics:50, oral_surgery:80,
  implants:0, orthodontics:50, adjunctive:50,
};

const PATIENT = { name:"María González", initials:"MG", color:"#2dd4bf", dx:"Dx94038", doctor:"Dra. Flores", time:"9:00 – 9:45 AM", insurance:"Delta Dental" };

const STEPS = [
  { n:1, label:"Evaluación",         sub:"Odontograma y notas" },
  { n:2, label:"Plan de Tratamiento",sub:"Propuesta completa" },
  { n:3, label:"Realizado hoy",      sub:"Códigos CDT" },
  { n:4, label:"Seguro",             sub:"Cobertura y claim" },
  { n:5, label:"Cobro",              sub:"Método y pago" },
];

// ADA Universal Numbering System (1-32)
// Upper right→left: 1-16  |  Lower left→right: 17-32
const TEETH_UPPER = [
  [1,  2,  3,  4,  5,  6,  7,  8],   // upper right (patient's right)
  [9, 10, 11, 12, 13, 14, 15, 16],   // upper left
];
const TEETH_LOWER = [
  [32, 31, 30, 29, 28, 27, 26, 25],  // lower right
  [24, 23, 22, 21, 20, 19, 18, 17],  // lower left
];

const fmt = n => `$${Number(n||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})} USD`;

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function CierreCita({ onNavigate = () => {} }) {
  const [step, setStep]             = useState(1);
  const [done, setDone]             = useState(false);

  // Step 1
  const [teeth, setTeeth]           = useState([]);
  const [notes, setNotes]           = useState("");
  const [nextDate, setNextDate]     = useState("");
  const [nextRec, setNextRec]       = useState("");

  // Step 2 – Treatment Plan
  const [planItems, setPlanItems]   = useState([]);
  const [planSearch, setPlanSearch] = useState("");
  const [planCatF, setPlanCatF]     = useState("all");
  const [planDrop, setPlanDrop]     = useState(false);
  const [presMode, setPresMode]     = useState(false);
  const [planNotes, setPlanNotes]   = useState("");

  // Step 3 – Procedures today
  const [procs, setProcs]           = useState([]);
  const [procSearch, setProcSearch] = useState("");
  const [procCatF, setProcCatF]     = useState("all");
  const [procDrop, setProcDrop]     = useState(false);

  // Step 4 – Insurance (computed)

  // Step 5 – Payment
  const [payMethod, setPayMethod]   = useState("cash");
  const [amountPaid, setAmountPaid] = useState("");

  // ── Computed ──────────────────────────────────────────────
  const planTotal = useMemo(() => planItems.reduce((s,p)=>s+(parseFloat(p.fee)||0),0),[planItems]);
  const planIns   = useMemo(() => planItems.reduce((s,p)=>{
    const cov = INS_COVERAGE[p.cat]||0;
    return s+(parseFloat(p.fee)||0)*(cov/100);
  },[planItems]),[planItems]);
  const planPat   = planTotal - planIns;
  const planDone  = planItems.filter(p=>p.status==="completed");
  const planPending = planItems.filter(p=>p.status!=="completed");

  const procTotal = useMemo(() => procs.reduce((s,p)=>s+(parseFloat(p.fee)||0),0),[procs]);
  const procIns   = useMemo(() => procs.reduce((s,p)=>{
    const cov=INS_COVERAGE[p.cat]||0; return s+(parseFloat(p.fee)||0)*(cov/100);
  },[procs]),[procs]);
  const procPat   = procTotal - procIns;
  const paid      = parseFloat(amountPaid)||0;
  const remaining = procPat - paid;

  // ── Helpers ───────────────────────────────────────────────
  const cdtFiltered = (search, catF) => {
    const q = search.toLowerCase();
    return CDT_CATALOG.filter(c=>{
      const mc = catF==="all"||c.cat===catF;
      const mq = !q||c.code.toLowerCase().includes(q)||c.es.toLowerCase().includes(q);
      return mc && mq;
    }).slice(0,10);
  };

  const addToplan = (cdt) => {
    setPlanItems(prev=>[...prev,{
      id:Date.now(), code:cdt.code, cat:cdt.cat, es:cdt.es,
      tooth:"", fee:cdt.fee, priority:prev.length+1, status:"pending", notes:""
    }]);
    setPlanSearch(""); setPlanDrop(false);
  };

  const addToProcs = (cdt) => {
    setProcs(prev=>[...prev,{
      id:Date.now(), code:cdt.code, cat:cdt.cat, es:cdt.es,
      tooth:"", fee:cdt.fee,
    }]);
    setProcSearch(""); setProcDrop(false);
  };

  const addFromPlan = (item) => {
    if (procs.find(p=>p.code===item.code)) return;
    setProcs(prev=>[...prev,{
      id:Date.now(), code:item.code, cat:item.cat, es:item.es,
      tooth:item.tooth, fee:item.fee,
    }]);
    setPlanItems(prev=>prev.map(p=>p.id===item.id?{...p,status:"completed"}:p));
  };

  const toggleTooth = t => setTeeth(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);

  if (done) return <CompletedScreen procs={procs} pat={PATIENT} onReset={()=>{setDone(false);setStep(1);}} onNavigate={onNavigate}/>;

  return (
    <>
      <style>{S}</style>
      <div className="shell">
        <Sidebar onNavigate={onNavigate} />
        <main className="main">

          {/* TOPBAR */}
          <div className="topbar">
            <button className="tb-back">← Agenda</button>
            <div>
              <div className="tb-title">Cierre de Cita</div>
              <div className="tb-sub">{PATIENT.doctor} · {PATIENT.time}</div>
            </div>
            {/* Step progress */}
            <div className="step-progress">
              {STEPS.map((s,i)=>(
                <div key={s.n} className="sp-item">
                  <div className={`sp-node ${step===s.n?"active":step>s.n?"done":""}`} onClick={()=>setStep(s.n)}>
                    <span className="sp-num">{step>s.n?"✓":s.n}</span>
                    {s.label}
                  </div>
                  {i < STEPS.length-1 && <div className={`sp-line ${step>s.n?"done":""}`}/>}
                </div>
              ))}
            </div>
          </div>

          {/* BODY */}
          <div className="body">

            {/* LEFT PANEL */}
            <div className="left-panel">
              <div className="patient-card">
                <div className="pc-live"><div className="pc-dot"/>Cita en curso</div>
                <div className="pc-header">
                  <div className="pc-av" style={{background:`${PATIENT.color}22`,color:PATIENT.color}}>{PATIENT.initials}</div>
                  <div><div className="pc-name">{PATIENT.name}</div><div className="pc-dx">{PATIENT.dx} · {PATIENT.doctor}</div></div>
                </div>
                <div className="pc-stats">
                  <div className="pc-stat"><div className="pc-stat-lbl">Seguro</div><div className="pc-stat-val info">Delta Dental</div></div>
                  <div className="pc-stat"><div className="pc-stat-lbl">Saldo previo</div><div className="pc-stat-val ok">Al corriente</div></div>
                  <div className="pc-stat"><div className="pc-stat-lbl">Plan items</div><div className="pc-stat-val violet">{planItems.length} CDT</div></div>
                  <div className="pc-stat"><div className="pc-stat-lbl">Realizados hoy</div><div className="pc-stat-val" style={{color:procs.length>0?"var(--green)":"var(--t3)"}}>{procs.length} CDT</div></div>
                </div>
              </div>

              <div className="steps-nav">
                {STEPS.map(s=>(
                  <div key={s.n} className={`sn-item ${step===s.n?"active":""}`} onClick={()=>setStep(s.n)}>
                    <div className="sn-num">{step>s.n?"✓":s.n}</div>
                    <div className="sn-info">
                      <div className="sn-label">{s.label}</div>
                      <div className="sn-sub">{s.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Financial summary */}
              {(planItems.length > 0 || procs.length > 0) && (
                <div className="fin-summary">
                  <div className="fin-title">Resumen financiero</div>
                  {planItems.length > 0 && <>
                    <div className="fin-row"><span className="fin-lbl">Plan total</span><span className="fin-val">{fmt(planTotal)}</span></div>
                    <div className="fin-row"><span className="fin-lbl">Seguro plan</span><span className="fin-val sky">−{fmt(planIns)}</span></div>
                    <div className="fin-row"><span className="fin-lbl">Paciente plan</span><span className="fin-val violet">{fmt(planPat)}</span></div>
                  </>}
                  {procs.length > 0 && <>
                    <div style={{height:8}}/>
                    <div className="fin-row"><span className="fin-lbl">Hoy subtotal</span><span className="fin-val">{fmt(procTotal)}</span></div>
                    <div className="fin-row"><span className="fin-lbl">Seguro hoy</span><span className="fin-val sky">−{fmt(procIns)}</span></div>
                    <div className="fin-row sep"><span className="fin-lbl">Cobrar hoy</span><span className="fin-val amber">{fmt(procPat)}</span></div>
                  </>}
                  {paid>0 && <div className="fin-row"><span className="fin-lbl">Pagado</span><span className="fin-val green">{fmt(paid)}</span></div>}
                  {paid>0 && remaining>0 && <div className="fin-row"><span className="fin-lbl">Pendiente</span><span className="fin-val coral">{fmt(remaining)}</span></div>}
                </div>
              )}
            </div>

            {/* CONTENT */}
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div className="content-area">

                {/* ══ STEP 1: EVALUATION ══ */}
                {step===1 && <>
                  <div className="sec">
                    <div className="sec-header">
                      <span className="sec-icon">🦷</span>
                      <span className="sec-title">Odontograma — Dientes tratados</span>
                      {teeth.length>0 && <span className="sec-badge" style={{background:"var(--green-dim)",color:"var(--green)"}}>{teeth.length} marcados</span>}
                    </div>
                    <div className="sec-body">
                      <div className="tooth-chart-grid">
                        {[["UPPER RIGHT (#1-8)",TEETH_UPPER[0]],["UPPER LEFT (#9-16)",TEETH_UPPER[1]],
                          ["LOWER RIGHT (#32-25)",TEETH_LOWER[0]],["LOWER LEFT (#24-17)",TEETH_LOWER[1]]].map(([lbl,row])=>(
                          <div key={lbl}>
                            <div className="quadrant-lbl">{lbl}</div>
                            <div className="tooth-row">
                              {row.map(t=>(
                                <div key={t} className={`tooth ${teeth.includes(t)?"selected":""}`} onClick={()=>toggleTooth(t)}>
                                  <span className="tooth-icon">🦷</span>
                                  <span className="tooth-num">{t}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      {teeth.length>0 && <div style={{fontSize:11.5,color:"var(--green)",textAlign:"center",marginTop:6}}>Dientes: {[...teeth].sort((a,b)=>a-b).join(", ")}</div>}
                    </div>
                  </div>

                  <div className="sec">
                    <div className="sec-header"><span className="sec-icon">📝</span><span className="sec-title">Notas clínicas del doctor</span></div>
                    <div className="sec-body" style={{display:"flex",flexDirection:"column",gap:13}}>
                      <div>
                        <div className="field-label">Hallazgos y observaciones</div>
                        <textarea className="notes-ta" rows={4} placeholder="Describe el estado de la boca, hallazgos clínicos, diagnóstico, observaciones relevantes para el expediente..." value={notes} onChange={e=>setNotes(e.target.value)}/>
                      </div>
                      <div className="grid2">
                        <div>
                          <div className="field-label">Próxima cita sugerida</div>
                          <input className="field-input" type="date" value={nextDate} onChange={e=>setNextDate(e.target.value)}/>
                        </div>
                        <div>
                          <div className="field-label">Motivo siguiente cita</div>
                          <input className="field-input" placeholder="Ej: Control ortodoncia, limpieza..." value={nextRec} onChange={e=>setNextRec(e.target.value)}/>
                        </div>
                      </div>
                    </div>
                  </div>
                </>}

                {/* ══ STEP 2: TREATMENT PLAN ══ */}
                {step===2 && <>
                  {/* Header with presentation toggle */}
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div>
                      <div style={{fontFamily:"'Fraunces',serif",fontSize:18,color:"var(--t1)"}}>Plan de Tratamiento</div>
                      <div style={{fontSize:12,color:"var(--t2)",marginTop:2}}>Propuesta personalizada para {PATIENT.name}</div>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <button className="btn-violet" onClick={()=>setPresMode(!presMode)}>
                        {presMode?"📋 Modo edición":"👁 Vista paciente"}
                      </button>
                    </div>
                  </div>

                  {/* PRESENTATION MODE */}
                  {presMode ? (
                    <div className="pres-card">
                      <div className="pres-patient">Plan de Tratamiento — {PATIENT.name}</div>
                      <div className="pres-sub">Preparado por {PATIENT.doctor} · {new Date().toLocaleDateString("es-MX",{year:"numeric",month:"long",day:"numeric"})}</div>
                      {planItems.length===0 ? (
                        <div style={{textAlign:"center",padding:24,color:"var(--t3)",fontSize:13}}>Agrega procedimientos al plan para mostrar la propuesta</div>
                      ) : (
                        <>
                          <div className="pres-items">
                            {planItems.map((item,i)=>{
                              const cat = CAT[item.cat];
                              const cov = INS_COVERAGE[item.cat]||0;
                              const ins = (parseFloat(item.fee)||0)*(cov/100);
                              const pat = (parseFloat(item.fee)||0)-ins;
                              return (
                                <div key={item.id} className="pres-item">
                                  <div className="pres-priority" style={{background:cat.bg,color:cat.color}}>{i+1}</div>
                                  <div className="pres-desc">
                                    <div className="pres-desc-name">{item.es}</div>
                                    <div className="pres-desc-code">{item.code} {item.tooth && `· Diente ${item.tooth}`} · {cat.label}</div>
                                  </div>
                                  <div className="pres-fees">
                                    <div className="pres-total">{fmt(pat)}</div>
                                    {cov>0 && <div className="pres-ins">Seguro: {fmt(ins)}</div>}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          <div style={{display:"flex",justifyContent:"flex-end",gap:20,marginTop:14,paddingTop:12,borderTop:"1px solid rgba(167,139,250,.2)"}}>
                            <span style={{fontSize:13,color:"var(--sky)"}}>Seguro cubre: <strong>{fmt(planIns)}</strong></span>
                            <span style={{fontSize:13,color:"var(--violet)"}}>Total paciente: <strong>{fmt(planPat)}</strong></span>
                          </div>
                          {planNotes && <div style={{marginTop:12,padding:"10px 12px",background:"var(--surface2)",borderRadius:8,fontSize:12.5,color:"var(--t2)",borderLeft:"3px solid var(--violet)"}}>{planNotes}</div>}
                        </>
                      )}
                    </div>
                  ) : (
                    /* EDIT MODE */
                    <div className="sec">
                      <div className="sec-header">
                        <span className="sec-icon">📋</span>
                        <span className="sec-title">Procedimientos del plan</span>
                        {planItems.length>0 && <span className="sec-badge" style={{background:"var(--violet-dim)",color:"var(--violet)"}}>{planItems.length} procedimientos</span>}
                      </div>
                      <div className="sec-body">
                        {/* Category filter */}
                        <div className="cat-pills">
                          <div className={`cat-pill ${planCatF==="all"?"active":""}`} onClick={()=>setPlanCatF("all")}>Todos</div>
                          {Object.entries(CAT).map(([k,v])=>(
                            <div key={k} className={`cat-pill ${planCatF===k?"active":""}`}
                              onClick={()=>setPlanCatF(k)}
                              style={planCatF===k?{background:v.bg,color:v.color,borderColor:`${v.color}40`}:{}}
                            >{v.label}</div>
                          ))}
                        </div>

                        {/* CDT Search */}
                        <div className="cdt-wrap" style={{marginBottom:14}}>
                          <span className="cdt-si">🔍</span>
                          <input className="cdt-search" placeholder="Buscar código CDT o procedimiento para agregar al plan..."
                            value={planSearch}
                            onChange={e=>{setPlanSearch(e.target.value);setPlanDrop(true);}}
                            onFocus={()=>setPlanDrop(true)}
                            onBlur={()=>setTimeout(()=>setPlanDrop(false),150)}
                          />
                          {planDrop && cdtFiltered(planSearch,planCatF).length>0 && (
                            <div className="cdt-dd">
                              {cdtFiltered(planSearch,planCatF).map(c=>{
                                const cat=CAT[c.cat];
                                return (
                                  <div key={c.code} className="cdt-opt" onMouseDown={()=>addToplan(c)}>
                                    <span className="cdt-tag" style={{background:cat.bg,color:cat.color}}>{c.code}</span>
                                    <div className="cdt-info"><div className="cdt-es">{c.es}</div><div className="cdt-en">{cat.label}</div></div>
                                    <span className="cdt-fee-tag">{fmt(c.fee)}</span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Plan items */}
                        {planItems.length>0 ? (
                          <>
                            <div className="plan-table-header">
                              {["Código","Procedimiento","Diente","Tarifa MXN","Seguro","Paciente",""].map((h,i)=>(
                                <div key={i} className="col-lbl" style={i>=3?{textAlign:"right"}:{}}>{h}</div>
                              ))}
                            </div>
                            {planItems.map((item)=>{
                              const cat=CAT[item.cat];
                              const cov=INS_COVERAGE[item.cat]||0;
                              const ins=(parseFloat(item.fee)||0)*(cov/100);
                              const pat=(parseFloat(item.fee)||0)-ins;
                              return (
                                <div key={item.id} className={`plan-row ${item.status==="completed"?"done-row":""}`}>
                                  <span className="plan-code" style={{background:cat.bg,color:cat.color}}>{item.code}</span>
                                  <div>
                                    <div className="plan-desc">{item.es}</div>
                                    <div className="plan-desc-sub">{cat.label} · {cov}% seguro</div>
                                  </div>
                                  <input className="plan-tooth-in" placeholder="—" value={item.tooth}
                                    onChange={e=>setPlanItems(prev=>prev.map(p=>p.id===item.id?{...p,tooth:e.target.value}:p))}/>
                                  <input className="plan-fee-in" type="number" value={item.fee}
                                    onChange={e=>setPlanItems(prev=>prev.map(p=>p.id===item.id?{...p,fee:e.target.value}:p))}/>
                                  <div className="ins-cell">{cov>0?`−${fmt(ins)}`:"—"}</div>
                                  <div className="pat-cell">{fmt(pat)}</div>
                                  <div className="del-btn" onClick={()=>setPlanItems(prev=>prev.filter(p=>p.id!==item.id))}>×</div>
                                </div>
                              );
                            })}
                            {/* Totals */}
                            <div className="plan-totals">
                              {[
                                {label:"Total del plan",val:fmt(planTotal),color:"var(--t1)"},
                                {label:"Seguro cubre",val:`−${fmt(planIns)}`,color:"var(--sky)"},
                                {label:"Total paciente",val:fmt(planPat),color:"var(--violet)"},
                                {label:"Completados",val:`${planDone.length} / ${planItems.length}`,color:"var(--green)"},
                              ].map((c,i)=>(
                                <div key={i} className="pt-card">
                                  <div className="pt-label">{c.label}</div>
                                  <div className="pt-val" style={{color:c.color}}>{c.val}</div>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="empty-state"><div className="empty-icon">📋</div>Busca y agrega procedimientos para construir el plan de tratamiento</div>
                        )}

                        {/* Plan notes */}
                        <div style={{marginTop:16}}>
                          <div className="field-label">Notas del plan (visibles al paciente)</div>
                          <textarea className="notes-ta" rows={3}
                            placeholder="Indicaciones especiales, orden sugerido de tratamiento, condicionantes, etc."
                            value={planNotes} onChange={e=>setPlanNotes(e.target.value)}/>
                        </div>
                      </div>
                    </div>
                  )}
                </>}

                {/* ══ STEP 3: PROCEDURES TODAY ══ */}
                {step===3 && (
                  <div className="sec">
                    <div className="sec-header">
                      <span className="sec-icon">✅</span>
                      <span className="sec-title">Procedimientos realizados hoy</span>
                      {procs.length>0 && <span className="sec-badge" style={{background:"var(--green-dim)",color:"var(--green)"}}>{procs.length} CDT</span>}
                    </div>
                    <div className="sec-body">
                      {/* Quick-add from plan */}
                      {planPending.length>0 && (
                        <div style={{marginBottom:14}}>
                          <div className="field-label" style={{marginBottom:8}}>Agregar desde el plan de tratamiento</div>
                          <div className="from-plan-chips">
                            {planPending.map(item=>{
                              const cat=CAT[item.cat];
                              const alreadyAdded = procs.find(p=>p.code===item.code);
                              return (
                                <button key={item.id}
                                  className="fpc"
                                  style={{background:alreadyAdded?cat.bg:undefined,borderColor:cat.color,color:cat.color,opacity:alreadyAdded?.8:1}}
                                  onClick={()=>!alreadyAdded&&addFromPlan(item)}
                                >
                                  {alreadyAdded?"✓ ":""}{item.code} · {item.es.split("–")[0].trim()}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* CDT search */}
                      <div className="cat-pills">
                        <div className={`cat-pill ${procCatF==="all"?"active":""}`} onClick={()=>setProcCatF("all")}>Todos</div>
                        {Object.entries(CAT).map(([k,v])=>(
                          <div key={k} className={`cat-pill ${procCatF===k?"active":""}`}
                            onClick={()=>setProcCatF(k)}
                            style={procCatF===k?{background:v.bg,color:v.color,borderColor:`${v.color}40`}:{}}
                          >{v.label}</div>
                        ))}
                      </div>
                      <div className="cdt-wrap" style={{marginBottom:14}}>
                        <span className="cdt-si">🔍</span>
                        <input className="cdt-search" placeholder="Buscar código CDT o procedimiento realizado hoy..."
                          value={procSearch}
                          onChange={e=>{setProcSearch(e.target.value);setProcDrop(true);}}
                          onFocus={()=>setProcDrop(true)}
                          onBlur={()=>setTimeout(()=>setProcDrop(false),150)}
                        />
                        {procDrop && cdtFiltered(procSearch,procCatF).length>0 && (
                          <div className="cdt-dd">
                            {cdtFiltered(procSearch,procCatF).map(c=>{
                              const cat=CAT[c.cat];
                              return (
                                <div key={c.code} className="cdt-opt" onMouseDown={()=>addToProcs(c)}>
                                  <span className="cdt-tag" style={{background:cat.bg,color:cat.color}}>{c.code}</span>
                                  <div className="cdt-info"><div className="cdt-es">{c.es}</div><div className="cdt-en">{cat.label}</div></div>
                                  <span className="cdt-fee-tag">{fmt(c.fee)}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {procs.length>0 ? (
                        <>
                          <div className="proc-header">
                            {["Código","Procedimiento","Diente","Tarifa MXN","Seguro","Paciente",""].map((h,i)=>(
                              <div key={i} className="col-lbl" style={i>=3?{textAlign:"right"}:{}}>{h}</div>
                            ))}
                          </div>
                          {procs.map(p=>{
                            const cat=CAT[p.cat];
                            const cov=INS_COVERAGE[p.cat]||0;
                            const ins=(parseFloat(p.fee)||0)*(cov/100);
                            const pat=(parseFloat(p.fee)||0)-ins;
                            return (
                              <div key={p.id} className="proc-row">
                                <span className="plan-code" style={{background:cat.bg,color:cat.color}}>{p.code}</span>
                                <div><div className="plan-desc">{p.es}</div><div className="plan-desc-sub">{cat.label} · {cov}% seguro</div></div>
                                <input className="plan-tooth-in" placeholder="—" value={p.tooth}
                                  onChange={e=>setProcs(prev=>prev.map(x=>x.id===p.id?{...x,tooth:e.target.value}:x))}/>
                                <input className="proc-fee-in" type="number" value={p.fee}
                                  onChange={e=>setProcs(prev=>prev.map(x=>x.id===p.id?{...x,fee:e.target.value}:x))}/>
                                <div className="ins-cell">{cov>0?`−${fmt(ins)}`:"—"}</div>
                                <div className="pat-cell">{fmt(pat)}</div>
                                <div className="del-btn" onClick={()=>setProcs(prev=>prev.filter(x=>x.id!==p.id))}>×</div>
                              </div>
                            );
                          })}
                          {/* Totals */}
                          <div style={{display:"grid",gridTemplateColumns:"70px 1fr 70px 80px 80px 80px 32px",gap:8,padding:"12px 10px 0",borderTop:"1px solid var(--border2)",marginTop:4}}>
                            <div/><div/><div/>
                            <div style={{textAlign:"right",fontSize:13,fontWeight:600,color:"var(--t1)"}}>{fmt(procTotal)}</div>
                            <div style={{textAlign:"right",fontSize:13,fontWeight:600,color:"var(--sky)"}}>−{fmt(procIns)}</div>
                            <div style={{textAlign:"right",fontSize:14,fontWeight:700,color:"var(--amber)"}}>{fmt(procPat)}</div>
                            <div/>
                          </div>
                        </>
                      ) : (
                        <div className="empty-state"><div className="empty-icon">✅</div>Agrega los procedimientos realizados en esta cita o usa los botones de acceso rápido del plan</div>
                      )}
                    </div>
                  </div>
                )}

                {/* ══ STEP 4: INSURANCE ══ */}
                {step===4 && (
                  <div className="sec">
                    <div className="sec-header"><span className="sec-icon">🛡</span><span className="sec-title">Seguro dental — Delta Dental</span></div>
                    <div className="sec-body">
                      {/* Coverage bars */}
                      <div style={{background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:10,padding:16,marginBottom:16}}>
                        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                          <span style={{fontSize:18}}>🛡</span>
                          <div><div style={{fontSize:14,fontWeight:600,color:"var(--t1)"}}>Delta Dental — Plan Plus</div>
                          <div style={{fontSize:11.5,color:"var(--t2)",marginTop:1}}>ID: DDM-884421 · Titular: María González</div></div>
                          <span style={{marginLeft:"auto",fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:6,background:"rgba(125,211,252,.12)",color:"#7dd3fc"}}>Activo</span>
                        </div>
                        {Object.entries(INS_COVERAGE).map(([cat,pct])=>{
                          const cfg=CAT[cat];
                          return (
                            <div key={cat} className="ins-bar-row">
                              <span className="ins-bar-lbl">{cfg.label}</span>
                              <div className="ins-bar-track"><div className="ins-bar-fill" style={{width:`${pct}%`,background:cfg.color}}/></div>
                              <span className="ins-bar-pct" style={{color:pct===0?"var(--t3)":pct===100?"var(--green)":"var(--t1)"}}>{pct}%</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Per-procedure claim */}
                      {procs.length>0 ? (
                        <>
                          <div className="field-label" style={{marginBottom:10}}>Desglose por procedimiento — claim de hoy</div>
                          {procs.map(p=>{
                            const cat=CAT[p.cat];
                            const cov=INS_COVERAGE[p.cat]||0;
                            const ins=(parseFloat(p.fee)||0)*(cov/100);
                            const pat=(parseFloat(p.fee)||0)-ins;
                            return (
                              <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",background:"var(--surface2)",borderRadius:8,marginBottom:6,border:"1px solid var(--border)"}}>
                                <span style={{fontSize:10.5,fontWeight:700,padding:"2px 6px",borderRadius:4,background:cat.bg,color:cat.color,fontFamily:"monospace"}}>{p.code}</span>
                                <span style={{flex:1,fontSize:13,color:"var(--t1)"}}>{p.es}</span>
                                <span style={{fontSize:11,padding:"2px 8px",borderRadius:5,background:cov===0?"var(--surface3)":"rgba(125,211,252,.1)",color:cov===0?"var(--t3)":"var(--sky)"}}>{cov}% cubierto</span>
                                <span style={{fontSize:12,color:"var(--sky)",width:90,textAlign:"right"}}>Seguro: {fmt(ins)}</span>
                                <span style={{fontSize:13,fontWeight:600,color:"var(--amber)",width:90,textAlign:"right"}}>Pte: {fmt(pat)}</span>
                              </div>
                            );
                          })}
                          <div style={{display:"flex",justifyContent:"flex-end",gap:22,paddingTop:12,borderTop:"1px solid var(--border2)",marginTop:6}}>
                            <span style={{fontSize:13,color:"var(--sky)"}}>Seguro paga: <strong>{fmt(procIns)}</strong></span>
                            <span style={{fontSize:13,color:"var(--amber)"}}>Paciente paga: <strong>{fmt(procPat)}</strong></span>
                          </div>
                        </>
                      ) : (
                        <div style={{textAlign:"center",padding:20,color:"var(--t3)",fontSize:13}}>Agrega procedimientos en el paso anterior para ver el desglose del seguro</div>
                      )}
                    </div>
                  </div>
                )}

                {/* ══ STEP 5: PAYMENT ══ */}
                {step===5 && (
                  <div className="sec">
                    <div className="sec-header"><span className="sec-icon">💳</span><span className="sec-title">Cobro del día</span></div>
                    <div className="sec-body">
                      <div className="pay-totals">
                        {[
                          {label:"Total bruto",val:fmt(procTotal),color:"var(--t1)"},
                          {label:"Seguro cubre",val:`−${fmt(procIns)}`,color:"var(--sky)"},
                        ].map((c,i)=>(
                          <div key={i} className="pay-tc"><div className="pay-tc-lbl">{c.label}</div><div className="pay-tc-val" style={{color:c.color}}>{c.val}</div></div>
                        ))}
                        <div className="pay-tc" style={{background:"var(--amber-dim)",borderColor:"rgba(251,191,36,.25)"}}>
                          <div className="pay-tc-lbl">Cobrar al paciente</div>
                          <div className="pay-tc-val" style={{color:"var(--amber)"}}>{fmt(procPat)}</div>
                        </div>
                      </div>

                      <div className="field-label">Método de pago</div>
                      <div className="method-grid">
                        {[{id:"cash",icon:"💵",label:"Efectivo"},{id:"card",icon:"💳",label:"Tarjeta"},{id:"transfer",icon:"🏦",label:"Transferencia"},{id:"insurance",icon:"🛡",label:"Seguro"},{id:"mixed",icon:"🔀",label:"Mixto"}].map(m=>(
                          <button key={m.id} className={`method-btn ${payMethod===m.id?"active":""}`} onClick={()=>setPayMethod(m.id)}>
                            <span className="method-icon">{m.icon}</span>
                            <span className="method-label">{m.label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="pay-input-row">
                        <div>
                          <div className="field-label">Monto recibido (MXN)</div>
                          <input className="pay-amount-in" type="number" placeholder={procPat.toFixed(0)} value={amountPaid} onChange={e=>setAmountPaid(e.target.value)}/>
                        </div>
                        <div>
                          <div className="field-label">Referencia / comprobante</div>
                          <input className="field-input" placeholder="Número de transacción, folio, etc." style={{height:54}}/>
                        </div>
                      </div>

                      {amountPaid && (
                        <div className={`balance-box ${remaining<=0?"ok":"par"}`}>
                          <div>
                            <div style={{fontSize:12.5,fontWeight:600,color:remaining<=0?"var(--green)":"var(--amber)"}}>
                              {remaining<=0?"✓ Pago completo":"⚠ Pago parcial — quedará saldo pendiente"}
                            </div>
                            <div style={{fontSize:12,color:"var(--t2)",marginTop:2}}>
                              {remaining<=0?`Cambio al paciente: ${fmt(Math.abs(remaining))}`:
                               `Saldo a financiar: ${fmt(remaining)}`}
                            </div>
                          </div>
                          <div style={{fontFamily:"'Fraunces',serif",fontSize:24,color:remaining<=0?"var(--green)":"var(--amber)"}}>{fmt(paid)}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

              {/* FOOTER */}
              <div className="footer-cta">
                {step>1 && <button className="btn-sec" onClick={()=>setStep(s=>s-1)}>← Anterior</button>}
                <div className="cta-info">
                  <div className="cta-lbl">{STEPS[step-1].label} — Paso {step} de {STEPS.length}</div>
                  {(procs.length>0||planItems.length>0) && (
                    <div className="cta-amt">
                      {fmt(procPat||planPat)} <span>{procs.length>0?"a cobrar hoy":"plan total paciente"}</span>
                    </div>
                  )}
                </div>
                {step < STEPS.length ? (
                  <button className="btn-pri" onClick={()=>setStep(s=>s+1)}>
                    Continuar: {STEPS[step].label} →
                  </button>
                ) : (
                  <button className="btn-pri" disabled={procs.length===0} onClick={()=>setDone(true)}>
                    ✅ Cerrar cita y guardar
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

// ── SUB COMPONENTS ────────────────────────────────────────────────────────────

function CompletedScreen({ procs, pat, onReset, onNavigate = () => {} }) {
  return (
    <>
      <style>{S}</style>
      <div className="shell">
        <Sidebar onNavigate={onNavigate} />
        <main className="main">
          <div className="topbar"><div className="tb-title">Cierre de Cita</div></div>
          <div className="complete-screen">
            <div className="complete-icon">✅</div>
            <div className="complete-title">Cita cerrada exitosamente</div>
            <div className="complete-sub">
              La cita de <strong>{pat.name}</strong> fue registrada con {procs.length} procedimiento(s) CDT.
              El plan de tratamiento quedó guardado en el expediente del paciente.
              Se enviará un resumen automático por WhatsApp en 2 horas.
            </div>
            <div className="complete-actions">
              {[
                {icon:"💬",label:"Enviar resumen WhatsApp",bg:"rgba(37,211,102,.12)",color:"#25d366",border:"rgba(37,211,102,.3)"},
                {icon:"📋",label:"Ver plan de tratamiento",bg:"var(--violet-dim)",color:"var(--violet)",border:"rgba(167,139,250,.3)"},
                {icon:"📅",label:"Agendar próxima cita",bg:"var(--green-dim)",color:"var(--green)",border:"rgba(74,222,128,.3)"},
                {icon:"🧾",label:"Imprimir recibo",bg:"var(--teal-dim)",color:"var(--teal)",border:"rgba(45,212,191,.3)"},
              ].map((a,i)=>(
                <button key={i} className="ca-btn" style={{background:a.bg,color:a.color,borderColor:a.border}}>
                  {a.icon} {a.label}
                </button>
              ))}
            </div>
            <button className="btn-sec" onClick={onReset} style={{marginTop:8}}>← Volver a agenda</button>
          </div>
        </main>
      </div>
    </>
  );
}

function Sidebar({ onNavigate = () => {} }) {
  const NAV = {"Dashboard":"dashboard","Citas":"agenda","Cierre de Cita":"cierre","Comunicaciones":"comunicaciones"};
  return (
    <aside className="sidebar">
      <div className="sb-logo">
        <div className="sb-logo-icon">🦷</div>
        <div><div className="sb-logo-name">Denticenter</div><div className="sb-logo-sub">CRM</div></div>
      </div>
      <nav className="sb-nav">
        <div className="sb-sec">Principal</div>
        {[["▦","Dashboard"],["👥","Pacientes","312","g"],["📅","Citas","8","g"]].map(([ic,lb,bd,bc],i)=>(
          <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}{bd&&<span className={`sb-badge ${bc||"r"}`}>{bd}</span>}</div>
        ))}
        <div className="sb-sec" style={{marginTop:6}}>Clínico</div>
        <div className="sb-item active" onClick={()=>onNavigate("cierre")}><span>✅</span>Cierre de Cita</div>
        {[["🦷","Tratamientos"],["💳","Cobros","3","a"]].map(([ic,lb,bd,bc],i)=>(
          <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}{bd&&<span className={`sb-badge ${bc||"r"}`}>{bd}</span>}</div>
        ))}
        <div className="sb-sec" style={{marginTop:6}}>Comunicación</div>
        {[["💬","Comunicaciones","3","r"],["📊","Reportes"],["⚡","Automatización"]].map(([ic,lb,bd,bc],i)=>(
          <div key={i} className="sb-item" onClick={()=>NAV[lb]&&onNavigate(NAV[lb])}><span>{ic}</span>{lb}{bd&&<span className={`sb-badge ${bc||"r"}`}>{bd}</span>}</div>
        ))}
      </nav>
      <div className="sb-foot">
        <div className="sb-user">
          <div className="av">AR</div>
          <div><div className="av-name">Admin Recepción</div><div className="av-role">Recepcionista</div></div>
        </div>
      </div>
    </aside>
  );
}
