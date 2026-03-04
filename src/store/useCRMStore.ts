import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Contact, Matter } from '../types/crm';

interface CRMState {
  contacts: Contact[];
  matters: Matter[];
  addContact: (contact: Omit<Contact, 'id' | 'createdAt'>) => void;
  updateContact: (id: string, contact: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  addMatter: (matter: Omit<Matter, 'id' | 'createdAt'>) => void;
  updateMatter: (id: string, matter: Partial<Matter>) => void;
  deleteMatter: (id: string) => void;
  resetToDefault: () => void;
}

const DEFAULT_CONTACTS: Contact[] = [
  { id: '1', name: 'Harvey Specter', email: 'harvey@pearson.com', phone: '555-0101', company: 'Pearson Hardman', createdAt: new Date().toISOString() },
  { id: '2', name: 'Mike Ross', email: 'mike@probono.org', phone: '555-0102', company: 'Legal Aid', createdAt: new Date().toISOString() },
];

const DEFAULT_MATTERS: Matter[] = [
  { id: 'm1', title: 'Acme Corp Merger', status: 'In Progress', value: 50000, contactId: '1', description: 'High stakes corporate merger.', createdAt: new Date().toISOString() },
  { id: 'm2', title: 'Tenant Dispute', status: 'Open', value: 2500, contactId: '2', description: 'Residential lease disagreement.', createdAt: new Date().toISOString() },
];

// Security: Cryptographically secure ID generation
const generateSecureId = () => {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
};

export const useCRMStore = create<CRMState>()(
  persist(
    (set) => ({
      contacts: DEFAULT_CONTACTS,
      matters: DEFAULT_MATTERS,
      
      addContact: (data) => set((state) => ({
        contacts: [...state.contacts, { ...data, id: generateSecureId(), createdAt: new Date().toISOString() }]
      })),

      updateContact: (id, data) => set((state) => ({
        contacts: state.contacts.map(c => c.id === id ? { ...c, ...data } : c)
      })),

      deleteContact: (id) => set((state) => ({
        contacts: state.contacts.filter(c => c.id !== id),
        matters: state.matters.filter(m => m.contactId !== id)
      })),

      addMatter: (data) => set((state) => ({
        matters: [...state.matters, { 
          ...data, 
          value: Number(data.value) || 0, // Security: Strict numeric casting
          id: generateSecureId(), 
          createdAt: new Date().toISOString() 
        }]
      })),

      updateMatter: (id, data) => set((state) => ({
        matters: state.matters.map(m => m.id === id ? { 
          ...m, 
          ...data, 
          value: data.value !== undefined ? Number(data.value) : m.value 
        } : m)
      })),

      deleteMatter: (id) => set((state) => ({
        matters: state.matters.filter(m => m.id !== id)
      })),

      resetToDefault: () => set({ contacts: DEFAULT_CONTACTS, matters: DEFAULT_MATTERS }),
    }),
    { 
      name: 'lumina-secure-storage-v4',
      version: 1, // Architectural: Versioning for schema migrations
      storage: createJSONStorage(() => localStorage),
    }
  )
);
