import React from 'react';
import { useEmails } from '../context/EmailContext';
import { 
  ArrowLeft, Trash2, Mail, MailOpen, Star, AlertOctagon, 
  CornerUpLeft, RotateCcw, ShieldAlert, Inbox 
} from 'lucide-react';

export default function EmailDetail() {
  const { 
    selectedEmail, 
    setSelectedEmail, 
    toggleStar, 
    deleteEmail, 
    recoverEmail, 
    markAsRead,
    moveToSpam,
    moveToInbox,
    setIsComposeOpen
  } = useEmails();

  if (!selectedEmail) return null;

  const handleBack = () => {
    setSelectedEmail(null);
  };

  const handleReply = () => {
    // Para simplificar, podemos inyectar un estado en el compose, pero como el compose está en el Contexto,
    // podemos usar un truco simple o sólo abrir el modal de redacción con la información pre-cargada.
    // Para no complicar el contexto, podemos abrir el modal.
    // Para hacerlo interactivo, guardaremos los datos en un evento personalizado o podemos simplemente abrirlo.
    // Haremos que abra el modal. En un sistema real guardamos el borrador. Aquí abriremos el Compose modal, 
    // y para hacerlo premium, buscaremos el elemento de entrada y rellenaremos los campos si es posible,
    // o simplemente activaremos la redacción.
    setIsComposeOpen(true);
    
    // Rellenar dinámicamente después de abrir
    setTimeout(() => {
      const toInput = document.getElementById('compose-to');
      const subjectInput = document.getElementById('compose-subject');
      const bodyInput = document.getElementById('compose-body');
      
      if (toInput) toInput.value = selectedEmail.fromEmail;
      if (subjectInput) subjectInput.value = `Re: ${selectedEmail.subject.startsWith('Re:') ? '' : 'Re: '}${selectedEmail.subject}`;
      if (bodyInput) {
        bodyInput.value = `\n\n\nEl ${selectedEmail.date}, escribió:\n> ${selectedEmail.body.split('\n').join('\n> ')}`;
        bodyInput.focus();
        bodyInput.setSelectionRange(0, 0); // Poner cursor al inicio
      }
      
      // Forzar actualización de estados reactivos en el componente ComposeModal usando eventos de input
      if (toInput) toInput.dispatchEvent(new Event('input', { bubbles: true }));
      if (subjectInput) subjectInput.dispatchEvent(new Event('input', { bubbles: true }));
      if (bodyInput) bodyInput.dispatchEvent(new Event('input', { bubbles: true }));
    }, 100);
  };

  // Obtener letra inicial para el avatar
  const initial = selectedEmail.from ? selectedEmail.from.charAt(0).toUpperCase() : '?';

  // Generar un color de fondo determinista para el avatar basado en el remitente
  const getAvatarBg = (name) => {
    const colors = [
      '#ea4335', '#34a853', '#4285f4', '#fbbc05', 
      '#a142f4', '#00bcd4', '#e91e63', '#ff5722'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="email-detail-container animate-slide-up">
      {/* Barra de herramientas superior */}
      <div className="detail-toolbar">
        <button 
          id="detail-back-btn"
          className="btn-icon" 
          onClick={handleBack} 
          title="Volver"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="toolbar-divider"></div>

        {/* Botón Eliminar / Eliminar permanentemente */}
        <button
          id="detail-delete-btn"
          className="btn-icon text-accent"
          onClick={() => deleteEmail(selectedEmail.id)}
          title={selectedEmail.folder === 'trash' ? "Eliminar permanentemente" : "Eliminar correo"}
        >
          <Trash2 size={18} />
        </button>

        {/* Botón Marcar Leído/No Leído */}
        <button
          id="detail-read-btn"
          className="btn-icon"
          onClick={() => markAsRead(selectedEmail.id, !selectedEmail.read)}
          title={selectedEmail.read ? "Marcar como no leído" : "Marcar como leído"}
        >
          {selectedEmail.read ? <Mail size={18} /> : <MailOpen size={18} />}
        </button>

        {/* Botón Estrella */}
        <button
          id="detail-star-btn"
          className="btn-icon"
          onClick={() => toggleStar(selectedEmail.id)}
          title={selectedEmail.starred ? "Quitar destacado" : "Destacar"}
        >
          <Star 
            size={18} 
            className={selectedEmail.starred ? 'starred' : ''} 
            fill={selectedEmail.starred ? 'var(--accent-star)' : 'none'}
          />
        </button>

        {/* Botón Spam (si no está en Spam ni Papelera) */}
        {selectedEmail.folder !== 'spam' && selectedEmail.folder !== 'trash' && (
          <button
            id="detail-spam-btn"
            className="btn-icon"
            onClick={() => moveToSpam(selectedEmail.id)}
            title="Marcar como Spam"
          >
            <AlertOctagon size={18} />
          </button>
        )}

        {/* Botón Recuperar de Papelera */}
        {selectedEmail.folder === 'trash' && (
          <button
            id="detail-recover-btn"
            className="btn-icon text-success"
            onClick={() => recoverEmail(selectedEmail.id)}
            title="Recuperar de la papelera"
          >
            <RotateCcw size={18} />
            <span className="btn-label-text">Recuperar</span>
          </button>
        )}

        {/* Botón No es Spam */}
        {selectedEmail.folder === 'spam' && (
          <button
            id="detail-not-spam-btn"
            className="btn-icon text-success"
            onClick={() => moveToInbox(selectedEmail.id)}
            title="Mover a Recibidos"
          >
            <Inbox size={18} />
            <span className="btn-label-text">No es spam</span>
          </button>
        )}
      </div>

      {/* Contenido del Correo */}
      <div className="detail-content-scroll">
        <div className="detail-header-section">
          <div className="subject-row">
            <h1 className="detail-subject">{selectedEmail.subject}</h1>
            <div className="folder-badges">
              {selectedEmail.folder === 'inbox' && <span className="badge-folder bg-inbox-badge">Recibidos</span>}
              {selectedEmail.folder === 'sent' && <span className="badge-folder bg-sent-badge">Enviados</span>}
              {selectedEmail.folder === 'spam' && <span className="badge-folder bg-spam-badge">Spam</span>}
              {selectedEmail.folder === 'trash' && <span className="badge-folder bg-trash-badge">Papelera</span>}
            </div>
          </div>

          <div className="sender-row">
            <div className="sender-avatar" style={{ backgroundColor: getAvatarBg(selectedEmail.from) }}>
              {initial}
            </div>
            <div className="sender-details">
              <div className="sender-info-text">
                <span className="sender-name">{selectedEmail.from}</span>
                <span className="sender-email">&lt;{selectedEmail.fromEmail}&gt;</span>
              </div>
              <div className="recipient-text">
                para {selectedEmail.to}
              </div>
            </div>
            <div className="date-time-text">
              {selectedEmail.date}
            </div>
          </div>
        </div>

        <div className="detail-body-section">
          <pre className="email-body-text">{selectedEmail.body}</pre>
        </div>

        <div className="detail-footer-actions">
          <button 
            id="detail-reply-btn"
            className="btn-reply" 
            onClick={handleReply}
          >
            <CornerUpLeft size={16} />
            <span>Responder</span>
          </button>
        </div>
      </div>
    </div>
  );
}
