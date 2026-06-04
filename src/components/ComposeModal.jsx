import React, { useState } from 'react';
import { useEmails } from '../context/EmailContext';
import { X, Trash2, Send, Minimize2, Maximize2, Type, Paperclip, Link, Smile, Image } from 'lucide-react';

export default function ComposeModal() {
  const { isComposeOpen, setIsComposeOpen, sendEmail } = useEmails();
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isComposeOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    sendEmail(to, subject, body);
    setIsComposeOpen(false);
    setTo('');
    setSubject('');
    setBody('');
  };

  const handleClose = () => {
    setIsComposeOpen(false);
  };

  return (
    <div className={`compose-modal-wrapper ${isMinimized ? 'minimized' : ''} animate-slide-up`}>
      <div className="compose-modal-header">
        <span className="compose-modal-title">Mensaje nuevo</span>
        <div className="compose-modal-actions">
          <button 
            id="compose-minimize"
            className="compose-action-btn" 
            onClick={() => setIsMinimized(!isMinimized)}
            title={isMinimized ? "Restaurar" : "Minimizar"}
          >
            <Minimize2 size={14} />
          </button>
          <button 
            id="compose-close"
            className="compose-action-btn" 
            onClick={handleClose}
            title="Cerrar y descartar"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <form onSubmit={handleSubmit} className="compose-modal-form">
          <div className="compose-field">
            <label htmlFor="compose-to">Para</label>
            <input
              id="compose-to"
              type="email"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <div className="compose-field">
            <label htmlFor="compose-subject">Asunto</label>
            <input
              id="compose-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Asunto del correo"
            />
          </div>

          <div className="compose-body-field">
            <textarea
              id="compose-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              required
            ></textarea>
          </div>

          <div className="compose-modal-footer">
            <div className="footer-left">
              <button id="compose-submit" type="submit" className="btn-send">
                <span>Enviar</span>
                <Send size={14} />
              </button>
              
              <div className="format-toolbar">
                <button type="button" className="btn-format" title="Formato"><Type size={16} /></button>
                <button type="button" className="btn-format" title="Adjuntar archivos"><Paperclip size={16} /></button>
                <button type="button" className="btn-format" title="Insertar enlace"><Link size={16} /></button>
                <button type="button" className="btn-format" title="Insertar emoji"><Smile size={16} /></button>
                <button type="button" className="btn-format" title="Insertar imagen"><Image size={16} /></button>
              </div>
            </div>

            <button
              id="compose-discard"
              type="button"
              className="btn-discard btn-icon"
              onClick={handleClose}
              title="Descartar borrador"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
