import { memo } from 'react';
import { useCRMStore } from '../store/useCRMStore';
import { Shield, Database, Trash2, RefreshCcw } from 'lucide-react';

export const Settings = memo(() => {
  const resetToDefault = useCRMStore((state) => state.resetToDefault);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-textSecondary">System configuration and data management.</p>
      </div>

      <div className="grid gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold">Security & Privacy</h3>
              <p className="text-sm text-textSecondary">Manage your data encryption and session settings.</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border">
              <div>
                <p className="font-medium">Local Encryption</p>
                <p className="text-xs text-textSecondary">Encrypt data stored in browser localStorage.</p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-error/20">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-error/10 text-error">
              <Database size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold">Data Management</h3>
              <p className="text-sm text-textSecondary">Reset or clear your application data.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={resetToDefault}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg hover:bg-white/5 transition-colors"
            >
              <RefreshCcw size={16} />
              Reset to Defaults
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-error/10 text-error border border-error/20 rounded-lg hover:bg-error/20 transition-colors">
              <Trash2 size={16} />
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
Settings.displayName = 'Settings';
