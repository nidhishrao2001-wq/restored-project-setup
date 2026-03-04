import React from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, DollarSign } from 'lucide-react';

interface CampaignCardProps {
  campaign: {
    id: string;
    title: string;
    client_name: string;
    budget: number;
    platform: string;
  };
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign }) => {
  return (
    <motion.div 
      layoutId={campaign.id}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass-card p-4 mb-4 cursor-grab active:cursor-grabbing group"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/10 px-2 py-1 rounded">
          {campaign.platform}
        </span>
        <button className="text-textSecondary opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal size={16} />
        </button>
      </div>
      
      <h4 className="font-semibold text-white mb-1 leading-tight">{campaign.title}</h4>
      <p className="text-xs text-textSecondary mb-4">{campaign.client_name}</p>
      
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1 text-success">
          <DollarSign size={12} />
          <span className="text-xs font-medium">{campaign.budget.toLocaleString()}</span>
        </div>
        <div className="flex -space-x-2">
          {[1, 2].map(i => (
            <div key={i} className="w-6 h-6 rounded-full border-2 border-surface bg-neutral-800 overflow-hidden">
              <img 
                src={`https://images.pexels.com/photos/${2000+i}/pexels-photo-${2000+i}.jpeg?auto=compress&cs=tinysrgb&w=50`} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
