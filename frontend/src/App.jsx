import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Shield, LayoutDashboard, Search, BarChart3, History, Info } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import Analytics from './pages/Analytics';
import DetectionHistory from './pages/DetectionHistory';

function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Email Scanner', path: '/scanner', icon: <Search size={20} /> },
    { name: 'Model Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
    { name: 'Detection History', path: '/history', icon: <History size={20} /> },
  ];

  return (
    <div className="w-64 bg-phish-panel h-screen fixed left-0 top-0 border-r border-slate-800 flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="bg-phish-blue/20 p-2 rounded-lg">
          <Shield className="text-phish-blue" size={28} />
        </div>
        <div>
          <h1 className="font-bold text-xl text-white tracking-wide">PhishGuard</h1>
          <p className="text-xs text-slate-400">AI Security Core</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-phish-blue/10 text-phish-blue border border-phish-blue/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-slate-200 cursor-pointer">
          <Info size={20} />
          <span className="font-medium">About</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-phish-dark">
        <Sidebar />
        <main className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scanner" element={<Scanner />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/history" element={<DetectionHistory />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
