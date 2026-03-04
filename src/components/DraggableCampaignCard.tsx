import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CampaignCard } from './CampaignCard';

interface DraggableCampaignCardProps {
  campaign: {
    id: string;
    title: string;
    client_name: string;
    budget: number;
    platform: string;
  };
}

export const DraggableCampaignCard: React.FC<DraggableCampaignCardProps> = ({ campaign }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: campaign.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 100 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <CampaignCard campaign={campaign} />
    </div>
  );
};
