import React, { useState } from 'react';
import FarmerDashboard from './components/FarmerDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Leaf, ShieldCheck } from 'lucide-react';

type View = 'farmer' | 'admin';

// Fix: Moved ToggleButton outside of App component to fix type inference and performance issues.
const ToggleButton = ({ active, onClick, children }: { active: boolean, onClick: () => void, children: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ease-in-out flex items-center gap-2 ${
      active
        ? 'bg-white text-emerald-700 shadow-sm'
        : 'bg-transparent text-white hover:bg-white/20'
    }`}
  >
    {children}
  </button>
);

const App: React.FC = () => {
  const [view, setView] = useState<View>('farmer');

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <header className="bg-emerald-800 text-white shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="https://picsum.photos/seed/agri-logo/40/40" alt="Agri-Insight AI logo" className="rounded-full" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Agri-Insight AI</h1>
          </div>
          <div className="bg-emerald-700/50 p-1 rounded-lg flex items-center space-x-1">
            <ToggleButton active={view === 'farmer'} onClick={() => setView('farmer')}>
              <Leaf size={16} /> Farmer View
            </ToggleButton>
            <ToggleButton active={view === 'admin'} onClick={() => setView('admin')}>
              <ShieldCheck size={16} /> Admin View
            </ToggleButton>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {view === 'farmer' ? <FarmerDashboard /> : <AdminDashboard />}
      </main>
       <footer className="text-center py-4 text-gray-500 text-xs">
        <p>Powered by AI for a sustainable farming ecosystem.</p>
      </footer>
    </div>
  );
};

// Dummy lucide-react icons for display purposes
const createIcon = (name: string) => ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-${name.toLowerCase()}`}>
    {name === 'Leaf' && <><path d="M11 20A7 7 0 0 1 4 13V8a5 5 0 0 1 10 0v5a7 7 0 0 1-7 7Z" /><path d="M20 8a5 5 0 0 0-10 0v5" /></>}
    {name === 'ShieldCheck' && <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></>}
  </svg>
);

const Leaf = createIcon('Leaf');
const ShieldCheck = createIcon('ShieldCheck');

export default App;
