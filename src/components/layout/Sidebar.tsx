import { memo, useState } from 'react';
import { LayoutDashboard, Users, Briefcase, Settings, ShieldCheck, LogOut, Loader2 } from 'lucide-react';
import { useCRMStore } from '../../store/useCRMStore';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar = memo(({ currentView, onViewChange }: SidebarProps) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const resetToDefault = useCRMStore((state) => state.resetToDefault);

  const handleSignOut = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      localStorage.clear();
      resetToDefault();
      window.location.reload();
    }, 1500);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'contacts', label: 'Clients', icon: Users },
    { id: 'matters', label: 'Matters', icon: Briefcase },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {isLoggingOut && (
        <div className="fixed inset-0 z-[999] bg-background/80 backdrop-blur-md flex flex-col items-center justify-center">
          <div className="p-6 rounded-2xl bg-surface border border-border shadow-2xl flex flex-col items-center gap-4">
            <Loader2 className="text-primary animate-spin" size={32} />
            <p className="text-sm font-medium text-textSecondary">Securing session...</p>
          </div>
        </div>
      )}

      <aside className="w-64 h-screen bg-surface border-r border-border flex flex-col fixed left-0 top-0">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Lumina</h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative ${
                currentView === item.id 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-textSecondary hover:bg-white/5 hover:text-text'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
              {currentView === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(158,127,255,0.8)]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-textSecondary hover:text-error transition-colors rounded-xl group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
});

Sidebar.displayName = 'Sidebar';
