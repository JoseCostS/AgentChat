import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AppointmentProvider } from "./context/AppointmentContext";
import { SubscriptionProvider } from "./context/SubscriptionContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AgendarPage from "./pages/AgendarPage";
import EmpresasPage from "./pages/EmpresasPage";
import AgendaPage from "./pages/AgendaPage";
import EmpresaPage from "./pages/EmpresaPage";
import PaginaInicial from "./pages/LandingPage/PaginaInicial";
import AuthPage from "./pages/AuthPage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";
import AdminPage from "./pages/AdminPage";

// Componente de proteção de rotas
function ProtectedRoute({ children, requireAuth = true }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && requireAuth && !user) {
      navigate('/auth');
    }
  }, [user, loading, requireAuth, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return children;
}

// Layout padrão com tema, header e footer
function MainLayout() {
  return (
    <ThemeProvider>
      <SubscriptionProvider>
        <AppointmentProvider>
          <div className="App min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
                <Route path="agendar" element={<ProtectedRoute><AgendarPage /></ProtectedRoute>} />
                <Route path="empresas" element={<ProtectedRoute><EmpresasPage /></ProtectedRoute>} />
                <Route path="agenda" element={<ProtectedRoute><AgendaPage /></ProtectedRoute>} />
                <Route path="empresa/:id" element={<ProtectedRoute><EmpresaPage /></ProtectedRoute>} />
              </Routes>
            </main>
            <Footer />
            <Toaster />
          </div>
        </AppointmentProvider>
      </SubscriptionProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Landing page SEM autenticação */}
          <Route path="/" element={<PaginaInicial />} />
          {/* Auth e Onboarding */}
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          {/* Páginas internas COM tema */}
          <Route path="/*" element={<MainLayout />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
