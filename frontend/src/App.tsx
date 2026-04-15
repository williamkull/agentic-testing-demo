import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import PracticeForm from './pages/PracticeForm';
import WebTables from './pages/WebTables';

function Nav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'
    }`;
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3">
        <Link to="/" className="text-base font-semibold text-slate-900" data-testid="nav-home">
          Agentic Testing Demo
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <NavLink to="/forms/practice-form" className={linkClass} data-testid="nav-practice-form">
            Practice Form
          </NavLink>
          <NavLink to="/elements/web-tables" className={linkClass} data-testid="nav-web-tables">
            Web Tables
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forms/practice-form" element={<PracticeForm />} />
          <Route path="/elements/web-tables" element={<WebTables />} />
        </Routes>
      </main>
    </div>
  );
}
