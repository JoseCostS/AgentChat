import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../context/AuthContext';
import { Building2, MapPin, Clock, Calendar, Package, DollarSign, CheckCircle } from 'lucide-react';

const generateId = () => {
  return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [companyData, setCompanyData] = useState({
    company_name: '',
    description: '',
    location: '',
    opening_hours: '09:00',
    closing_hours: '18:00',
    working_days: []
  });

  const [services, setServices] = useState([
    { service_name: '', price: '', duration: '' }
  ]);

  const weekDays = [
    { value: 'Segunda', label: 'Seg' },
    { value: 'Terça', label: 'Ter' },
    { value: 'Quarta', label: 'Qua' },
    { value: 'Quinta', label: 'Qui' },
    { value: 'Sexta', label: 'Sex' },
    { value: 'Sábado', label: 'Sáb' },
    { value: 'Domingo', label: 'Dom' }
  ];

  const handleCompanyChange = (e) => {
    setCompanyData({ ...companyData, [e.target.name]: e.target.value });
  };

  const toggleDay = (day) => {
    if (companyData.working_days.includes(day)) {
      setCompanyData({
        ...companyData,
        working_days: companyData.working_days.filter(d => d !== day)
      });
    } else {
      setCompanyData({
        ...companyData,
        working_days: [...companyData.working_days, day]
      });
    }
  };

  const handleServiceChange = (index, field, value) => {
    const newServices = [...services];
    newServices[index][field] = value;
    setServices(newServices);
  };

  const addService = () => {
    setServices([...services, { service_name: '', price: '', duration: '' }]);
  };

  const removeService = (index) => {
    setServices(services.filter((_, i) => i !== index));
  };

  const handleStep1Submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Gerar ID da empresa
      const company_id = generateId();

      // Criar objeto da empresa
      const company = {
        company_id: company_id,
        user_id: user.user_id,
        company_name: companyData.company_name,
        description: companyData.description,
        location: companyData.location,
        opening_hours: companyData.opening_hours,
        closing_hours: companyData.closing_hours,
        working_days: companyData.working_days,
        created_at: new Date().toISOString()
      };

      // Salvar empresa no localStorage
      const companies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
      companies.push(company);
      setStorageItem(STORAGE_KEYS.COMPANIES, companies);

      // Atualizar usuário com company_id
      updateUser({ company_id: company_id });

      setStep(2);
    } catch (error) {
      alert('Erro ao salvar dados da empresa');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStep2Submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Buscar services existentes
      const allServices = getStorageItem(STORAGE_KEYS.SERVICES) || [];

      // Adicionar cada serviço
      for (const service of services) {
        if (service.service_name && service.price && service.duration) {
          const serviceData = {
            service_id: generateId(),
            company_id: user.company_id,
            service_name: service.service_name,
            price: parseFloat(service.price),
            duration: parseInt(service.duration),
            created_at: new Date().toISOString()
          };
          allServices.push(serviceData);
        }
      }

      // Salvar serviços no localStorage
      setStorageItem(STORAGE_KEYS.SERVICES, allServices);

      // Marcar onboarding como completo
      updateUser({ onboarding_completed: true });

      navigate('/dashboard');
    } catch (error) {
      alert('Erro ao salvar serviços');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Configure sua Empresa</h1>
          <p className="text-gray-600">
            {step === 1 ? 'Passo 1 de 2: Informações da Empresa' : 'Passo 2 de 2: Seus Serviços'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
              {step > 1 ? <CheckCircle className="w-6 h-6" /> : '1'}
            </div>
            <div className={`w-20 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
              2
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {step === 1 ? (
            <form onSubmit={handleStep1Submit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Building2 className="w-4 h-4 inline mr-2" />
                  Nome da Empresa
                </label>
                <input
                  type="text"
                  name="company_name"
                  value={companyData.company_name}
                  onChange={handleCompanyChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Salão Beleza & Estilo"
                  required
                  data-testid="company-name-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  name="description"
                  value={companyData.description}
                  onChange={handleCompanyChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Conte um pouco sobre sua empresa..."
                  required
                  data-testid="company-description-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Localização
                </label>
                <input
                  type="text"
                  name="location"
                  value={companyData.location}
                  onChange={handleCompanyChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Endereço completo"
                  required
                  data-testid="company-location-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Abertura
                  </label>
                  <input
                    type="time"
                    name="opening_hours"
                    value={companyData.opening_hours}
                    onChange={handleCompanyChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    data-testid="opening-hours-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fechamento
                  </label>
                  <input
                    type="time"
                    name="closing_hours"
                    value={companyData.closing_hours}
                    onChange={handleCompanyChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    data-testid="closing-hours-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Dias de Funcionamento
                </label>
                <div className="flex flex-wrap gap-2">
                  {weekDays.map((day) => (
                    <button
                      key={day.value}
                      type="button"
                      onClick={() => toggleDay(day.value)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        companyData.working_days.includes(day.value)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      data-testid={`day-button-${day.value}`}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || companyData.working_days.length === 0}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="next-step-button"
              >
                {loading ? 'Salvando...' : 'Próximo →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleStep2Submit} className="space-y-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  <Package className="w-5 h-5 inline mr-2" />
                  Adicione seus Serviços
                </h3>
                <p className="text-sm text-gray-600">
                  Você pode adicionar mais serviços depois no dashboard
                </p>
              </div>

              {services.map((service, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">Serviço {index + 1}</h4>
                    {services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeService(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remover
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    value={service.service_name}
                    onChange={(e) => handleServiceChange(index, 'service_name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nome do serviço"
                    required
                    data-testid={`service-name-${index}`}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">
                        <DollarSign className="w-4 h-4 inline" /> Preço (R$)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={service.price}
                        onChange={(e) => handleServiceChange(index, 'price', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                        required
                        data-testid={`service-price-${index}`}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">
                        <Clock className="w-4 h-4 inline" /> Duração (min)
                      </label>
                      <input
                        type="number"
                        value={service.duration}
                        onChange={(e) => handleServiceChange(index, 'duration', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="60"
                        required
                        data-testid={`service-duration-${index}`}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addService}
                className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all"
                data-testid="add-service-button"
              >
                + Adicionar outro serviço
              </button>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                >
                  ← Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="finish-onboarding-button"
                >
                  {loading ? 'Finalizando...' : 'Finalizar'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
