import { useState } from "react";
import Dashboard      from "./pages/Dashboard";
import Agenda         from "./pages/Agenda";
import Comunicaciones from "./pages/Comunicaciones";
import CierreCita     from "./pages/CierreCita";

const PAGES = {
  dashboard:      Dashboard,
  agenda:         Agenda,
  comunicaciones: Comunicaciones,
  cierre:         CierreCita,
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const Page = PAGES[page];
  return <Page onNavigate={setPage} />;
}
