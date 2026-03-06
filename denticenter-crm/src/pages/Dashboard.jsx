import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --navy: #0d1b2a;
    --navy-mid: #162237;
    --navy-light: #1e3050;
    --navy-border: #243d5c;
    --teal: #2dd4bf;
    --teal-dim: #1a9e8e;
    --teal-glow: rgba(45,212,191,0.12);
    --mint: #a7f3d0;
    --coral: #fb7185;
    --amber: #fbbf24;
    --sky: #7dd3fc;
    --text-primary: #e8f4f8;
    --text-secondary: #8eafc4;
    --text-muted: #4d7a99;
    --card: rgba(22,34,55,0.85);
    --card-border: rgba(45,212,191,0.15);
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--navy);
    color: var(--text-primary);
    min-height: 100vh;
  }

  .app {
    display: flex;
    min-height: 100vh;
    background: var(--navy);
    background-image: 
      radial-gradient(ellipse 60% 50% at 80% 10%, rgba(45,212,191,0.06) 0%, transparent 60%),
      radial-gradient(ellipse 40% 40% at 10% 80%, rgba(125,211,252,0.04) 0%, transparent 50%);
  }

  /* SIDEBAR */
  .sidebar {
    width: 240px;
    min-height: 100vh;
    background: var(--navy-mid);
    border-right: 1px solid var(--navy-border);
    display: flex;
    flex-direction: column;
    padding: 0;
    position: fixed;
    left: 0; top: 0;
    z-index: 100;
  }

  .sidebar-logo {
    padding: 28px 24px 24px;
    border-bottom: 1px solid var(--navy-border);
  }

  .logo-mark {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, var(--teal), var(--teal-dim));
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }

  .logo-text {
    font-family: 'DM Serif Display', serif;
    font-size: 18px;
    color: var(--text-primary);
    letter-spacing: -0.3px;
  }

  .logo-sub {
    font-size: 10px;
    color: var(--teal);
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 500;
  }

  .sidebar-nav {
    padding: 16px 12px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .nav-section-label {
    font-size: 10px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 12px 12px 6px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s;
    color: var(--text-secondary);
    font-size: 13.5px;
    font-weight: 400;
    border: 1px solid transparent;
    position: relative;
  }

  .nav-item:hover {
    background: var(--navy-light);
    color: var(--text-primary);
  }

  .nav-item.active {
    background: var(--teal-glow);
    color: var(--teal);
    border-color: rgba(45,212,191,0.2);
    font-weight: 500;
  }

  .nav-item.active::before {
    content: '';
    position: absolute;
    left: -12px;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 20px;
    background: var(--teal);
    border-radius: 0 2px 2px 0;
  }

  .nav-icon { font-size: 15px; width: 18px; text-align: center; }

  .nav-badge {
    margin-left: auto;
    background: var(--coral);
    color: white;
    font-size: 10px;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 10px;
    min-width: 18px;
    text-align: center;
  }

  .nav-badge.amber { background: var(--amber); color: var(--navy); }
  .nav-badge.teal { background: var(--teal); color: var(--navy); }

  .sidebar-footer {
    padding: 16px 12px;
    border-top: 1px solid var(--navy-border);
  }

  .user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s;
  }

  .user-card:hover { background: var(--navy-light); }

  .avatar {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, #2dd4bf, #0ea5e9);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    color: var(--navy);
    flex-shrink: 0;
  }

  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 12.5px; font-weight: 500; color: var(--text-primary); }
  .user-role { font-size: 11px; color: var(--text-muted); }

  /* MAIN */
  .main {
    margin-left: 240px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .topbar {
    height: 60px;
    background: rgba(13,27,42,0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--navy-border);
    display: flex;
    align-items: center;
    padding: 0 32px;
    gap: 16px;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .topbar-title {
    font-family: 'DM Serif Display', serif;
    font-size: 20px;
    color: var(--text-primary);
    flex: 1;
  }

  .topbar-date {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 400;
  }

  .search-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--navy-light);
    border: 1px solid var(--navy-border);
    border-radius: 8px;
    padding: 7px 12px;
    width: 220px;
    transition: border-color 0.15s;
  }

  .search-bar:focus-within { border-color: var(--teal); }
  .search-bar input { background: none; border: none; outline: none; color: var(--text-primary); font-size: 13px; font-family: inherit; width: 100%; }
  .search-bar input::placeholder { color: var(--text-muted); }

  .topbar-btn {
    width: 36px; height: 36px;
    background: var(--navy-light);
    border: 1px solid var(--navy-border);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.15s;
    position: relative;
  }

  .topbar-btn:hover { border-color: var(--teal); background: var(--teal-glow); }

  .notif-dot {
    position: absolute;
    top: 6px; right: 6px;
    width: 7px; height: 7px;
    background: var(--coral);
    border-radius: 50%;
    border: 1.5px solid var(--navy);
  }

  /* CONTENT */
  .content {
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* ALERT BANNER */
  .alert-banner {
    background: linear-gradient(135deg, rgba(251,113,133,0.12), rgba(251,113,133,0.06));
    border: 1px solid rgba(251,113,133,0.3);
    border-radius: 12px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    animation: slideDown 0.4s ease;
  }

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .alert-icon { font-size: 18px; }
  .alert-text { flex: 1; }
  .alert-title { font-size: 13.5px; font-weight: 500; color: var(--coral); }
  .alert-sub { font-size: 12px; color: var(--text-secondary); margin-top: 1px; }
  .alert-cta {
    background: rgba(251,113,133,0.15);
    border: 1px solid rgba(251,113,133,0.3);
    color: var(--coral);
    font-family: inherit;
    font-size: 12px;
    font-weight: 500;
    padding: 6px 14px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .alert-cta:hover { background: rgba(251,113,133,0.25); }

  /* KPI CARDS */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .kpi-card {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 14px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }

  .kpi-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--accent-color, var(--teal));
    opacity: 0.6;
  }

  .kpi-card:hover {
    border-color: rgba(45,212,191,0.3);
    transform: translateY(-1px);
  }

  .kpi-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  .kpi-icon {
    width: 38px; height: 38px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    background: var(--icon-bg, var(--teal-glow));
  }

  .kpi-trend {
    font-size: 11px;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    gap: 3px;
  }

  .kpi-trend.up { background: rgba(45,212,191,0.12); color: var(--teal); }
  .kpi-trend.down { background: rgba(251,113,133,0.12); color: var(--coral); }
  .kpi-trend.warn { background: rgba(251,191,36,0.12); color: var(--amber); }

  .kpi-value {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: var(--text-primary);
    line-height: 1;
    letter-spacing: -1px;
  }

  .kpi-label {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 500;
    letter-spacing: 0.3px;
  }

  .kpi-sub {
    font-size: 11.5px;
    color: var(--text-secondary);
    margin-top: 2px;
  }

  /* MAIN GRID */
  .main-grid {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 20px;
  }

  .left-col { display: flex; flex-direction: column; gap: 20px; }
  .right-col { display: flex; flex-direction: column; gap: 20px; }

  /* SECTION CARDS */
  .section-card {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 14px;
    overflow: hidden;
  }

  .section-header {
    padding: 18px 20px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--navy-border);
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-icon { font-size: 15px; }

  .section-badge {
    background: var(--teal-glow);
    border: 1px solid rgba(45,212,191,0.2);
    color: var(--teal);
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 20px;
  }

  .section-link {
    font-size: 12px;
    color: var(--teal);
    cursor: pointer;
    font-weight: 500;
    transition: opacity 0.15s;
    background: none;
    border: none;
    font-family: inherit;
  }

  .section-link:hover { opacity: 0.7; }

  /* APPOINTMENT TABLE */
  .apt-table { width: 100%; }

  .apt-row {
    display: grid;
    grid-template-columns: 44px 1fr 110px 100px 90px;
    align-items: center;
    padding: 12px 20px;
    gap: 12px;
    border-bottom: 1px solid rgba(36,61,92,0.5);
    transition: background 0.12s;
    cursor: pointer;
  }

  .apt-row:hover { background: rgba(45,212,191,0.04); }
  .apt-row:last-child { border-bottom: none; }

  .apt-row.header {
    padding: 8px 20px;
    cursor: default;
  }

  .apt-row.header:hover { background: none; }

  .col-label {
    font-size: 10.5px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .pt-avatar {
    width: 34px; height: 34px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    color: var(--navy);
    flex-shrink: 0;
  }

  .pt-info {}
  .pt-name { font-size: 13.5px; font-weight: 500; color: var(--text-primary); }
  .pt-treatment { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; }

  .apt-time { font-size: 13px; color: var(--text-primary); font-weight: 500; }
  .apt-time span { display: block; font-size: 11px; color: var(--text-muted); font-weight: 400; }

  .doc-tag {
    font-size: 11.5px;
    color: var(--sky);
    background: rgba(125,211,252,0.1);
    padding: 3px 8px;
    border-radius: 5px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .status-pill {
    font-size: 11px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }

  .status-pill.confirmed { background: rgba(45,212,191,0.12); color: var(--teal); border: 1px solid rgba(45,212,191,0.2); }
  .status-pill.pending { background: rgba(251,191,36,0.12); color: var(--amber); border: 1px solid rgba(251,191,36,0.2); }
  .status-pill.arrived { background: rgba(167,243,208,0.12); color: var(--mint); border: 1px solid rgba(167,243,208,0.2); }
  .status-pill.cancelled { background: rgba(251,113,133,0.12); color: var(--coral); border: 1px solid rgba(251,113,133,0.2); }

  /* MINI CHART */
  .revenue-chart {
    padding: 20px;
  }

  .chart-bars {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    height: 80px;
  }

  .bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }

  .bar {
    width: 100%;
    border-radius: 4px 4px 0 0;
    background: var(--teal);
    opacity: 0.7;
    transition: opacity 0.2s;
    cursor: pointer;
    min-height: 4px;
  }

  .bar:hover { opacity: 1; }
  .bar.current { opacity: 1; background: var(--teal); box-shadow: 0 0 12px rgba(45,212,191,0.4); }

  .bar-label { font-size: 10px; color: var(--text-muted); }

  .chart-summary {
    display: flex;
    gap: 20px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--navy-border);
  }

  .chart-stat {}
  .chart-stat-val { font-family: 'DM Serif Display', serif; font-size: 22px; color: var(--text-primary); }
  .chart-stat-label { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

  /* ALERTS PANEL */
  .alerts-list { padding: 8px 0; }

  .alert-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 20px;
    border-bottom: 1px solid rgba(36,61,92,0.4);
    cursor: pointer;
    transition: background 0.12s;
  }

  .alert-item:last-child { border-bottom: none; }
  .alert-item:hover { background: rgba(45,212,191,0.03); }

  .alert-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 5px;
  }

  .alert-item-text { flex: 1; }
  .alert-item-title { font-size: 13px; font-weight: 500; color: var(--text-primary); }
  .alert-item-sub { font-size: 11.5px; color: var(--text-secondary); margin-top: 2px; }
  .alert-item-time { font-size: 11px; color: var(--text-muted); white-space: nowrap; flex-shrink: 0; }

  /* REACTIVATION */
  .reactivation-list { padding: 8px 0; }

  .react-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    border-bottom: 1px solid rgba(36,61,92,0.4);
    cursor: pointer;
    transition: background 0.12s;
  }

  .react-item:last-child { border-bottom: none; }
  .react-item:hover { background: rgba(45,212,191,0.03); }

  .react-info { flex: 1; }
  .react-name { font-size: 13px; font-weight: 500; color: var(--text-primary); }
  .react-days { font-size: 11.5px; color: var(--text-muted); margin-top: 1px; }

  .react-btn {
    background: var(--teal-glow);
    border: 1px solid rgba(45,212,191,0.2);
    color: var(--teal);
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .react-btn:hover { background: rgba(45,212,191,0.2); }

  /* QUICK ACTIONS */
  .quick-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 16px;
  }

  .qa-btn {
    background: var(--navy-light);
    border: 1px solid var(--navy-border);
    border-radius: 10px;
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    transition: all 0.15s;
    font-family: inherit;
  }

  .qa-btn:hover {
    border-color: var(--teal);
    background: var(--teal-glow);
  }

  .qa-icon { font-size: 20px; }
  .qa-label { font-size: 11.5px; color: var(--text-secondary); font-weight: 500; text-align: center; line-height: 1.3; }
  .qa-btn:hover .qa-label { color: var(--teal); }

  /* PENDING PAYMENTS */
  .payments-list { padding: 8px 0; }

  .pay-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    border-bottom: 1px solid rgba(36,61,92,0.4);
    cursor: pointer;
    transition: background 0.12s;
  }

  .pay-item:last-child { border-bottom: none; }
  .pay-item:hover { background: rgba(45,212,191,0.03); }

  .pay-info { flex: 1; }
  .pay-name { font-size: 13px; font-weight: 500; color: var(--text-primary); }
  .pay-days { font-size: 11px; color: var(--text-muted); margin-top: 1px; }

  .pay-amount {
    font-family: 'DM Serif Display', serif;
    font-size: 17px;
    color: var(--coral);
  }

  .pay-urgency {
    width: 6px; height: 28px;
    border-radius: 3px;
    flex-shrink: 0;
  }
