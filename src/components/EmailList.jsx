import React, { useState } from 'react';
import { useEmails } from '../context/EmailContext';
import { 
  Star, Trash2, Mail, MailOpen, AlertOctagon, RefreshCw, 
  Square, CheckSquare, Inbox, MoreVertical, ShieldAlert, ArrowLeftRight 
} from 'lucide-react';

export default function EmailList() {
  const { 
    activeFolder, 
    setSelectedEmail, 
    toggleStar, 
    deleteEmail, 
    markAsRead, 
    moveToSpam,
    moveToInbox,
    getFilteredEmails,
    emptyTrash,
    emptySpam,
    showToast
  } = useEmails();

  const [selectedIds, setSelectedIds] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredEmails = getFilteredEmails();

  // Cambiar selección de un correo individual
  const toggleSelectEmail = (e, id) => {
    e.stopPropagation(); // Evita abrir el correo al hacer clic en el checkbox
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Seleccionar o deseleccionar todos los correos visibles
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredEmails.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredEmails.map(email => email.id));
    }
  };

  // Simular recarga de correos
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast('Bandeja de entrada actualizada', 'info');
    }, 800);
  };

  // Eliminar correos seleccionados
  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;
    selectedIds.forEach(id => deleteEmail(id));
    setSelectedIds([]);
  };

  // Marcar seleccionados como leídos
  const handleBulkMarkRead = (readStatus) => {
    if (selectedIds.length === 0) return;
    selectedIds.forEach(id => markAsRead(id, readStatus));
    setSelectedIds([]);
  };

  const handleRowClick = (email) => {
    setSelectedEmail(email);
    markAsRead(email.id, true);
  };

  return (
    <div className="email-list-container animate-fade-in">
      {/* Barra de herramientas superior */}
      <div className="email-list-toolbar">
        <div className="toolbar-left">
          <button 
            id="toolbar-select-all"
            className="btn-icon" 
            onClick={toggleSelectAll}
            title={selectedIds.length === filteredEmails.length ? "Deseleccionar todos" : "Seleccionar todos"}
          >
            {filteredEmails.length > 0 && selectedIds.length === filteredEmails.length ? (
              <CheckSquare size={18} className="icon-active" />
            ) : (
              <Square size={18} />
            )}
          </button>
          
          <button 
            id="toolbar-refresh"
            className={`btn-icon ${isRefreshing ? 'spinning' : ''}`} 
            onClick={handleRefresh}
            title="Actualizar"
          >
            <RefreshCw size={18} />
          </button>

          {selectedIds.length > 0 && (
            <div className="bulk-actions animate-fade-in">
              <button 
                id="bulk-delete"
                className="btn-icon text-accent" 
                onClick={handleBulkDelete}
                title="Eliminar seleccionados"
              >
                <Trash2 size={18} />
              </button>
              
              <button 
                id="bulk-read"
                className="btn-icon" 
                onClick={() => handleBulkMarkRead(true)}
                title="Marcar como leídos"
              >
                <MailOpen size={18} />
              </button>

              <button 
                id="bulk-unread"
                className="btn-icon" 
                onClick={() => handleBulkMarkRead(false)}
                title="Marcar como no leídos"
              >
                <Mail size={18} />
              </button>
            </div>
          )}
        </div>

        <div className="toolbar-right">
          {activeFolder === 'trash' && filteredEmails.length > 0 && (
            <button 
              id="empty-trash-btn"
              className="btn-text-action text-accent" 
              onClick={emptyTrash}
            >
              Vaciar Papelera
            </button>
          )}
          {activeFolder === 'spam' && filteredEmails.length > 0 && (
            <button 
              id="empty-spam-btn"
              className="btn-text-action text-accent" 
              onClick={emptySpam}
            >
              Vaciar Spam
            </button>
          )}
          <span className="email-list-count">
            {filteredEmails.length} {filteredEmails.length === 1 ? 'correo' : 'correos'}
          </span>
        </div>
      </div>

      {/* Lista de Correos */}
      <div className="email-rows-container">
        {filteredEmails.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              {activeFolder === 'spam' ? (
                <ShieldAlert size={48} />
              ) : activeFolder === 'trash' ? (
                <Trash2 size={48} />
              ) : (
                <Inbox size={48} />
              )}
            </div>
            <h3>
              {activeFolder === 'inbox' && '¡Tu bandeja de entrada está limpia!'}
              {activeFolder === 'starred' && 'No tienes correos destacados'}
              {activeFolder === 'sent' && 'No has enviado ningún correo'}
              {activeFolder === 'spam' && '¡Grandioso! No hay spam aquí'}
              {activeFolder === 'trash' && 'La papelera está vacía'}
            </h3>
            <p>
              {activeFolder === 'inbox' && 'Disfruta de tu día libre de correos pendientes.'}
              {activeFolder === 'starred' && 'Marca correos importantes con la estrella para verlos aquí.'}
              {activeFolder === 'sent' && 'Redacta un correo nuevo para iniciar una conversación.'}
              {activeFolder === 'spam' && 'Los correos sospechosos o molestos aparecerán en esta carpeta.'}
              {activeFolder === 'trash' && 'Los correos que elimines se guardarán temporalmente aquí.'}
            </p>
          </div>
        ) : (
          filteredEmails.map((email) => (
            <div
              id={`email-row-${email.id}`}
              key={email.id}
              className={`email-row ${!email.read ? 'unread' : ''} ${selectedIds.includes(email.id) ? 'row-selected' : ''}`}
              onClick={() => handleRowClick(email)}
            >
              {/* Celda Checkbox */}
              <div 
                className="email-cell-checkbox"
                onClick={(e) => toggleSelectEmail(e, email.id)}
              >
                {selectedIds.includes(email.id) ? (
                  <CheckSquare size={16} className="checkbox-icon checked" />
                ) : (
                  <Square size={16} className="checkbox-icon" />
                )}
              </div>

              {/* Celda Estrella */}
              <div 
                className="email-cell-star"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStar(email.id);
                }}
              >
                <Star 
                  size={16} 
                  className={`star-icon ${email.starred ? 'starred' : ''}`} 
                  fill={email.starred ? 'var(--accent-star)' : 'none'}
                />
              </div>

              {/* Celda Remitente */}
              <div className="email-cell-from" title={email.fromEmail}>
                <span>{email.from}</span>
              </div>

              {/* Celda Asunto y Extracto */}
              <div className="email-cell-content">
                <span className="email-subject">{email.subject}</span>
                <span className="email-separator"> - </span>
                <span className="email-preview">{email.body}</span>
              </div>

              {/* Acciones Rápidas (aparecen al hacer hover) */}
              <div className="email-row-actions">
                <button
                  id={`action-delete-${email.id}`}
                  className="btn-icon hover-action"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteEmail(email.id);
                  }}
                  title={email.folder === 'trash' ? "Eliminar permanentemente" : "Eliminar"}
                >
                  <Trash2 size={16} />
                </button>
                
                <button
                  id={`action-read-${email.id}`}
                  className="btn-icon hover-action"
                  onClick={(e) => {
                    e.stopPropagation();
                    markAsRead(email.id, !email.read);
                  }}
                  title={email.read ? "Marcar como no leído" : "Marcar como leído"}
                >
                  {email.read ? <Mail size={16} /> : <MailOpen size={16} />}
                </button>

                {email.folder !== 'spam' && email.folder !== 'trash' && (
                  <button
                    id={`action-spam-${email.id}`}
                    className="btn-icon hover-action"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveToSpam(email.id);
                    }}
                    title="Marcar como Spam"
                  >
                    <AlertOctagon size={16} />
                  </button>
                )}

                {email.folder === 'spam' && (
                  <button
                    id={`action-inbox-${email.id}`}
                    className="btn-icon hover-action"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveToInbox(email.id);
                    }}
                    title="Mover a Recibidos"
                  >
                    <Inbox size={16} />
                  </button>
                )}
              </div>

              {/* Celda Hora / Fecha */}
              <div className="email-cell-time">
                <span>{email.timestamp}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
