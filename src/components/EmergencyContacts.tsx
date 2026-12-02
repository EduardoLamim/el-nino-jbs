import { useRef } from 'react';
import { externalContacts, type EmergencyContact } from '../content/emergency-contacts';
export function ContactCard({ contact }: { contact: EmergencyContact }) {
  return <article className="contact-card" aria-labelledby={`contact-${contact.id}`}>
    <h3 id={`contact-${contact.id}`}>{contact.name}</h3>
    <p className="contact-phone">{contact.phone}</p>
    <dl><dt>Tempo de deslocamento até o terminal</dt><dd>{contact.travelMinutes} minutos</dd></dl>
  </article>;
}
export function EmergencyContacts() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return <>
    <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()}>Contatos de Emergência</button>
    <dialog ref={dialog} className="contacts-dialog" aria-labelledby="contacts-title" onClose={() => trigger.current?.focus()}>
      <header className="contacts-heading"><h2 id="contacts-title">Contatos de Emergência</h2><button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Fechar contatos de emergência">Fechar</button></header>
      <h3>Órgãos externos</h3>
      <div className="contacts-grid">{externalContacts.map(contact => <ContactCard key={contact.id} contact={contact} />)}</div>
      <p className="contacts-note">Tempos de percurso de referência do Plano de Contingência. Não representam trânsito em tempo real.</p>
    </dialog>
  </>;
}
