import React, { createContext, useState, useEffect, useContext } from 'react';

const EmailContext = createContext();

const initialEmails = [
  {
    id: 1,
    from: 'Equipo de StewMail',
    fromEmail: 'welcome@stewmail.com',
    to: 'usuario@stewmail.com',
    subject: '¡Bienvenido a StewMail! Descubre tu bandeja de entrada premium 🚀',
    body: 'Hola,\n\nNos complace darte la bienvenida a StewMail. Hemos diseñado esta aplicación utilizando React y estilos Vanilla CSS modernos para darte una experiencia de usuario fluida y estética.\n\nEn esta copia funcional podrás:\n- Enviar correos redactados por ti (aparecerán en Enviados).\n- Recibir correos automáticos en tiempo real (simulados cada 45 segundos).\n- Mover correos a la Papelera o marcarlos como Spam.\n- Recuperar correos de la Papelera de vuelta a la Bandeja de entrada.\n- Destacar tus correos preferidos con la estrella.\n- Alternar entre modo claro y oscuro.\n\nEsperamos que disfrutes la experiencia.\n\nAtentamente,\nEl Equipo de StewMail',
    timestamp: 'Hace 5 min',
    date: new Date(Date.now() - 5 * 60000).toLocaleString(),
    read: false,
    starred: true,
    folder: 'inbox',
    previousFolder: 'inbox'
  },
  {
    id: 2,
    from: 'GitHub Security',
    fromEmail: 'noreply@github.com',
    to: 'usuario@stewmail.com',
    subject: '[GitHub] Alerta de seguridad: Nuevo inicio de sesión detectado',
    body: 'Hola usuario,\n\nTe notificamos que se ha detectado un nuevo inicio de sesión en tu cuenta de GitHub desde un dispositivo desconocido en Bogotá, Colombia.\n\nDetalles del dispositivo:\n- Navegador: Chrome 124.0.0\n- IP: 186.115.42.10\n\nSi fuiste tú, puedes ignorar este correo. De lo contrario, te recomendamos cambiar tu contraseña de inmediato para asegurar tu cuenta.',
    timestamp: 'Hace 1 hora',
    date: new Date(Date.now() - 60 * 60000).toLocaleString(),
    read: true,
    starred: false,
    folder: 'inbox',
    previousFolder: 'inbox'
  },
  {
    id: 3,
    from: 'Stripe Billing',
    fromEmail: 'billing@stripe.com',
    to: 'usuario@stewmail.com',
    subject: 'Tu factura de Stripe para el ciclo de junio ya está disponible',
    body: 'Estimado cliente,\n\nTu factura de Stripe correspondiente al ciclo de facturación del 1 de junio al 30 de junio ya está lista para su visualización. El monto total de $29.00 USD ha sido cargado a tu tarjeta de crédito que termina en *4242.\n\nPuedes descargar el recibo en formato PDF ingresando a tu panel de control.\n\nGracias por confiar en Stripe.',
    timestamp: 'Ayer',
    date: new Date(Date.now() - 24 * 60 * 60000).toLocaleString(),
    read: false,
    starred: false,
    folder: 'inbox',
    previousFolder: 'inbox'
  },
  {
    id: 4,
    from: 'Netflix Inc.',
    fromEmail: 'info@netflix.com',
    to: 'usuario@stewmail.com',
    subject: 'Nuevas series y películas agregadas esta semana para ti',
    body: '¡Hola!\n\nTenemos nuevas recomendaciones en tu perfil basadas en lo que has visto últimamente:\n\n1. El problema de los 3 cuerpos (Temporada 2 - Sci-Fi)\n2. Código 8: Parte II (Acción)\n3. En los archivos del FBI (Documental)\n\nPrepara las palomitas y empieza a ver hoy mismo.',
    timestamp: 'Ayer',
    date: new Date(Date.now() - 28 * 60 * 60000).toLocaleString(),
    read: true,
    starred: false,
    folder: 'inbox',
    previousFolder: 'inbox'
  },
  {
    id: 5,
    from: 'Premios Millonarios',
    fromEmail: 'ganador@premios-online.xyz',
    to: 'usuario@stewmail.com',
    subject: '¡¡URGENTE!! Has ganado un auto cero kilómetros y $50,000 USD',
    body: '¡FELICIDADES!\n\nTu dirección de correo electrónico ha sido seleccionada de manera aleatoria en nuestro sorteo de primavera. Para reclamar tu premio, por favor envía tus datos bancarios y copia de identificación a la brevedad.\n\nNo dejes pasar esta oportunidad única.',
    timestamp: '2 jun',
    date: new Date(Date.now() - 48 * 60 * 60000).toLocaleString(),
    read: true,
    starred: false,
    folder: 'spam',
    previousFolder: 'spam'
  },
  {
    id: 6,
    from: 'Inversiones Cripto',
    fromEmail: 'promociones@bitcoins-gratis.net',
    to: 'usuario@stewmail.com',
    subject: 'Consigue 5.5 Bitcoins gratis con esta nueva plataforma regulada',
    body: 'Hola inversor,\n\nRegístrate hoy en la plataforma CryptoEarn y recibe un bono de bienvenida equivalente a 5.5 BTC. Multiplica tu dinero sin esfuerzo. Oferta válida por tiempo limitado.',
    timestamp: '1 jun',
    date: new Date(Date.now() - 72 * 60 * 60000).toLocaleString(),
    read: true,
    starred: false,
    folder: 'spam',
    previousFolder: 'spam'
  },
  {
    id: 7,
    from: 'Soporte Técnico',
    fromEmail: 'soporte@stewmail.com',
    to: 'usuario@stewmail.com',
    subject: 'Confirmación de desactivación de cuenta de prueba antigua',
    body: 'Hola,\n\nEste es un correo confirmando la eliminación de la cuenta temporal "test_user_99@stewmail.com". Todos los archivos asociados han sido archivados según la política de privacidad de la empresa.',
    timestamp: '28 may',
    date: new Date(Date.now() - 150 * 60 * 60000).toLocaleString(),
    read: true,
    starred: false,
    folder: 'trash',
    previousFolder: 'inbox'
  }
];

