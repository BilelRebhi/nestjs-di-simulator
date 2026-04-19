import { useState } from 'react';
import { Cpu, HardDrive, Zap, Power, Activity, Terminal } from 'lucide-react';
import { runSystemBoot, type SystemResponse } from './api';
import './App.css';

function App() {
  const [status, setStatus] = useState<'IDLE' | 'BOOTING' | 'ERROR'>('IDLE');
  const [results, setResults] = useState<SystemResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleBoot = async () => {
    setStatus('BOOTING');
    setError(null);
    try {
      // Small delay to make the animation feel real
      await new Promise(resolve => setTimeout(resolve, 800));
      const data = await runSystemBoot();
      setResults(data);
      setStatus('IDLE');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown hardware failure');
      setStatus('ERROR');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12">
        <h1 className="text-center">SYSTEM MONITOR DI-01</h1>
        <p className="text-dim text-center uppercase tracking-widest font-mono">
          NestJS Dependency Injection Visualizer
        </p>
      </header>

      <main>
        <div className="flex justify-center mb-16">
          <button 
            className={`boot-button ${status === 'BOOTING' ? 'booting' : ''} glass-panel animate-pulse-cyan`}
            onClick={handleBoot}
            disabled={status === 'BOOTING'}
          >
            {status === 'BOOTING' ? (
              <Activity className="w-12 h-12" />
            ) : (
              <Power className="w-12 h-12" />
            )}
            <span className="mt-2 text-sm">{status === 'BOOTING' ? 'PROCESSING...' : 'ACTIVATE SYSTEM'}</span>
          </button>
        </div>

        <div className="dashboard">
          {/* POWER MODULE */}
          <div className="glass-panel hardware-card glow-cyan">
             <div className="flex justify-between items-start mb-4">
                <Zap className="text-cyan-400 w-8 h-8" />
                <span className={`status-badge ${status === 'BOOTING' ? 'status-active' : 'status-idle'}`}>
                  {status === 'BOOTING' ? 'Supplying' : 'Standby'}
                </span>
             </div>
             <h3>Power Supply Service</h3>
             <p className="text-dim text-sm">Base provider feeding energy to all downstream components.</p>
             <div className="mt-4 pt-4 border-t border-white/10 font-mono text-xs">
                STATUS: [NOMINAL] <br />
                FEED: DYNAMIC_WATTS
             </div>
          </div>

          {/* CPU MODULE */}
          <div className="glass-panel hardware-card glow-purple">
             <div className="flex justify-between items-start mb-4">
                <Cpu className="text-purple-400 w-8 h-8" />
                <span className={`status-badge ${status === 'BOOTING' ? 'status-active' : 'status-idle'}`}>
                  {status === 'BOOTING' ? 'Processing' : 'Idle'}
                </span>
             </div>
             <h3>Central Processing Unit</h3>
             <p className="text-dim text-sm">Executes complex logical operations via DI injection.</p>
             {results && (
               <div className="result-text">
                 <Terminal className="inline w-4 h-4 mr-2" />
                 OUTPUT: {results.cpu}
               </div>
             )}
          </div>

          {/* DISK MODULE */}
          <div className="glass-panel hardware-card glow-cyan">
             <div className="flex justify-between items-start mb-4">
                <HardDrive className="text-blue-400 w-8 h-8" />
                <span className={`status-badge ${status === 'BOOTING' ? 'status-active' : 'status-idle'}`}>
                  {status === 'BOOTING' ? 'Reading' : 'Idle'}
                </span>
             </div>
             <h3>Storage Controller</h3>
             <p className="text-dim text-sm">Simulates low-level hardware data retrieval protocols.</p>
             {results && (
               <div className="result-text">
                 <Terminal className="inline w-4 h-4 mr-2" />
                 DATA: {results.disk}
               </div>
             )}
          </div>
        </div>

        {error && (
          <div className="mt-8 p-4 bg-red-900/40 border border-red-500 rounded-lg text-red-200">
            {error}
          </div>
        )}
      </main>

      <footer className="mt-24 text-dim text-xs font-mono">
        &copy; 2024 DI-SIMULATION.IO // [ENCRYPTED_SESSION:ACTIVE]
      </footer>
    </div>
  );
}

export default App;
