import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DraggableCampaignCard } from './DraggableCampaignCard';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  id: string;
  label: string;
  campaigns: any[];
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ id, label, campaigns }) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-white text-sm uppercase tracking-widest">{label}</h3>
          <span className="bg-surface border border-border px-2 py-0.5 rounded-full text-[10px] font-bold text-textSecondary">
            {campaigns.length}
          </span>
        </div>
        <button className="text-textSecondary hover:text-white transition-colors">
          <Plus size={16} />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className={`min-h-[600px] rounded-3xl border transition-all duration-300 p-4 backdrop-blur-sm ${
          isOver 
            ? 'bg-primary/5 border-primary/40 ring-2 ring-primary/20' 
            : 'bg-surface/20 border-border/50'
        }`}
      >
        <SortableContext items={campaigns.map(c => c.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-1">
            {campaigns.length > 0 ? (
              campaigns.map((campaign) => (
                <DraggableCampaignCard key={campaign.id} campaign={campaign} />
              ))
            ) : (
              <div className="h-32 flex items-center justify-center border-2 border-dashed border-border/30 rounded-2xl">
                <p className="text-xs text-textSecondary/50 font-medium">Drop here</p>
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
};
