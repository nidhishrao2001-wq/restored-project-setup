import { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Contacts } from './components/Contacts';
import { Matters } from './components/Matters';
import { Settings } from './components/Settings';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'contacts': return <Contacts />;
      case 'matters': return <Matters />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-background text-text font-sans overflow-hidden">
      {/* Sidebar is a named export, imported correctly above */}
      <div className="relative z-[100] flex-shrink-0 w-64">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      </div>

      <div className="flex-1 flex flex-col min-w-0 h-screen relative z-10 pointer-events-auto">
        <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-surface/50 backdrop-blur-md z-30">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" size={18} />
            <input 
              type="text" 
              placeholder="Search matters, clients, or documents..." 
              className="w-full bg-background border border-border rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-primary transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative">
              <Bell size={20} className="text-textSecondary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-surface"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
              <img 
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100" 
                alt="User" 
                className="w-full h-full object-cover" 
                loading="lazy"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-20 pointer-events-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
