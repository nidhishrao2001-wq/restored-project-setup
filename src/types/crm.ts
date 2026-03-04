export type MatterStatus = 'Open' | 'In Progress' | 'Closed';

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  createdAt: string;
}

export interface Matter {
  id: string;
  title: string;
  status: MatterStatus;
  value: number;
  contactId: string;
  description: string;
  createdAt: string;
}
