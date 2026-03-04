import { memo, useState } from 'react';
import { useCRMStore } from '../store/useCRMStore';
import { UserPlus, Mail, Phone, Building2, MoreVertical, Trash2 } from 'lucide-react';
import { ClientModal } from './modals/ClientModal';

export const Contacts = memo(() => {
  const contacts = useCRMStore((state) => state.contacts);
  const deleteContact = useCRMStore((state) => state.deleteContact);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Clients</h2>
          <p className="text-textSecondary">Manage your client relationships and contact details.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
        >
          <UserPlus size={18} />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {contacts.map((contact) => (
          <div key={contact.id} className="glass-card p-6 hover:border-primary/30 transition-all group relative">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                {contact.name.charAt(0)}
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => deleteContact(contact.id)}
                  className="p-2 text-textSecondary hover:text-error transition-colors opacity-0 group-hover:opacity-100"
                  title="Delete Client"
                >
                  <Trash2 size={18} />
                </button>
                <button className="text-textSecondary hover:text-white transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-1">{contact.name}</h3>
            <div className="flex items-center gap-2 text-textSecondary text-sm mb-4">
              <Building2 size={14} />
              <span>{contact.company}</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center gap-3 text-sm text-textSecondary group-hover:text-text transition-colors">
                <Mail size={16} className="text-primary" />
                {contact.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-textSecondary group-hover:text-text transition-colors">
                <Phone size={16} className="text-primary" />
                {contact.phone}
              </div>
            </div>
          </div>
        ))}
      </div>

      <ClientModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
});

Contacts.displayName = 'Contacts';
