import React, { useEffect, useState } from 'react';
import { History, ShieldAlert, ShieldCheck, Filter, Search } from 'lucide-react';

export default function DetectionHistory() {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('ALL'); // ALL, SAFE, PHISHING
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/history')
      .then(res => res.json())
      .then(data => setHistory(data))
      .catch(err => console.error(err));
  }, []);

  const filteredHistory = history.filter(scan => {
    if (filter !== 'ALL' && scan.prediction !== filter) return false;
    if (searchQuery && !scan.subject.toLowerCase().includes(searchQuery.toLowerCase()) && !scan.sender.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="text-white max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <History className="text-phish-blue" size={28} />
          Detection History
        </h1>
        <p className="text-slate-400">Log of previously scanned emails and their threat scores.</p>
      </div>

      <div className="bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-lg">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search subject or sender..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-phish-blue focus:ring-1 focus:ring-phish-blue w-full md:w-64"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <Filter size={16} className="text-slate-400 ml-2" />
            <button 
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${filter === 'ALL' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('SAFE')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'SAFE' ? 'bg-phish-green/20 text-phish-green' : 'text-slate-400 hover:text-phish-green'}`}
            >
              <ShieldCheck size={14} /> Safe
            </button>
            <button 
              onClick={() => setFilter('PHISHING')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'PHISHING' ? 'bg-phish-red/20 text-phish-red' : 'text-slate-400 hover:text-phish-red'}`}
            >
              <ShieldAlert size={14} /> Phishing
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-4 font-medium px-4">Date & Time</th>
                <th className="pb-4 font-medium px-4">Sender</th>
                <th className="pb-4 font-medium px-4">Subject</th>
                <th className="pb-4 font-medium px-4">Prediction</th>
                <th className="pb-4 font-medium px-4">Confidence</th>
                <th className="pb-4 font-medium px-4">Risk Level</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredHistory.map((scan) => (
                <tr key={scan.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 text-slate-400 px-4 whitespace-nowrap">
                    {new Date(scan.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="py-4 text-slate-300 px-4">{scan.sender}</td>
                  <td className="py-4 text-white font-medium px-4 max-w-xs truncate" title={scan.subject}>{scan.subject}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold flex items-center w-max gap-1 ${scan.prediction === 'PHISHING' ? 'bg-phish-red/10 text-phish-red' : 'bg-phish-green/10 text-phish-green'}`}>
                      {scan.prediction === 'PHISHING' ? <ShieldAlert size={12}/> : <ShieldCheck size={12}/>}
                      {scan.prediction}
                    </span>
                  </td>
                  <td className="py-4 text-slate-300 px-4">{(scan.confidence * 100).toFixed(1)}%</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${scan.risk_level === 'HIGH' ? 'text-phish-red bg-phish-red/10' : scan.risk_level === 'MEDIUM' ? 'text-phish-amber bg-phish-amber/10' : 'text-phish-green bg-phish-green/10'}`}>
                      {scan.risk_level}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    No records found matching your filters.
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
