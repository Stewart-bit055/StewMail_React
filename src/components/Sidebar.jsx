import React from 'react';
import { useEmails } from '../context/EmailContext';
import { Plus, Inbox, Star, Send, AlertOctagon, Trash2, HardDrive } from 'lucide-react';

export default function Sidebar({ isOpen, onCloseSidebar }) {
  const { 
    activeFolder, 
    setActiveFolder, 
    setIsComposeOpen, 
    getUnreadCount, 
    getFolderTotalCount,
    setSelectedEmail
  } = useEmails();

  const handleFolderClick = (folderId) => {
    setActiveFolder(folderId);
    setSelectedEmail(null); // Cerrar cualquier correo abierto al cambiar de carpeta
    if (isOpen) onCloseSidebar(); // Cerrar sidebar móvil al hacer clic
  };

  const navItems = [
    { id: 'inbox', label: 'Bandeja de entrada', icon: Inbox, countType: 'unread' },
    { id: 'starred', label: 'Destacados', icon: Star, countType: 'total' },
    { id: 'sent', label: 'Enviados', icon: Send, countType: 'none' },
    { id: 'spam', label: 'Spam', icon: AlertOctagon, countType: 'unread' },
    { id: 'trash', label: 'Papelera', icon: Trash2, countType: 'total' },
  ];

  return (
    <aside className={`app-sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="compose-container">
        <button 
          id="btn-compose"
          className="btn-compose" 
          onClick={() => setIsComposeOpen(true)}
        >
          <Plus size={24} className="compose-icon" />
          <span className="compose-text">Redactar</span>
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeFolder === item.id;
          
          let count = 0;
          if (item.countType === 'unread') {
            count = getUnreadCount(item.id);
          } else if (item.countType === 'total') {
            count = getFolderTotalCount(item.id);
          }

          return (
            <button
              id={`nav-folder-${item.id}`}
              key={item.id}
              className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
              onClick={() => handleFolderClick(item.id)}
            >
              <div className="nav-item-left">
                <Icon size={18} className="nav-item-icon" />
                <span className="nav-item-label">{item.label}</span>
              </div>
              {count > 0 && (
                <span className={`nav-item-badge ${isActive ? 'badge-active' : ''}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="storage-card">
          <div className="storage-info">
            <HardDrive size={14} className="storage-icon" />
            <span>Almacenamiento</span>
          </div>
          <div className="storage-bar-bg">
            <div className="storage-bar-fill" style={{ width: '8%' }}></div>
          </div>
          <span className="storage-text">1.2 GB de 15 GB utilizados (8%)</span>
        </div>
      </div>
      
      {/* Overlay para cerrar sidebar en móvil */}
      {isOpen && <div className="sidebar-overlay" onClick={onCloseSidebar}></div>}
    </aside>
  );
}
