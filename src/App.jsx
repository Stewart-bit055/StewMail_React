import React, { useState, useEffect } from 'react';
import { EmailProvider, useEmails } from './context/EmailContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EmailList from './components/EmailList';
import EmailDetail from './components/EmailDetail';
import ComposeModal from './components/ComposeModal';
import { Bell, Info, Check, ShieldAlert } from 'lucide-react';

function MailApp() {
  const { selectedEmail, toast, closeToast } = useEmails();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Auto descartar toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        closeToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, closeToast]);

  return (
    <div className="app-container">
      <Header onToggleSidebar={toggleSidebar} />
      
      <main className="main-content">
        <Sidebar isOpen={isSidebarOpen} onCloseSidebar={closeSidebar} />
        
        <div className="view-container">
          {selectedEmail ? <EmailDetail /> : <EmailList />}
        </div>
      </main>

      <ComposeModal />

      {/* Notificación Toast Premium */}
      {toast && (
        <div id="toast-notification-id" className={`toast-notification ${toast.type} animate-slide-up`}>
          <div className="toast-content">
            {toast.type === 'success' && <Check size={16} className="toast-icon" />}
            {toast.type === 'error' && <ShieldAlert size={16} className="toast-icon" />}
            {toast.type === 'info' && <Info size={16} className="toast-icon" />}
            <span>{toast.message}</span>
          </div>
          <button id="close-toast" className="toast-close" onClick={closeToast}>&times;</button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <EmailProvider>
      <MailApp />
    </EmailProvider>
  );
}