const simulatedSenders = [
  { from: 'Spotify', email: 'no-reply@spotify.com' },
  { from: 'LinkedIn', email: 'updates@linkedin.com' },
  { from: 'Slack', email: 'notification@slack.com' },
  { from: 'Amazon', email: 'orders@amazon.com' },
  { from: 'Uber Receipts', email: 'receipts@uber.com' },
  { from: 'Duolingo', email: 'duo@duolingo.com' },
  { from: 'Figma Support', email: 'notifications@figma.com' }
];

const simulatedMails = [
  {
    subject: 'Tu resumen semanal de música está listo 🎵',
    body: 'Hemos preparado una playlist especial con tus canciones más escuchadas de la semana. ¡Haz clic para escucharla ahora y descubrir nuevas recomendaciones basadas en tus artistas favoritos!'
  },
  {
    subject: 'Tienes 3 nuevas visualizaciones de perfil esta semana 💼',
    body: 'Personas de empresas tecnológicas líderes en tu zona han estado buscando perfiles como el tuyo en LinkedIn. Actualiza tu currículum y habilidades para destacar ante los reclutadores.'
  },
  {
    subject: 'Nuevas menciones en el canal #general 💬',
    body: 'Tienes mensajes pendientes en tu espacio de trabajo de Slack. Tu equipo te ha mencionado en relación con los avances en el desarrollo del frontend y las correcciones del CSS.'
  },
  {
    subject: 'Tu pedido ha sido enviado y va en camino 📦',
    body: 'Buenas noticias, tu paquete ya está en manos del transportista. Estimamos la entrega para el día de hoy antes de las 8:00 PM. Puedes realizar el seguimiento en tiempo real desde la app.'
  },
  {
    subject: 'Tu recibo del viaje de ayer 🚗',
    body: 'Gracias por viajar con nosotros. Tu tarifa final de $12.50 USD fue cobrada exitosamente de tu método de pago registrado. Esperamos verte pronto a bordo.'
  },
  {
    subject: 'No pierdas tu racha de hoy, Duo te extraña 🦉',
    body: 'Solo te tomará 5 minutos completar tu lección diaria de inglés. ¡Mantén viva tu racha de 15 días y sigue aprendiendo! No dejes que la lechuza se ponga triste.'
  },
  {
    subject: 'Colaboradores agregados al archivo Gmail UI Design 🎨',
    body: 'Se han añadido nuevos comentarios en el frame principal de Figma. Por favor revisa los comentarios del equipo de diseño para realizar las correcciones y pulir las micro-animaciones.'
  }
];

