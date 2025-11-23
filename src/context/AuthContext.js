import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

// Helper functions para gerenciar localStorage
const STORAGE_KEYS = {
  USERS: 'agentchat_users',
  CURRENT_USER: 'agentchat_current_user',
  COMPANIES: 'agentchat_companies',
  SERVICES: 'agentchat_services'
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

const generateId = () => {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carregar usuário atual ao iniciar
  useEffect(() => {
    const currentUser = getStorageItem(STORAGE_KEYS.CURRENT_USER);
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      // Validar confirmação de senha
      if (userData.password !== userData.confirm_password) {
        return { success: false, error: 'Senhas não coincidem' };
      }

      // Buscar usuários existentes
      const users = getStorageItem(STORAGE_KEYS.USERS) || [];

      // Verificar se email já existe
      const emailExists = users.some(u => u.email === userData.email);
      if (emailExists) {
        return { success: false, error: 'Email já cadastrado' };
      }

      // Criar novo usuário
      const newUser = {
        user_id: generateId(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // Em produção, deveria ser hash
        user_type: userData.user_type,
        created_at: new Date().toISOString(),
        onboarding_completed: userData.user_type === 'client' ? true : false
      };

      // Salvar no localStorage
      users.push(newUser);
      setStorageItem(STORAGE_KEYS.USERS, users);

      // Criar objeto de usuário sem senha para sessão
      const userSession = {
        user_id: newUser.user_id,
        name: newUser.name,
        email: newUser.email,
        user_type: newUser.user_type,
        onboarding_completed: newUser.onboarding_completed
      };

      // Definir como usuário atual
      setStorageItem(STORAGE_KEYS.CURRENT_USER, userSession);
      setUser(userSession);

      return { success: true, user: userSession };
    } catch (error) {
      console.error('Error in register:', error);
      return { success: false, error: 'Erro ao cadastrar usuário' };
    }
  };

  const login = async (email, password) => {
    try {
      // Verificar se é o admin fixo
      if (email === 'admin@gmail.adm' && password === 'adm321') {
        const adminUser = {
          user_id: 'admin_fixed',
          name: 'Administrador',
          email: 'admin@gmail.adm',
          user_type: 'admin',
          onboarding_completed: true
        };

        setStorageItem(STORAGE_KEYS.CURRENT_USER, adminUser);
        setUser(adminUser);

        return { success: true, user: adminUser };
      }

      // Buscar usuários normais
      const users = getStorageItem(STORAGE_KEYS.USERS) || [];

      // Encontrar usuário por email e senha
      const foundUser = users.find(u => u.email === email && u.password === password);

      if (!foundUser) {
        return { success: false, error: 'Email ou senha incorretos' };
      }

      // Criar sessão de usuário
      const userSession = {
        user_id: foundUser.user_id,
        name: foundUser.name,
        email: foundUser.email,
        user_type: foundUser.user_type,
        onboarding_completed: foundUser.onboarding_completed,
        company_id: foundUser.company_id
      };

      // Salvar sessão atual
      setStorageItem(STORAGE_KEYS.CURRENT_USER, userSession);
      setUser(userSession);

      return { success: true, user: userSession };
    } catch (error) {
      console.error('Error in login:', error);
      return { success: false, error: 'Erro ao fazer login' };
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    setUser(null);
  };

  const updateUser = (updates) => {
    if (!user) return;

    // Atualizar usuário na lista de usuários
    const users = getStorageItem(STORAGE_KEYS.USERS) || [];
    const userIndex = users.findIndex(u => u.user_id === user.user_id);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      setStorageItem(STORAGE_KEYS.USERS, users);
    }

    // Atualizar sessão atual
    const updatedUser = { ...user, ...updates };
    setStorageItem(STORAGE_KEYS.CURRENT_USER, updatedUser);
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isCompany: user?.user_type === 'company',
    isClient: user?.user_type === 'client',
    // Manter compatibilidade com código existente
    token: user ? 'local_session' : null
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export { STORAGE_KEYS, getStorageItem, setStorageItem };
