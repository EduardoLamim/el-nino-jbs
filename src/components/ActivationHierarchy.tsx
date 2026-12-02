import { useRef } from 'react';
export function ActivationHierarchy() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return <>
    <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()}>Hierarquia de Acionamento</button>
    <dialog ref={dialog} className="contacts-dialog decision-dialog" aria-labelledby="hierarchy-title" onClose={() => trigger.current?.focus()}>
      <header className="contacts-heading"><h2 id="hierarchy-title">Hierarquia de Acionamento</h2><button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Fechar hierarquia de acionamento">Fechar</button></header>
      <p>Conteúdo não disponível para consulta pública.</p>
    </dialog>
  </>;
}
