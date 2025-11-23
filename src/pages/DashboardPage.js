import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../context/AuthContext';
import { 
  Calendar, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Building2, 
  Package, 
  Clock, 
  MapPin, 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2,
  Camera,
  Save,
  X,
  Sparkles,
  Star,
  Users,
  Lock,
  Unlock
} from 'lucide-react';
import { toast } from '../hooks/use-toast';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { logout, user, updateUser } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddService, setShowAddService] = useState(false);
  const [showEditCompany, setShowEditCompany] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  
  // Form states
  const [newService, setNewService] = useState({ service_name: '', price: '', duration: '' });
  const [companyImage, setCompanyImage] = useState('');
  const [editCompanyData, setEditCompanyData] = useState(null);

  useEffect(() => {
    if (!user || user.user_type !== 'company') {
      navigate('/auth');
      return;
    }

    if (!user.onboarding_completed) {
      navigate('/onboarding');
      return;
    }

    fetchDashboard();
  }, [user]);

  const fetchDashboard = () => {
    try {
      if (!user || !user.company_id) {
        setLoading(false);
        return;
      }

      const companies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
      const company = companies.find(c => c.company_id === user.company_id);

      const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
      const companyServices = services.filter(s => s.company_id === user.company_id);

      const appointments = [];
      const today = new Date().toISOString().split('T')[0];
      const todayAppointments = appointments.filter(a => a.date === today);

      const dashboardData = {
        total_appointments: appointments.length,
        today_appointments: todayAppointments.length,
        company: company,
        services: companyServices
      };

      setDashboard(dashboardData);
      setCompanyImage(company?.image || '');
      setEditCompanyData(company);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddService = () => {
    if (!newService.service_name || !newService.price || !newService.duration) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos do serviço.",
        variant: "destructive"
      });
      return;
    }

    const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
    const newServiceData = {
      service_id: 'service_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      company_id: user.company_id,
      service_name: newService.service_name,
      price: parseFloat(newService.price),
      duration: parseInt(newService.duration),
      created_at: new Date().toISOString()
    };

    services.push(newServiceData);
    setStorageItem(STORAGE_KEYS.SERVICES, services);

    setNewService({ service_name: '', price: '', duration: '' });
    setShowAddService(false);
    fetchDashboard();

    toast({
      title: "✨ Serviço adicionado!",
      description: "O serviço foi adicionado com sucesso.",
    });
  };

  const handleDeleteService = (serviceId) => {
    if (!window.confirm('Deseja realmente excluir este serviço?')) return;

    const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
    const updatedServices = services.filter(s => s.service_id !== serviceId);
    setStorageItem(STORAGE_KEYS.SERVICES, updatedServices);

    fetchDashboard();
    toast({
      title: "🗑️ Serviço excluído!",
      description: "O serviço foi removido com sucesso.",
    });
  };

  const handleUpdateService = () => {
    if (!editingService.service_name || !editingService.price || !editingService.duration) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos do serviço.",
        variant: "destructive"
      });
      return;
    }

    const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
    const updatedServices = services.map(s => 
      s.service_id === editingService.service_id 
        ? { ...s, service_name: editingService.service_name, price: parseFloat(editingService.price), duration: parseInt(editingService.duration) }
        : s
    );
    setStorageItem(STORAGE_KEYS.SERVICES, updatedServices);

    setEditingService(null);
    fetchDashboard();
    toast({
      title: "✅ Serviço atualizado!",
      description: "O serviço foi atualizado com sucesso.",
    });
  };

  const handleSaveCompanyImage = () => {
    const companies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
    const updatedCompanies = companies.map(c => 
      c.company_id === user.company_id 
        ? { ...c, image: companyImage }
        : c
    );
    setStorageItem(STORAGE_KEYS.COMPANIES, updatedCompanies);
    fetchDashboard();
    toast({
      title: "📸 Imagem atualizada!",
      description: "A imagem da empresa foi atualizada.",
    });
  };

  const handleUpdateCompany = () => {
    if (!editCompanyData.company_name || !editCompanyData.location) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    const companies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
    const updatedCompanies = companies.map(c => 
      c.company_id === user.company_id 
        ? editCompanyData
        : c
    );
    setStorageItem(STORAGE_KEYS.COMPANIES, updatedCompanies);

    setShowEditCompany(false);
    fetchDashboard();
    toast({
      title: "🎉 Empresa atualizada!",
      description: "As informações da empresa foram atualizadas.",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50">
      {/* Header Azul */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white" data-testid="company-name">
                  {dashboard?.company?.company_name || 'Minha Empresa'}
                </h1>
                <p className="text-sm text-blue-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Dashboard Empresarial
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 text-white hover:bg-white/20 rounded-xl transition-all font-medium backdrop-blur-sm"
              data-testid="logout-button"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards Azuis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 - Agendamentos Totais */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full text-xs font-semibold text-white">
                  Total
                </span>
              </div>
              <h3 className="text-5xl font-black text-white mb-2">
                {dashboard?.total_appointments || 0}
              </h3>
              <p className="text-blue-100 font-medium">Agendamentos</p>
            </div>
          </div>

          {/* Card 2 - Hoje (CLICÁVEL) */}
          <div 
            onClick={() => setShowScheduleModal(true)}
            className="group relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full text-xs font-semibold text-white flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" /> Hoje
                </span>
              </div>
              <h3 className="text-5xl font-black text-white mb-2">
                {dashboard?.today_appointments || 0}
              </h3>
              <p className="text-blue-100 font-medium">Agendamentos de Hoje</p>
              <p className="text-xs text-blue-200 mt-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Clique para ver horários
              </p>
            </div>
          </div>

          {/* Card 3 - Serviços */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center">
                  <Package className="w-7 h-7 text-white" />
                </div>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full text-xs font-semibold text-white">
                  Ativos
                </span>
              </div>
              <h3 className="text-5xl font-black text-white mb-2">
                {dashboard?.services?.length || 0}
              </h3>
              <p className="text-blue-100 font-medium">Serviços</p>
            </div>
          </div>
        </div>

        {/* Modal de Horários */}
        {showScheduleModal && (
          <ScheduleModal 
            companyId={user.company_id}
            company={dashboard?.company}
            onClose={() => setShowScheduleModal(false)}
          />
        )}

        {/* Imagem da Empresa */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border-2 border-blue-200 p-8 mb-8 hover:shadow-2xl transition-all">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Imagem da Empresa</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                URL da Imagem
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={companyImage}
                  onChange={(e) => setCompanyImage(e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg"
                  className="flex-1 px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button
                  onClick={handleSaveCompanyImage}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl hover:from-blue-700 hover:to-blue-900 transition-all flex items-center gap-2 font-semibold shadow-lg"
                >
                  <Save className="w-5 h-5" />
                  Salvar
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Use imagens de alta qualidade (Unsplash, Pexels)
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Prévia
              </label>
              <div className="aspect-video rounded-2xl overflow-hidden border-4 border-blue-200 shadow-lg">
                {companyImage ? (
                  <img 
                    src={companyImage} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Camera className="w-16 h-16 text-blue-400" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Informações da Empresa */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border-2 border-blue-200 p-8 mb-8 hover:shadow-2xl transition-all">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Informações da Empresa</h2>
            </div>
            <button 
              onClick={() => setShowEditCompany(!showEditCompany)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all font-semibold ${
                showEditCompany 
                  ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                  : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              }`}
            >
              {showEditCompany ? (
                <><X className="w-5 h-5" /> Cancelar</>
              ) : (
                <><Edit className="w-5 h-5" /> Editar</>
              )}
            </button>
          </div>

          {showEditCompany ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nome da Empresa</label>
                  <input
                    type="text"
                    value={editCompanyData?.company_name || ''}
                    onChange={(e) => setEditCompanyData({...editCompanyData, company_name: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Localização</label>
                  <input
                    type="text"
                    value={editCompanyData?.location || ''}
                    onChange={(e) => setEditCompanyData({...editCompanyData, location: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                <textarea
                  value={editCompanyData?.description || ''}
                  onChange={(e) => setEditCompanyData({...editCompanyData, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Horário de Abertura</label>
                  <input
                    type="time"
                    value={editCompanyData?.opening_hours || ''}
                    onChange={(e) => setEditCompanyData({...editCompanyData, opening_hours: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Horário de Fechamento</label>
                  <input
                    type="time"
                    value={editCompanyData?.closing_hours || ''}
                    onChange={(e) => setEditCompanyData({...editCompanyData, closing_hours: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <button
                onClick={handleUpdateCompany}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-blue-900 transition-all flex items-center justify-center gap-2 shadow-lg text-lg"
              >
                <Save className="w-6 h-6" />
                Salvar Alterações
              </button>
            </div>
          ) : (
            dashboard?.company && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Nome</p>
                      <p className="text-gray-900 font-semibold">{dashboard.company.company_name}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Localização</p>
                      <p className="text-gray-900 font-semibold">{dashboard.company.location}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Horário</p>
                      <p className="text-gray-900 font-semibold">
                        {dashboard.company.opening_hours} - {dashboard.company.closing_hours}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase">Dias</p>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {dashboard.company.working_days?.map((day) => (
                          <span key={day} className="px-2 py-1 bg-white border border-blue-300 text-blue-700 text-xs rounded-lg font-semibold">
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Descrição</p>
                  <p className="text-gray-900 leading-relaxed">{dashboard.company.description}</p>
                </div>
              </div>
            )
          )}
        </div>

        {/* Gerenciar Serviços */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border-2 border-blue-200 p-8 hover:shadow-2xl transition-all">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Gerenciar Serviços</h2>
            </div>
            <button
              onClick={() => setShowAddService(!showAddService)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all font-semibold shadow-lg ${
                showAddService
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800'
              }`}
            >
              {showAddService ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {showAddService ? 'Cancelar' : 'Adicionar'}
            </button>
          </div>

          {showAddService && (
            <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-300">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                Novo Serviço
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Nome do serviço"
                  value={newService.service_name}
                  onChange={(e) => setNewService({...newService, service_name: e.target.value})}
                  className="px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <input
                  type="number"
                  placeholder="Preço (R$)"
                  step="0.01"
                  value={newService.price}
                  onChange={(e) => setNewService({...newService, price: e.target.value})}
                  className="px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <input
                  type="number"
                  placeholder="Duração (min)"
                  value={newService.duration}
                  onChange={(e) => setNewService({...newService, duration: e.target.value})}
                  className="px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <button
                onClick={handleAddService}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-xl hover:from-blue-600 hover:to-blue-800 transition-all flex items-center justify-center gap-2 font-bold shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Adicionar Serviço
              </button>
            </div>
          )}

          {dashboard?.services && dashboard.services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashboard.services.map((service, index) => (
                <div key={service.service_id} className="group p-5 border-2 border-blue-200 rounded-2xl hover:border-blue-400 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-blue-50 transform hover:-translate-y-1">
                  {editingService?.service_id === service.service_id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingService.service_name}
                        onChange={(e) => setEditingService({...editingService, service_name: e.target.value})}
                        className="w-full px-3 py-2 border-2 border-blue-300 rounded-lg text-sm font-semibold"
                      />
                      <div className="flex gap-2">
                        <input
                          type="number"
                          step="0.01"
                          value={editingService.price}
                          onChange={(e) => setEditingService({...editingService, price: e.target.value})}
                          className="flex-1 px-3 py-2 border-2 border-blue-300 rounded-lg text-sm"
                        />
                        <input
                          type="number"
                          value={editingService.duration}
                          onChange={(e) => setEditingService({...editingService, duration: e.target.value})}
                          className="flex-1 px-3 py-2 border-2 border-blue-300 rounded-lg text-sm"
                          placeholder="min"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleUpdateService}
                          className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm hover:bg-green-700 font-semibold"
                        >
                          Salvar
                        </button>
                        <button
                          onClick={() => setEditingService(null)}
                          className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-400 font-semibold"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-gray-900 text-lg">{service.service_name}</h3>
                        <Star className="w-5 h-5 text-blue-500 fill-blue-500" />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-4 p-3 bg-blue-100 rounded-lg">
                        <span className="flex items-center gap-1.5 font-semibold">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          R$ {service.price.toFixed(2)}
                        </span>
                        <span className="flex items-center gap-1.5 font-semibold">
                          <Clock className="w-4 h-4 text-blue-600" />
                          {service.duration} min
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingService(service)}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all text-sm font-semibold"
                        >
                          <Edit className="w-4 h-4" />
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteService(service.service_id)}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all text-sm font-semibold"
                        >
                          <Trash2 className="w-4 h-4" />
                          Excluir
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-200">
              <Package className="w-20 h-20 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2 font-semibold text-lg">Nenhum serviço cadastrado</p>
              <p className="text-sm text-gray-500">Clique em "Adicionar" para começar</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Componente de Modal de Horários
const ScheduleModal = ({ companyId, company, onClose }) => {
  const [blockedSlots, setBlockedSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const today = new Date().toISOString().split('T')[0];
  const now = new Date();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    // Carregar horários bloqueados
    const slots = getStorageItem('agentchat_blocked_slots') || [];
    const todaySlots = slots.filter(s => s.company_id === companyId && s.date === today);
    setBlockedSlots(todaySlots);

    // Carregar agendamentos do dia
    const allAppointments = getStorageItem('agentchat_appointments') || [];
    const todayAppointments = allAppointments.filter(
      apt => apt.companyId === companyId && apt.date === today
    );
    setAppointments(todayAppointments);
  };

  const generateTimeSlots = () => {
    if (!company) return [];
    
    const slots = [];
    const [openHour, openMin] = company.opening_hours.split(':').map(Number);
    const [closeHour, closeMin] = company.closing_hours.split(':').map(Number);
    
    let currentHour = openHour;
    let currentMin = openMin;
    
    while (currentHour < closeHour || (currentHour === closeHour && currentMin < closeMin)) {
      const time = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`;
      slots.push(time);
      
      // Adicionar 30 minutos
      currentMin += 30;
      if (currentMin >= 60) {
        currentMin = 0;
        currentHour += 1;
      }
    }
    
    return slots;
  };

  const isSlotBlocked = (time) => {
    return blockedSlots.some(s => s.time === time);
  };

  const getAppointmentForSlot = (time) => {
    return appointments.find(apt => apt.time === time);
  };

  const isTimePast = (time) => {
    const [hour, min] = time.split(':').map(Number);
    const timeDate = new Date();
    timeDate.setHours(hour, min, 0, 0);
    return timeDate < now;
  };

  const toggleSlot = (time) => {
    const allSlots = getStorageItem('agentchat_blocked_slots') || [];
    
    if (isSlotBlocked(time)) {
      // Desbloquear
      const updated = allSlots.filter(s => !(s.company_id === companyId && s.date === today && s.time === time));
      setStorageItem('agentchat_blocked_slots', updated);
      toast({
        title: "🔓 Horário aberto!",
        description: `O horário ${time} foi liberado para agendamentos.`,
      });
    } else {
      // Bloquear
      const newSlot = {
        company_id: companyId,
        date: today,
        time: time,
        created_at: new Date().toISOString()
      };
      allSlots.push(newSlot);
      setStorageItem('agentchat_blocked_slots', allSlots);
      toast({
        title: "🔒 Horário fechado!",
        description: `O horário ${time} foi bloqueado pela empresa.`,
      });
    }
    
    loadData();
  };

  const timeSlots = generateTimeSlots();
  let dividerInserted = false;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Clock className="w-7 h-7" />
              Agendamentos Diários
            </h2>
            <p className="text-blue-100 text-sm mt-1">
              {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Content - Tabela */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm text-gray-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Clique em <strong>"Fechar"</strong> ou <strong>"Abrir"</strong> para gerenciar os horários
            </p>
          </div>

          {/* Tabela de Horários */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                  <th className="px-6 py-4 text-left font-bold text-sm">Horário</th>
                  <th className="px-6 py-4 text-left font-bold text-sm">Cliente</th>
                  <th className="px-6 py-4 text-center font-bold text-sm">Ação</th>
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, index) => {
                  const isPast = isTimePast(time);
                  const blocked = isSlotBlocked(time);
                  const appointment = getAppointmentForSlot(time);
                  
                  // Inserir linha divisória entre passado e futuro
                  const nextIsPast = index < timeSlots.length - 1 ? isTimePast(timeSlots[index + 1]) : false;
                  const shouldShowDivider = isPast && !nextIsPast && !dividerInserted;
                  if (shouldShowDivider) dividerInserted = true;

                  return (
                    <React.Fragment key={time}>
                      <tr className={`border-b border-gray-200 transition-all hover:bg-blue-50 ${
                        isPast ? 'bg-gray-200' : 'bg-white'
                      }`}>
                        {/* Horário */}
                        <td className={`px-6 py-4 font-bold text-lg ${isPast ? 'text-gray-600' : 'text-gray-900'}`}>
                          {time}
                        </td>
                        
                        {/* Cliente */}
                        <td className={`px-6 py-4 ${isPast ? 'text-gray-600' : 'text-gray-900'}`}>
                          {appointment ? (
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-blue-600" />
                              <span className="font-semibold">{appointment.clientName}</span>
                            </div>
                          ) : blocked ? (
                            <span className="text-red-600 font-semibold flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              Fechado
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        
                        {/* Ação */}
                        <td className="px-6 py-4 text-center">
                          {appointment ? (
                            <span className="text-sm text-gray-500 italic">Agendado</span>
                          ) : (
                            <button
                              onClick={() => toggleSlot(time)}
                              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                                blocked
                                  ? 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-300'
                                  : 'bg-red-100 text-red-700 hover:bg-red-200 border border-red-300'
                              }`}
                            >
                              {blocked ? (
                                <span className="flex items-center gap-1.5">
                                  <Unlock className="w-4 h-4" />
                                  Abrir
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5">
                                  <Lock className="w-4 h-4" />
                                  Fechar
                                </span>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                      
                      {/* Linha Divisória entre passado e futuro */}
                      {shouldShowDivider && (
                        <tr>
                          <td colSpan="3" className="p-0">
                            <div className="relative py-2">
                              <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t-4 border-blue-600"></div>
                              </div>
                              <div className="relative flex justify-center">
                                <span className="bg-white px-4 py-1 text-xs font-bold text-blue-600 rounded-full border-2 border-blue-600">
                                  HORÁRIOS PASSADOS ↑ | PRÓXIMOS HORÁRIOS ↓
                                </span>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legenda */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-3 text-sm">Legenda:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <span className="text-gray-700">Horários já passados</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-gray-700">Cliente agendado</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-red-600" />
                <span className="text-gray-700">Horário fechado pela empresa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
