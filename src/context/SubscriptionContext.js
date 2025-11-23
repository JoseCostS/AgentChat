import React, { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscriptions = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscriptions must be used within SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [subscribedCompanies, setSubscribedCompanies] = useState([]);

  const subscribeToCompany = (companyId) => {
    if (!subscribedCompanies.includes(companyId)) {
      setSubscribedCompanies(prev => [...prev, companyId]);
      return true;
    }
    return false;
  };

  const unsubscribeFromCompany = (companyId) => {
    setSubscribedCompanies(prev => prev.filter(id => id !== companyId));
  };

  const isSubscribed = (companyId) => {
    return subscribedCompanies.includes(companyId);
  };

  return (
    <SubscriptionContext.Provider value={{
      subscribedCompanies,
      subscribeToCompany,
      unsubscribeFromCompany,
      isSubscribed
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