export const EmailProvider = ({ children }) => {
  const [emails, setEmails] = useState(() => {
    const saved = localStorage.getItem('stewmail_emails');
    return saved ? JSON.parse(saved) : initialEmails;
  });

  const [activeFolder, setActiveFolder] = useState('inbox'); // 'inbox' | 'starred' | 'sent' | 'spam' | 'trash' | 'drafts'
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('stewmail_theme');
    return savedTheme || 'light';
  });

  // Guardar en LocalStorage cada vez que cambien los correos
  useEffect(() => {
    localStorage.setItem('stewmail_emails', JSON.stringify(emails));
  }, [emails]);

  // Aplicar tema en el HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('stewmail_theme', theme);
  }, [theme]);

  // Mostrar un Toast temporal
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  // Simulación de recepción de correos
  useEffect(() => {
    const interval = setInterval(() => {
      // Elegir remitente aleatorio
      const sender = simulatedSenders[Math.floor(Math.random() * simulatedSenders.length)];
      // Elegir contenido aleatorio
      const content = simulatedMails[Math.floor(Math.random() * simulatedMails.length)];
      
      const newMail = {
        id: Date.now(),
        from: sender.from,
        fromEmail: sender.email,
        to: 'usuario@stewmail.com',
        subject: content.subject,
        body: content.body,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleString(),
        read: false,
        starred: false,
        folder: 'inbox',
        previousFolder: 'inbox'
      };

      setEmails(prev => [newMail, ...prev]);
      showToast(`Nuevo correo de ${newMail.from}`, 'success');

      // Si el correo seleccionado coincide con uno nuevo (no debería pasar por el ID único, pero para refrescar la lista)
      // no hay problema.
    }, 45000); // Cada 45 segundos

    return () => clearInterval(interval);
  }, []);

  // Cambiar tema
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Enviar correo
  const sendEmail = (to, subject, body) => {
    const newMail = {
      id: Date.now(),
      from: 'Tú',
      fromEmail: 'usuario@stewmail.com',
      to: to || '(Sin destinatario)',
      subject: subject || '(Sin asunto)',
      body: body || '(Cuerpo del mensaje vacío)',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleString(),
      read: true,
      starred: false,
      folder: 'sent',
      previousFolder: 'sent'
    };

    setEmails(prev => [newMail, ...prev]);
    showToast('Mensaje enviado con éxito', 'success');
    return true;
  };

  // Eliminar correo (papelera o permanente)
  const deleteEmail = (id) => {
    setEmails(prev => {
      const email = prev.find(e => e.id === id);
      if (!email) return prev;

      if (email.folder === 'trash') {
        // Eliminar permanentemente
        showToast('Correo eliminado permanentemente', 'info');
        return prev.filter(e => e.id !== id);
      } else {
        // Enviar a papelera
        showToast('Correo enviado a la papelera', 'info');
        return prev.map(e => 
          e.id === id 
            ? { ...e, previousFolder: e.folder, folder: 'trash' } 
            : e
        );
      }
    });

    if (selectedEmail && selectedEmail.id === id) {
      setSelectedEmail(null);
    }
  };

  // Recuperar correo de la papelera
  const recoverEmail = (id) => {
    setEmails(prev => {
      const email = prev.find(e => e.id === id);
      if (!email) return prev;

      showToast('Correo restablecido a la Bandeja de entrada', 'success');
      return prev.map(e => 
        e.id === id 
          ? { ...e, folder: 'inbox', previousFolder: 'trash' } 
          : e
      );
    });

    // Actualizar correo seleccionado si está abierto
    setSelectedEmail(prev => {
      if (prev && prev.id === id) {
        return { ...prev, folder: 'inbox', previousFolder: 'trash' };
      }
      return prev;
    });
  };

  // Marcar/Desmarcar Destacado (Estrella)
  const toggleStar = (id) => {
    setEmails(prev => prev.map(e => 
      e.id === id ? { ...e, starred: !e.starred } : e
    ));

    setSelectedEmail(prev => {
      if (prev && prev.id === id) {
        return { ...prev, starred: !prev.starred };
      }
      return prev;
    });
  };

  // Marcar leído/no leído
  const markAsRead = (id, readStatus) => {
    setEmails(prev => prev.map(e => 
      e.id === id ? { ...e, read: readStatus } : e
    ));

    setSelectedEmail(prev => {
      if (prev && prev.id === id) {
        return { ...prev, read: readStatus };
      }
      return prev;
    });
  };

  // Mover a Spam
  const moveToSpam = (id) => {
    setEmails(prev => {
      showToast('Marcado como Spam', 'info');
      return prev.map(e => 
        e.id === id ? { ...e, previousFolder: e.folder, folder: 'spam' } : e
      );
    });

    if (selectedEmail && selectedEmail.id === id) {
      setSelectedEmail(null);
    }
  };

  // Mover a la Bandeja de entrada (ej. desde Spam o Papelera)
  const moveToInbox = (id) => {
    setEmails(prev => {
      showToast('Movido a Recibidos', 'success');
      return prev.map(e => 
        e.id === id ? { ...e, previousFolder: e.folder, folder: 'inbox' } : e
      );
    });

    setSelectedEmail(prev => {
      if (prev && prev.id === id) {
        return { ...prev, folder: 'inbox' };
      }
      return prev;
    });
  };

  // Vaciar Papelera
  const emptyTrash = () => {
    setEmails(prev => {
      const filtered = prev.filter(e => e.folder !== 'trash');
      if (filtered.length !== prev.length) {
        showToast('Papelera vaciada', 'info');
      }
      return filtered;
    });
    if (selectedEmail && selectedEmail.folder === 'trash') {
      setSelectedEmail(null);
    }
  };

  // Vaciar Spam
  const emptySpam = () => {
    setEmails(prev => {
      const filtered = prev.filter(e => e.folder !== 'spam');
      if (filtered.length !== prev.length) {
        showToast('Spam vaciado', 'info');
      }
      return filtered;
    });
    if (selectedEmail && selectedEmail.folder === 'spam') {
      setSelectedEmail(null);
    }
  };

  // Obtener correos filtrados por la carpeta activa y barra de búsqueda
  const getFilteredEmails = () => {
    let folderEmails = [];
    
    if (activeFolder === 'starred') {
      // Destacados: muestra correos de cualquier carpeta (excepto papelera) que estén marcados con estrella
      folderEmails = emails.filter(e => e.starred && e.folder !== 'trash');
    } else {
      folderEmails = emails.filter(e => e.folder === activeFolder);
    }

    if (!searchQuery.trim()) return folderEmails;

    const query = searchQuery.toLowerCase();
    return folderEmails.filter(e => 
      e.from.toLowerCase().includes(query) ||
      e.fromEmail.toLowerCase().includes(query) ||
      e.subject.toLowerCase().includes(query) ||
      e.body.toLowerCase().includes(query)
    );
  };

  // Contadores para el Sidebar
  const getUnreadCount = (folder) => {
    if (folder === 'starred') {
      return emails.filter(e => e.starred && e.folder !== 'trash').length;
    }
    return emails.filter(e => e.folder === folder && !e.read).length;
  };

  const getFolderTotalCount = (folder) => {
    if (folder === 'starred') {
      return emails.filter(e => e.starred && e.folder !== 'trash').length;
    }
    return emails.filter(e => e.folder === folder).length;
  };

  return (
    <EmailContext.Provider value={{
      emails,
      activeFolder,
      setActiveFolder,
      selectedEmail,
      setSelectedEmail,
      isComposeOpen,
      setIsComposeOpen,
      searchQuery,
      setSearchQuery,
      toast,
      showToast,
      closeToast,
      theme,
      toggleTheme,
      sendEmail,
      deleteEmail,
      recoverEmail,
      toggleStar,
      markAsRead,
      moveToSpam,
      moveToInbox,
      emptyTrash,
      emptySpam,
      getFilteredEmails,
      getUnreadCount,
      getFolderTotalCount
    }}>
      {children}
    </EmailContext.Provider>
  );
};

export const useEmails = () => {
  const context = useContext(EmailContext);
  if (!context) {
    throw new Error('useEmails debe usarse dentro de un EmailProvider');
  }
  return context;
};
