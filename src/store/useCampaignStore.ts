import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface Campaign {
  id: string;
  title: string;
  client_name: string;
  budget: number;
  stage: 'discovery' | 'creative' | 'active' | 'reporting';
  platform: string;
}

interface CampaignState {
  campaigns: Campaign[];
  loading: boolean;
  fetchCampaigns: () => Promise<void>;
  updateCampaignStage: (id: string, stage: Campaign['stage']) => Promise<void>;
}

export const useCampaignStore = create<CampaignState>((set) => ({
  campaigns: [],
  loading: false,
  fetchCampaigns: async () => {
    set({ loading: true });
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error && data) set({ campaigns: data });
    set({ loading: false });
  },
  updateCampaignStage: async (id, stage) => {
    const { error } = await supabase
      .from('campaigns')
      .update({ stage })
      .eq('id', id);
    
    if (!error) {
      set((state) => ({
        campaigns: state.campaigns.map((c) => 
          c.id === id ? { ...c, stage } : c
        ),
      }));
    }
  },
}));
