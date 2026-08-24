import React, { useEffect, useState } from 'react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ShieldCheck, ShieldAlert, Activity, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/history')
      .then(res => res.json())
      .then(data => setHistory(data))
      .catch(err => console.error(err));
  }, []);

  const timeData = [
    { name: 'Mon', safe: 120, phishing: 12 },
    { name: 'Tue', safe: 132, phishing: 25 },
    { name: 'Wed', safe: 101, phishing: 15 },
    { name: 'Thu', safe: 145, phishing: 45 },
    { name: 'Fri', safe: 160, phishing: 30 },
    { name: 'Sat', safe: 80, phishing: 5 },
    { name: 'Sun', safe: 95, phishing: 8 },
  ];

  const pieData = [
    { name: 'Safe Emails', value: 1120 },
    { name: 'Phishing Detected', value: 327 },
  ];
  
  const COLORS = ['#10b981', '#ef4444'];

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-2">PhishGuard Security Dashboard</h1>
      <p className="text-slate-400 mb-8">Machine-learning powered phishing email detection overview</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
          <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
            <Activity size={16} /> Emails Analyzed
          </h3>
          <p className="text-3xl font-bold text-white">1,447</p>
        </div>
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
          <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
            <ShieldAlert size={16} className="text-phish-red" /> Phishing Detected
          </h3>
          <p className="text-3xl font-bold text-phish-red">327</p>
        </div>
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
          <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
            <ShieldCheck size={16} className="text-phish-green" /> Detection Accuracy
          </h3>
          <p className="text-3xl font-bold text-phish-green">96.4%</p>
        </div>
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
          <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
            <AlertTriangle size={16} className="text-phish-amber" /> Threat Detection Rate
          </h3>
          <p className="text-3xl font-bold text-phish-amber">94.8%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg lg:col-span-2">
          <h3 className="text-xl font-bold mb-6">Detection Activity (Past 7 Days)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPhish" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b0f19', borderColor: '#1e293b', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Area type="monotone" dataKey="safe" name="Safe Emails" stroke="#10b981" fillOpacity={1} fill="url(#colorSafe)" />
                <Area type="monotone" dataKey="phishing" name="Phishing Emails" stroke="#ef4444" fillOpacity={1} fill="url(#colorPhish)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Detection Overview</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b0f19', borderColor: '#1e293b', color: '#fff', borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Recent Scans</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-4 font-medium">Subject</th>
                <th className="pb-4 font-medium">Sender</th>
                <th className="pb-4 font-medium">Result</th>
                <th className="pb-4 font-medium">Confidence</th>
                <th className="pb-4 font-medium">Risk Level</th>
                <th className="pb-4 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {history.map((scan) => (
                <tr key={scan.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 text-white font-medium pr-4">{scan.subject}</td>
                  <td className="py-4 text-slate-400 pr-4">{scan.sender}</td>
                  <td className="py-4 pr-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold flex items-center w-max gap-1 ${scan.prediction === 'PHISHING' ? 'bg-phish-red/10 text-phish-red' : 'bg-phish-green/10 text-phish-green'}`}>
                      {scan.prediction === 'PHISHING' ? <ShieldAlert size={12}/> : <ShieldCheck size={12}/>}
                      {scan.prediction}
                    </span>
                  </td>
                  <td className="py-4 text-slate-300">{(scan.confidence * 100).toFixed(1)}%</td>
                  <td className="py-4 pr-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${scan.risk_level === 'HIGH' ? 'text-phish-red bg-phish-red/10' : scan.risk_level === 'MEDIUM' ? 'text-phish-amber bg-phish-amber/10' : 'text-phish-green bg-phish-green/10'}`}>
                      {scan.risk_level}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500">
                    {new Date(scan.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    No recent scans available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
