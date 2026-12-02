/** Valores fornecidos pelo responsável, conforme Plano de Contingência Operacional. Dados públicos autorizados. */
interface ContactBase { id: string; name: string; phone: string }
export interface ExternalContact extends ContactBase { category: 'external'; travelMinutes: number }
export type EmergencyContact = ExternalContact;
export const externalContacts: ExternalContact[] = [
  { id: 'policia-militar', category: 'external', name: 'Polícia Militar', phone: '190', travelMinutes: 10 },
  { id: 'samu', category: 'external', name: 'SAMU', phone: '192', travelMinutes: 10 },
  { id: 'bombeiros', category: 'external', name: 'Corpo de Bombeiros', phone: '193', travelMinutes: 10 },
  { id: 'defesa-civil', category: 'external', name: 'Defesa Civil', phone: '199', travelMinutes: 16 },
  { id: 'codetran', category: 'external', name: 'CODETRAN', phone: '153', travelMinutes: 8 },
  { id: 'marieta', category: 'external', name: 'Hospital Mat. Marieta', phone: '3349-9400', travelMinutes: 5 },
  { id: 'ambulancia', category: 'external', name: 'Base da Ambulância', phone: 'Canal de rádio 9', travelMinutes: 20 },
];
