import React, { createContext, useContext, useState, useEffect } from 'react';

const AppointmentContext = createContext();

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointments must be used within AppointmentProvider');
  }
  return context;
};

const getStorageItem = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);

  // Carregar agendamentos do localStorage
  useEffect(() => {
    const stored = getStorageItem('agentchat_appointments') || [];
    setAppointments(stored);
  }, []);

  // Salvar no localStorage quando mudar
  useEffect(() => {
    if (appointments.length >= 0) {
      setStorageItem('agentchat_appointments', appointments);
    }
  }, [appointments]);

  const addAppointment = (appointment) => {
    const newAppointment = {
      ...appointment,
      id: 'apt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      status: 'confirmado',
      created_at: new Date().toISOString()
    };
    setAppointments(prev => [...prev, newAppointment]);
    return newAppointment;
  };

  const cancelAppointment = (id) => {
    setAppointments(prev => prev.filter(app => app.id !== id));
  };

  const updateAppointment = (id, updates) => {
    setAppointments(prev => 
      prev.map(app => app.id === id ? { ...app, ...updates } : app)
    );
  };

  const getAppointmentsByCompany = (companyId) => {
    return appointments.filter(app => app.companyId === companyId);
  };

  const getAppointmentsByDate = (companyId, date) => {
    return appointments.filter(app => 
      app.companyId === companyId && app.date === date
    );
  };

  return (
    <AppointmentContext.Provider value={{
      appointments,
      addAppointment,
      cancelAppointment,
      updateAppointment,
      getAppointmentsByCompany,
      getAppointmentsByDate
    }}>
      {children}
    </AppointmentContext.Provider>
  );
};