import React, { useState } from 'react';
import { Search, ShieldAlert, ShieldCheck, AlertTriangle, AlertCircle, CheckCircle2, ChevronRight, Link as LinkIcon, Server, BarChart3 } from 'lucide-react';

export default function Scanner() {
  const [subject, setSubject] = useState('');
  const [sender, setSender] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('idle'); // idle, scanning, result, error
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState(null);

  const sampleSafe = () => {
    setSubject('Team Meeting – Friday');
    setSender('manager@company.com');
    setBody('Hi Team, our weekly meeting is scheduled for Friday at 10 AM. Please review the attached agenda.\n\nBest,\nSarah');
    setStatus('idle');
    setResult(null);
  };

  const samplePhishing = () => {
    setSubject('URGENT: Verify Your Account');
    setSender('security@paypa1.com');
    setBody('Your account will be suspended in 24 hours due to suspicious activity. Click the link below immediately to verify your password and identity.\n\nhttp://192.168.1.10/login?token=abc123\n\nFailure to verify will result in account closure.\n\nThank you,\nSecurity Team');
    setStatus('idle');
    setResult(null);
  };

  const handleScan = async () => {
    if (!body) return;
    setStatus('scanning');
    setScanStep(0);

    // Simulate scanning steps
    const steps = 5;
    for (let i = 1; i <= steps; i++) {
      await new Promise(r => setTimeout(r, 600));
      setScanStep(i);
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, sender, body })
      });
      const data = await response.json();
      setResult(data);
      setStatus('result');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const renderScanning = () => {
    const steps = [
      "Extracting email content...",
      "Analyzing text heuristics...",
      "Inspecting URLs...",
      "Evaluating security indicators...",
      "Generating prediction..."
    ];

    return (
      <div className="bg-phish-panel p-8 rounded-xl border border-slate-800 flex flex-col items-center justify-center py-16">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 border-4 border-phish-blue/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-phish-blue border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="text-phish-blue animate-pulse" size={32} />
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-6">Scanning Email</h3>
        
        <div className="w-full max-w-md space-y-3">
          {steps.map((text, idx) => (
            <div key={idx} className={`flex items-center gap-3 transition-opacity duration-300 ${idx <= scanStep ? 'opacity-100' : 'opacity-30'}`}>
              {idx < scanStep ? (
                <CheckCircle2 className="text-phish-green" size={20} />
              ) : idx === scanStep ? (
                <div className="w-5 h-5 border-2 border-phish-blue border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <div className="w-5 h-5 border-2 border-slate-700 rounded-full"></div>
              )}
              <span className={idx === scanStep ? 'text-phish-blue font-medium' : 'text-slate-400'}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    if (!result) return null;
    const isPhishing = result.prediction === "PHISHING";

    return (
      <div className="space-y-6">
        {/* Main Verdict Card */}
        <div className={`p-8 rounded-xl border flex flex-col md:flex-row items-center gap-8 ${
          isPhishing 
            ? 'bg-phish-red/10 border-phish-red/30' 
            : 'bg-phish-green/10 border-phish-green/30'
        }`}>
          <div className={`p-6 rounded-full ${isPhishing ? 'bg-phish-red/20' : 'bg-phish-green/20'}`}>
            {isPhishing ? (
              <ShieldAlert className={isPhishing ? 'text-phish-red' : 'text-phish-green'} size={64} />
            ) : (
              <ShieldCheck className="text-phish-green" size={64} />
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className={`text-4xl font-bold mb-2 tracking-wide ${isPhishing ? 'text-phish-red' : 'text-phish-green'}`}>
              {isPhishing ? 'PHISHING DETECTED' : 'SAFE EMAIL'}
            </h2>
            <div className="text-lg mb-4 text-slate-300">
              Confidence Score: <span className="font-bold text-white">{(result.confidence * 100).toFixed(1)}%</span>
            </div>
            <p className="text-slate-400">
              {isPhishing 
                ? "This email contains multiple characteristics commonly associated with phishing attacks." 
                : "No significant phishing indicators were detected in this email."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Email Analysis Stats */}
          <div className="bg-phish-panel p-6 rounded-xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="text-phish-blue" size={24} />
              Email Analysis
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-slate-400">Email Length</span>
                <span className="font-bold text-white">{result.features.email_length} chars</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-slate-400">Word Count</span>
                <span className="font-bold text-white">{result.features.word_count}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-slate-400">URLs Detected</span>
                <span className="font-bold text-white">{result.features.url_count}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-slate-400">Suspicious URLs</span>
                <span className={`font-bold ${result.features.suspicious_url_count > 0 ? 'text-phish-amber' : 'text-white'}`}>
                  {result.features.suspicious_url_count}
                </span>
              </div>
              <div className="flex justify-between items-center pb-2">
                <span className="text-slate-400">Suspicious Keywords</span>
                <span className={`font-bold ${result.features.suspicious_keywords > 0 ? 'text-phish-red' : 'text-white'}`}>
                  {result.features.suspicious_keywords}
                </span>
              </div>
            </div>
          </div>

          {/* Threat Indicators */}
          <div className="bg-phish-panel p-6 rounded-xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className={isPhishing ? "text-phish-red" : "text-phish-green"} size={24} />
              Detected Threat Indicators
            </h3>
            <div className="space-y-3">
              {result.indicators.map((indicator, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                  {isPhishing && indicator !== "Normal email structure" && indicator !== "No credential request detected" && indicator !== "No suspicious URLs" && indicator !== "No suspicious keywords" ? (
                    <AlertCircle className="text-phish-red mt-0.5" size={18} />
                  ) : (
                    <CheckCircle2 className="text-phish-green mt-0.5" size={18} />
                  )}
                  <span className="text-slate-300">{indicator}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* URL Analysis */}
        {result.urls_detected && result.urls_detected.length > 0 && (
          <div className="bg-phish-panel p-6 rounded-xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <LinkIcon className="text-phish-blue" size={24} />
              URL Security Analysis
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-3 font-medium">URL</th>
                    <th className="pb-3 font-medium">Protocol</th>
                    <th className="pb-3 font-medium">Length</th>
                    <th className="pb-3 font-medium">Risk Level</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {result.urls_detected.map((url, idx) => {
                    const isIP = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(url);
                    const isHttps = url.startsWith('https');
                    const isHighRisk = isIP || !isHttps || url.length > 75;
                    return (
                      <tr key={idx} className="border-b border-slate-800/50">
                        <td className="py-4 text-slate-300 font-mono text-xs break-all pr-4">{url}</td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded text-xs ${isHttps ? 'bg-phish-green/10 text-phish-green' : 'bg-phish-amber/10 text-phish-amber'}`}>
                            {isHttps ? 'HTTPS' : 'HTTP'}
                          </span>
                        </td>
                        <td className="py-4 text-slate-400">{url.length}</td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold flex items-center w-max gap-1 ${isHighRisk ? 'bg-phish-red/10 text-phish-red' : 'bg-phish-green/10 text-phish-green'}`}>
                            {isHighRisk && <AlertTriangle size={12}/>}
                            {isHighRisk ? 'HIGH' : 'LOW'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex justify-center pt-4">
          <button 
            onClick={() => { setStatus('idle'); setResult(null); }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ← Scan another email
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Email Threat Scanner</h1>
        <p className="text-slate-400">Analyze suspicious email content using machine learning and security heuristics.</p>
      </div>

      {status === 'idle' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-6 bg-phish-panel p-6 rounded-xl border border-slate-800 shadow-xl">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Sender Address</label>
                <input 
                  type="email" 
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-phish-blue focus:ring-1 focus:ring-phish-blue transition-all"
                  placeholder="e.g. sender@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Subject</label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-phish-blue focus:ring-1 focus:ring-phish-blue transition-all"
                  placeholder="Email subject line"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Email Content</label>
              <textarea 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-phish-blue focus:ring-1 focus:ring-phish-blue transition-all min-h-[280px] font-mono text-sm leading-relaxed"
                placeholder="Paste the complete email content here..."
              />
            </div>

            <button 
              onClick={handleScan}
              disabled={!body}
              className="w-full bg-phish-blue hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
            >
              <Search size={20} />
              SCAN EMAIL
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-phish-panel p-6 rounded-xl border border-slate-800">
              <h3 className="font-bold text-white mb-4">Sample Data</h3>
              <p className="text-sm text-slate-400 mb-6">Load sample emails to test the detection engine's capabilities.</p>
              
              <div className="space-y-3">
                <button 
                  onClick={sampleSafe}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-phish-green/30 bg-phish-green/5 hover:bg-phish-green/10 text-phish-green transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} />
                    <span className="font-medium text-sm">Load Safe Example</span>
                  </div>
                  <ChevronRight size={16} />
                </button>
                
                <button 
                  onClick={samplePhishing}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-phish-red/30 bg-phish-red/5 hover:bg-phish-red/10 text-phish-red transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert size={18} />
                    <span className="font-medium text-sm">Load Phishing Example</span>
                  </div>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
            
            <div className="bg-phish-panel p-6 rounded-xl border border-slate-800">
              <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                <Server size={18} className="text-phish-blue" />
                System Status
              </h3>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 rounded-full bg-phish-green animate-pulse"></div>
                Engine Online
              </div>
            </div>
          </div>
        </div>
      )}

      {status === 'scanning' && renderScanning()}
      {status === 'result' && renderResult()}
      
    </div>
  );
}

// Need BarChart3 import above, missed it? No, wait I didn't import BarChart3. Let's make sure it's in lucide-react imports.