`;

const appointments = [
  { id: 1, name: "María González", treatment: "Limpieza dental", time: "9:00 AM", duration: "45 min", doctor: "Dr. Ramírez", status: "arrived", color: "#2dd4bf" },
  { id: 2, name: "Carlos Mendoza", treatment: "Ortodoncia", time: "10:30 AM", duration: "60 min", doctor: "Dra. Flores", status: "confirmed", color: "#7dd3fc" },
  { id: 3, name: "Ana Herrera", treatment: "Extracción", time: "11:15 AM", duration: "30 min", doctor: "Dr. Torres", status: "confirmed", color: "#a7f3d0" },
  { id: 4, name: "Roberto Vega", treatment: "Blanqueamiento", time: "12:00 PM", duration: "90 min", doctor: "Dra. Flores", status: "pending", color: "#fbbf24" },
  { id: 5, name: "Lucía Castillo", treatment: "Implante dental", time: "2:00 PM", duration: "120 min", doctor: "Dr. Ramírez", status: "confirmed", color: "#2dd4bf" },
  { id: 6, name: "Diego Morales", treatment: "Consulta general", time: "4:30 PM", duration: "30 min", doctor: "Dr. Torres", status: "pending", color: "#fb7185" },
];

const alerts = [
  { id: 1, color: "#fb7185", title: "3 pacientes sin confirmar", sub: "Citas de mañana — requieren confirmación", time: "Ahora", dot: "#fb7185" },
  { id: 2, color: "#fbbf24", title: "Roberto Vega — saldo pendiente", sub: "$4,500 MXN · 22 días sin pagar", time: "Hoy", dot: "#fbbf24" },
  { id: 3, color: "#2dd4bf", title: "Nuevo paciente registrado", sub: "Sofía Torres — referida por Lucía C.", time: "Hace 1h", dot: "#2dd4bf" },
  { id: 4, color: "#7dd3fc", title: "Recordatorios enviados", sub: "12 WhatsApp enviados · 2 fallidos", time: "Hace 2h", dot: "#7dd3fc" },
];

const reactivations = [
  { id: 1, name: "Fernanda López", days: "Última visita hace 94 días", avatar: "FL", color: "#fb7185" },
  { id: 2, name: "Miguel Santos", days: "Última visita hace 112 días", avatar: "MS", color: "#fbbf24" },
  { id: 3, name: "Isabel Ruiz", days: "Última visita hace 98 días", avatar: "IR", color: "#7dd3fc" },
  { id: 4, name: "Tomás Avila", days: "Última visita hace 145 días", avatar: "TA", color: "#a7f3d0" },
];

const pendingPayments = [
  { id: 1, name: "Roberto Vega", days: "22 días", amount: "$4,500", urgency: "#fb7185" },
  { id: 2, name: "Carmen Núñez", days: "15 días", amount: "$2,800", urgency: "#fbbf24" },
  { id: 3, name: "Arturo Lima", days: "31 días", amount: "$7,200", urgency: "#fb7185" },
];

const revenueData = [
  { month: "Oct", val: 52 },
  { month: "Nov", val: 68 },
  { month: "Dic", val: 45 },
  { month: "Ene", val: 71 },
  { month: "Feb", val: 83 },
  { month: "Mar", val: 91, current: true },
];

const navItems = [
  { icon: "▦", label: "Dashboard", active: true },
  { icon: "👥", label: "Pacientes", badge: "312" },
  { icon: "📅", label: "Citas", badge: "8", badgeColor: "teal" },
  { icon: "✅", label: "Cierre de Cita" },
  { icon: "🦷", label: "Tratamientos" },
  { icon: "💳", label: "Cobros y Pagos", badge: "3", badgeColor: "amber" },
  { icon: "📊", label: "Reportes" },
  { icon: "⚡", label: "Automatización" },
];

const statusConfig = {
  arrived: { label: "En sala", dot: "●" },
  confirmed: { label: "Confirmado", dot: "●" },
  pending: { label: "Sin confirmar", dot: "○" },
  cancelled: { label: "Cancelado", dot: "×" },
};

export default function DenticenterDashboard({ onNavigate = () => {} }) {
  const [activeNav, setActiveNav] = useState(0);
  const [showAlert, setShowAlert] = useState(true);

  const maxVal = Math.max(...revenueData.map(d => d.val));

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">
              <div className="logo-icon">🦷</div>
              <div>
                <div className="logo-text">Denticenter</div>
                <div className="logo-sub">CRM</div>
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Principal</div>
            {navItems.slice(0, 3).map((item, i) => (
              <div
                key={i}
                className={`nav-item ${activeNav === i ? "active" : ""}`}
                onClick={() => { setActiveNav(i); const pages={"Dashboard":"dashboard","Citas":"agenda","Cierre de Cita":"cierre","Comunicaciones":"comunicaciones"}; if(pages[item.label]) onNavigate(pages[item.label]); }}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className={`nav-badge ${item.badgeColor || ""}`}>{item.badge}</span>
                )}
              </div>
            ))}

            <div className="nav-section-label" style={{ marginTop: 8 }}>Clínico</div>
            {navItems.slice(3, 6).map((item, i) => (
              <div
                key={i + 3}
                className={`nav-item ${activeNav === i + 3 ? "active" : ""}`}
                onClick={() => setActiveNav(i + 3)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className={`nav-badge ${item.badgeColor || ""}`}>{item.badge}</span>
                )}
              </div>
            ))}

            <div className="nav-section-label" style={{ marginTop: 8 }}>Gestión</div>
            {navItems.slice(6).map((item, i) => (
              <div
                key={i + 6}
                className={`nav-item ${activeNav === i + 6 ? "active" : ""}`}
                onClick={() => setActiveNav(i + 6)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className={`nav-badge ${item.badgeColor || ""}`}>{item.badge}</span>
                )}
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="user-card">
              <div className="avatar">AR</div>
              <div className="user-info">
                <div className="user-name">Admin Recepción</div>
                <div className="user-role">Recepcionista</div>
              </div>
              <span style={{ color: "var(--text-muted)", fontSize: 14 }}>⚙</span>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="topbar">
            <div style={{ flex: 1 }}>
              <div className="topbar-title">Dashboard</div>
              <div className="topbar-date">Jueves, 5 de marzo 2026 · Tijuana, BC</div>
            </div>

            <div className="search-bar">
              <span style={{ color: "var(--text-muted)", fontSize: 13 }}>🔍</span>
              <input placeholder="Buscar paciente..." />
            </div>

            <div className="topbar-btn">
              ⚡
            </div>
            <div className="topbar-btn">
              🔔
              <div className="notif-dot" />
            </div>
          </div>

          <div className="content">
            {/* ALERT BANNER */}
            {showAlert && (
              <div className="alert-banner">
                <div className="alert-icon">⚠️</div>
                <div className="alert-text">
                  <div className="alert-title">3 citas de mañana sin confirmar</div>
                  <div className="alert-sub">Roberto Vega, Diana Paz, Jorge Soto · Faltan menos de 18 horas</div>
                </div>
                <button className="alert-cta">Confirmar ahora</button>
                <span
                  onClick={() => setShowAlert(false)}
                  style={{ color: "var(--text-muted)", cursor: "pointer", fontSize: 16, marginLeft: 4 }}
                >×</span>
              </div>
            )}

            {/* KPIs */}
            <div className="kpi-grid">
              <div className="kpi-card" style={{ "--accent-color": "#2dd4bf" }}>
                <div className="kpi-header">
                  <div className="kpi-icon" style={{ "--icon-bg": "rgba(45,212,191,0.12)" }}>📅</div>
                  <div className="kpi-trend up">↑ 12%</div>
                </div>
                <div>
                  <div className="kpi-value">8</div>
                  <div className="kpi-label">CITAS HOY</div>
                  <div className="kpi-sub">3 confirmadas · 2 en sala</div>
                </div>
              </div>

              <div className="kpi-card" style={{ "--accent-color": "#7dd3fc" }}>
                <div className="kpi-header">
                  <div className="kpi-icon" style={{ "--icon-bg": "rgba(125,211,252,0.1)" }}>👥</div>
                  <div className="kpi-trend up">↑ 5%</div>
                </div>
                <div>
                  <div className="kpi-value">312</div>
                  <div className="kpi-label">PACIENTES ACTIVOS</div>
                  <div className="kpi-sub">+4 este mes</div>
                </div>
              </div>

              <div className="kpi-card" style={{ "--accent-color": "#fbbf24" }}>
                <div className="kpi-header">
                  <div className="kpi-icon" style={{ "--icon-bg": "rgba(251,191,36,0.1)" }}>💳</div>
                  <div className="kpi-trend warn">⚠ 3 casos</div>
                </div>
                <div>
                  <div className="kpi-value" style={{ color: "#fbbf24" }}>$14.5k</div>
                  <div className="kpi-label">SALDO PENDIENTE</div>
                  <div className="kpi-sub">MXN · 3 pacientes</div>
                </div>
              </div>

              <div className="kpi-card" style={{ "--accent-color": "#fb7185" }}>
                <div className="kpi-header">
                  <div className="kpi-icon" style={{ "--icon-bg": "rgba(251,113,133,0.1)" }}>🔄</div>
                  <div className="kpi-trend down">↑ urgente</div>
                </div>
                <div>
                  <div className="kpi-value" style={{ color: "#fb7185" }}>4</div>
                  <div className="kpi-label">A REACTIVAR</div>
                  <div className="kpi-sub">+90 días sin visita</div>
                </div>
              </div>
            </div>

            {/* MAIN GRID */}
            <div className="main-grid">
              <div className="left-col">
                {/* APPOINTMENTS */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">📋</span>
                      Citas de hoy
                      <span className="section-badge">6 programadas</span>
                    </div>
                    <button className="section-link">Ver agenda completa →</button>
                  </div>

                  <div className="apt-table">
                    <div className="apt-row header">
                      <div></div>
                      <div className="col-label">Paciente</div>
                      <div className="col-label">Hora</div>
                      <div className="col-label">Doctor</div>
                      <div className="col-label">Estado</div>
                    </div>
                    {appointments.map(apt => (
                      <div key={apt.id} className="apt-row">
                        <div
                          className="pt-avatar"
                          style={{ background: `${apt.color}22`, color: apt.color }}
                        >
                          {apt.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div className="pt-info">
                          <div className="pt-name">{apt.name}</div>
                          <div className="pt-treatment">{apt.treatment} · {apt.duration}</div>
                        </div>
                        <div className="apt-time">
                          {apt.time}
                          <span>{apt.duration}</span>
                        </div>
                        <div className="doc-tag">{apt.doctor}</div>
                        <div className={`status-pill ${apt.status}`}>
                          {statusConfig[apt.status].dot} {statusConfig[apt.status].label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* REVENUE CHART */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">📈</span>
                      Ingresos mensuales
                    </div>
                    <button className="section-link">Ver reportes →</button>
                  </div>
                  <div className="revenue-chart">
                    <div className="chart-bars">
                      {revenueData.map((d, i) => (
                        <div key={i} className="bar-group">
                          <div
                            className={`bar ${d.current ? "current" : ""}`}
                            style={{ height: `${(d.val / maxVal) * 72}px` }}
                            title={`${d.month}: $${d.val}k MXN`}
                          />
                          <div className="bar-label">{d.month}</div>
                        </div>
                      ))}
                    </div>
                    <div className="chart-summary">
                      <div className="chart-stat">
                        <div className="chart-stat-val">$91k</div>
                        <div className="chart-stat-label">Marzo (actual)</div>
                      </div>
                      <div className="chart-stat">
                        <div className="chart-stat-val" style={{ color: "#2dd4bf" }}>+9.6%</div>
                        <div className="chart-stat-label">vs mes anterior</div>
                      </div>
                      <div className="chart-stat">
                        <div className="chart-stat-val">$83k</div>
                        <div className="chart-stat-label">Promedio 6 meses</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="right-col">
                {/* QUICK ACTIONS */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">⚡</span>
                      Acciones rápidas
                    </div>
                  </div>
                  <div className="quick-actions">
                    {[
                      { icon: "📅", label: "Nueva cita" },
                      { icon: "👤", label: "Nuevo paciente" },
                      { icon: "✅", label: "Cerrar cita" },
                      { icon: "💳", label: "Registrar pago" },
                    ].map((action, i) => (
                      <button key={i} className="qa-btn">
                        <div className="qa-icon">{action.icon}</div>
                        <div className="qa-label">{action.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* ALERTS */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">🔔</span>
                      Alertas
                    </div>
                    <button className="section-link">Ver todas</button>
                  </div>
                  <div className="alerts-list">
                    {alerts.map(alert => (
                      <div key={alert.id} className="alert-item">
                        <div className="alert-dot" style={{ background: alert.dot }} />
                        <div className="alert-item-text">
                          <div className="alert-item-title">{alert.title}</div>
                          <div className="alert-item-sub">{alert.sub}</div>
                        </div>
                        <div className="alert-item-time">{alert.time}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PENDING PAYMENTS */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">💳</span>
                      Saldos pendientes
                    </div>
                    <button className="section-link">Gestionar →</button>
                  </div>
                  <div className="payments-list">
                    {pendingPayments.map(pay => (
                      <div key={pay.id} className="pay-item">
                        <div className="pay-urgency" style={{ background: `${pay.urgency}33`, borderLeft: `3px solid ${pay.urgency}` }} />
                        <div className="pay-info">
                          <div className="pay-name">{pay.name}</div>
                          <div className="pay-days">{pay.days} de retraso</div>
                        </div>
                        <div className="pay-amount">{pay.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* REACTIVATION */}
                <div className="section-card">
                  <div className="section-header">
                    <div className="section-title">
                      <span className="section-icon">🔄</span>
                      Reactivar pacientes
                    </div>
                    <button className="section-link">Ver todos →</button>
                  </div>
                  <div className="reactivation-list">
                    {reactivations.map(pt => (
                      <div key={pt.id} className="react-item">
                        <div
                          className="pt-avatar"
                          style={{
                            background: `${pt.color}22`,
                            color: pt.color,
                            width: 32, height: 32,
                            fontSize: 11, borderRadius: 8,
                          }}
                        >
                          {pt.avatar}
                        </div>
                        <div className="react-info">
                          <div className="react-name">{pt.name}</div>
                          <div className="react-days">{pt.days}</div>
                        </div>
                        <button className="react-btn">WhatsApp</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
