import React, { useState, useEffect, useRef } from 'react';
import { useEmails } from '../context/EmailContext';
import { Mail, Search, Sun, Moon, Menu, Bell, HelpCircle, Settings, LogOut } from 'lucide-react';

export default function Header({ onToggleSidebar }) {
  const { searchQuery, setSearchQuery, theme, toggleTheme, showToast } = useEmails();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Cerrar el menú al hacer clic fuera del dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="app-header">
      <div className="header-left">
        <button 
          id="btn-menu"
          className="btn-icon mobile-menu-btn" 
          onClick={onToggleSidebar}
          aria-label="Abrir menú"
        >
          <Menu size={20} />
        </button>
        <div className="logo-container">
          <div className="logo-icon-bg">
            <Mail size={22} className="logo-icon" />
          </div>
          <span className="logo-text">Stew<span>Mail</span></span>
        </div>
      </div>

      <div className="header-middle">
        <div className="search-bar-container">
          <Search className="search-icon" size={18} />
          <input
            id="search-input"
            type="text"
            placeholder="Buscar en el correo (remitente, asunto, contenido...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Buscar correos"
          />
          {searchQuery && (
            <button 
              id="clear-search"
              className="clear-search-btn" 
              onClick={() => setSearchQuery('')}
            >
              &times;
            </button>
          )}
        </div>
      </div>

      <div className="header-right">
        <button 
          id="btn-theme-toggle"
          className="btn-icon theme-toggle" 
          onClick={toggleTheme}
          title={theme === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button id="btn-notifications" className="btn-icon hide-mobile" title="Notificaciones">
          <Bell size={20} />
        </button>

        <button id="btn-help" className="btn-icon hide-mobile" title="Ayuda">
          <HelpCircle size={20} />
        </button>

        <div className="user-profile" ref={menuRef}>
          <button 
            id="user-menu-btn"
            className="avatar-btn" 
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            title="Usuario de Pruebas"
          >
            <div className="avatar">
              <span>S</span>
            </div>
          </button>

          {isUserMenuOpen && (
            <div className="user-dropdown-menu animate-slide-up">
              <div className="user-dropdown-header">
                <div className="avatar large-avatar">
                  <span>S</span>
                </div>
                <div className="user-dropdown-info">
                  <span className="user-dropdown-name">Steward</span>
                  <span className="user-dropdown-email">usuario@stewmail.com</span>
                </div>
              </div>
              <div className="user-dropdown-divider"></div>
              <button 
                className="dropdown-item" 
                onClick={() => {
                  showToast('Configuración abierta (Simulado)', 'info');
                  setIsUserMenuOpen(false);
                }}
              >
                <Settings size={16} />
                <span>Configuración</span>
              </button>
              <button 
                className="dropdown-item text-accent-btn" 
                onClick={() => {
                  showToast('Sesión cerrada (Simulado)', 'info');
                  setIsUserMenuOpen(false);
                }}
              >
                <LogOut size={16} />
                <span>Cerrar sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
