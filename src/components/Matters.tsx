import { memo, useState } from 'react';
import { useCRMStore } from '../store/useCRMStore';
import { Briefcase, Plus, Filter, Search, Calendar, Trash2 } from 'lucide-react';
import { MatterModal } from './modals/MatterModal';

export const Matters = memo(() => {
  const matters = useCRMStore((state) => state.matters);
  const deleteMatter = useCRMStore((state) => state.deleteMatter);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open': return 'bg-secondary/20 text-secondary border-secondary/30';
      case 'in progress': return 'bg-primary/20 text-primary border-primary/30';
      case 'closed': return 'bg-success/20 text-success border-success/30';
      default: return 'bg-surface text-textSecondary border-border';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Legal Matters</h2>
          <p className="text-textSecondary">Track active cases, litigation, and corporate filings.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface border border-border p-2.5 rounded-xl hover:bg-border/50 transition-all">
            <Filter size={20} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
          >
            <Plus size={18} />
            New Matter
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border bg-white/5 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" size={16} />
            <input 
              type="text" 
              placeholder="Filter matters..." 
              className="w-full bg-background border border-border rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs font-bold text-textSecondary uppercase tracking-widest bg-surface/50">
                <th className="px-6 py-4">Matter Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Value</th>
                <th className="px-6 py-4">Created</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {matters.map((matter) => (
                <tr key={matter.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Briefcase size={16} />
                      </div>
                      <div>
                        <p className="font-bold group-hover:text-primary transition-colors">{matter.title}</p>
                        <p className="text-xs text-textSecondary">{matter.description.substring(0, 40)}...</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(matter.status)}`}>
                      {matter.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm">
                    ${Number(matter.value).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-textSecondary">
                      <Calendar size={14} />
                      {new Date(matter.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button className="text-textSecondary hover:text-white font-bold text-sm">View</button>
                      <button 
                        onClick={() => deleteMatter(matter.id)}
                        className="p-1.5 text-textSecondary hover:text-error transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <MatterModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
});

Matters.displayName = 'Matters';
