import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../context/AuthContext';
import { 
  Shield, 
  Building2, 
  Package, 
  Users, 
  Trash2, 
  Plus,
  LogOut,
  Eye,
  Edit,
  Star,
  DollarSign,
  Clock,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { toast } from '../hooks/use-toast';

const AdminPage = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showAddService, setShowAddService] = useState(false);
  const [newService, setNewService] = useState({ service_name: '', price: '', duration: '', company_id: '' });

  useEffect(() => {
    if (!user || user.user_type !== 'admin') {
      navigate('/auth');
      return;
    }
    
    loadData();
  }, [user, navigate]);

  const loadData = () => {
    const storedCompanies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
    const storedServices = getStorageItem(STORAGE_KEYS.SERVICES) || [];
    const storedUsers = getStorageItem(STORAGE_KEYS.USERS) || [];
    
    setCompanies(storedCompanies);
    setAllServices(storedServices);
    setAllUsers(storedUsers);
  };

  const handleDeleteCompany = (companyId) => {
    if (!window.confirm('⚠️ ATENÇÃO! Isso vai excluir a empresa e TODOS os seus serviços. Deseja continuar?')) return;

    // Remover empresa
    const updatedCompanies = companies.filter(c => c.company_id !== companyId);
    setStorageItem(STORAGE_KEYS.COMPANIES, updatedCompanies);

    // Remover serviços da empresa
    const updatedServices = allServices.filter(s => s.company_id !== companyId);
    setStorageItem(STORAGE_KEYS.SERVICES, updatedServices);

    loadData();
    toast({
      title: "🗑️ Empresa excluída!",
      description: "A empresa e seus serviços foram removidos do sistema.",
    });
  };

  const handleDeleteService = (serviceId) => {
    if (!window.confirm('Deseja realmente excluir este serviço?')) return;

    const updatedServices = allServices.filter(s => s.service_id !== serviceId);
    setStorageItem(STORAGE_KEYS.SERVICES, updatedServices);

    loadData();
    toast({
      title: "🗑️ Serviço excluído!",
      description: "O serviço foi removido do sistema.",
    });
  };

  const handleAddService = () => {
    if (!newService.service_name || !newService.price || !newService.duration || !newService.company_id) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos do serviço.",
        variant: "destructive"
      });
      return;
    }

    const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
    const serviceData = {
      service_id: 'service_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      company_id: newService.company_id,
      service_name: newService.service_name,
      price: parseFloat(newService.price),
      duration: parseInt(newService.duration),
      created_at: new Date().toISOString()
    };

    services.push(serviceData);
    setStorageItem(STORAGE_KEYS.SERVICES, services);

    setNewService({ service_name: '', price: '', duration: '', company_id: '' });
    setShowAddService(false);
    loadData();

    toast({
      title: "✨ Serviço adicionado!",
      description: "O serviço foi adicionado com sucesso.",
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getCompanyServices = (companyId) => {
    return allServices.filter(s => s.company_id === companyId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Header Admin */}
      <header className="bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white flex items-center gap-2">
                  Painel de Administrador
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                </h1>
                <p className="text-sm text-gray-300 flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  Controle total do sistema
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 text-white hover:text-red-400 hover:bg-red-500/20 rounded-xl transition-all font-bold border-2 border-white/20"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <Building2 className="w-10 h-10 text-white/80" />
              <span className="text-4xl font-black text-white">{companies.length}</span>
            </div>
            <p className="text-blue-100 font-semibold">Empresas Cadastradas</p>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-10 h-10 text-white/80" />
              <span className="text-4xl font-black text-white">{allServices.length}</span>
            </div>
            <p className="text-green-100 font-semibold">Serviços Totais</p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-10 h-10 text-white/80" />
              <span className="text-4xl font-black text-white">{allUsers.length}</span>
            </div>
            <p className="text-purple-100 font-semibold">Usuários Totais</p>
          </div>
        </div>

        {/* Adicionar Serviço */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 mb-8 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Plus className="w-6 h-6" />
              Adicionar Serviço a uma Empresa
            </h2>
            <button
              onClick={() => setShowAddService(!showAddService)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                showAddService 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              {showAddService ? 'Cancelar' : 'Adicionar'}
            </button>
          </div>

          {showAddService && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select
                  value={newService.company_id}
                  onChange={(e) => setNewService({...newService, company_id: e.target.value})}
                  className="px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" className="bg-gray-800">Selecione a empresa</option>
                  {companies.map(company => (
                    <option key={company.company_id} value={company.company_id} className="bg-gray-800">
                      {company.company_name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Nome do serviço"
                  value={newService.service_name}
                  onChange={(e) => setNewService({...newService, service_name: e.target.value})}
                  className="px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Preço (R$)"
                  step="0.01"
                  value={newService.price}
                  onChange={(e) => setNewService({...newService, price: e.target.value})}
                  className="px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Duração (min)"
                  value={newService.duration}
                  onChange={(e) => setNewService({...newService, duration: e.target.value})}
                  className="px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleAddService}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-2 font-bold shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Adicionar Serviço
              </button>
            </div>
          )}
        </div>

        {/* Lista de Empresas */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Building2 className="w-7 h-7" />
            Empresas Cadastradas
          </h2>

          {companies.length === 0 ? (
            <div className="text-center py-12">
              <Building2 className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">Nenhuma empresa cadastrada ainda</p>
            </div>
          ) : (
            <div className="space-y-4">
              {companies.map((company) => {
                const companyServices = getCompanyServices(company.company_id);
                const isExpanded = selectedCompany === company.company_id;

                return (
                  <div key={company.company_id} className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">
                    <div className="p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2">{company.company_name}</h3>
                          <p className="text-white/70 text-sm mb-2">{company.description}</p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="px-3 py-1 bg-blue-500/30 text-blue-200 rounded-lg text-xs font-semibold">
                              📍 {company.location}
                            </span>
                            <span className="px-3 py-1 bg-green-500/30 text-green-200 rounded-lg text-xs font-semibold">
                              🕐 {company.opening_hours} - {company.closing_hours}
                            </span>
                            <span className="px-3 py-1 bg-purple-500/30 text-purple-200 rounded-lg text-xs font-semibold">
                              📦 {companyServices.length} serviços
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedCompany(isExpanded ? null : company.company_id)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all flex items-center gap-2 font-semibold"
                          >
                            <Eye className="w-4 h-4" />
                            {isExpanded ? 'Ocultar' : 'Ver'}
                          </button>
                          <button
                            onClick={() => handleDeleteCompany(company.company_id)}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all flex items-center gap-2 font-semibold"
                          >
                            <Trash2 className="w-4 h-4" />
                            Excluir
                          </button>
                        </div>
                      </div>

                      {/* Serviços da Empresa */}
                      {isExpanded && companyServices.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/20">
                          <h4 className="text-white font-semibold mb-3">Serviços:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {companyServices.map((service) => (
                              <div key={service.service_id} className="p-4 bg-white/10 rounded-xl border border-white/20">
                                <div className="flex items-start justify-between mb-2">
                                  <h5 className="font-semibold text-white">{service.service_name}</h5>
                                  <button
                                    onClick={() => handleDeleteService(service.service_id)}
                                    className="text-red-400 hover:text-red-300 transition-all"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-green-300 flex items-center gap-1">
                                    <DollarSign className="w-4 h-4" />
                                    R$ {service.price.toFixed(2)}
                                  </span>
                                  <span className="text-blue-300 flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {service.duration}min
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
