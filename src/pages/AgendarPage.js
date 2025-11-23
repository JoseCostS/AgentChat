import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptions } from '../context/SubscriptionContext';
import { STORAGE_KEYS, getStorageItem } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Star, MapPin, Clock, ArrowRight, Building2 } from 'lucide-react';
import { Input } from '../components/ui/input';

const AgendarPage = () => {
  const navigate = useNavigate();
  const { subscribedCompanies } = useSubscriptions();
  const [searchTerm, setSearchTerm] = useState('');
  const [companies, setCompanies] = useState([]);

  // Carregar empresas do localStorage
  useEffect(() => {
    const loadCompanies = () => {
      const storedCompanies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
      const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
      
      // Mapear empresas com seus serviços
      const companiesWithServices = storedCompanies.map(company => {
        const companyServices = services.filter(s => s.company_id === company.company_id);
        return {
          id: company.company_id,
          name: company.company_name,
          category: 'empresa',
          rating: 5.0,
          image: company.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
          address: company.location,
          phone: '(11) 99999-9999',
          workingHours: `${company.opening_hours} - ${company.closing_hours}`,
          description: company.description,
          services: companyServices.map(s => ({
            id: s.service_id,
            name: s.service_name,
            duration: `${s.duration} min`,
            price: s.price
          })),
          availableDays: company.working_days
        };
      });
      
      setCompanies(companiesWithServices);
    };
    
    loadCompanies();
  }, []);

  // Filtrar apenas empresas inscritas
  const subscribedCompanyList = companies.filter(company => 
    subscribedCompanies.includes(company.id)
  );

  const filteredCompanies = subscribedCompanyList.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (category) => {
    return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300';
  };

  if (subscribedCompanyList.length === 0) {
    return (
      <div className="min-h-[calc(100vh-8rem)]">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                Agendar Serviço
              </h1>
              <p className="text-muted-foreground">
                Escolha a empresa e agende seu serviço
              </p>
            </div>

            <Card className="border-dashed border-2">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Building2 className="w-20 h-20 text-muted-foreground mb-6 opacity-50" />
                <h3 className="text-xl font-semibold mb-3">Nenhuma empresa inscrita</h3>
                <p className="text-muted-foreground text-center mb-6 max-w-md">
                  Você ainda não está inscrito em nenhuma empresa. Busque por empresas e inscreva-se para poder agendar serviços!
                </p>
                <Button 
                  onClick={() => navigate('/empresas')}
                  className="bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <Building2 className="w-4 h-4" />
                  Buscar Empresas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              Agendar Serviço
            </h1>
            <p className="text-muted-foreground mb-6">
              Escolha a empresa e agende seu serviço
            </p>

            <Input
              type="text"
              placeholder="Buscar empresas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company, index) => (
              <Card
                key={company.id}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-sm">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                      {company.rating}
                    </Badge>
                  </div>
                  <Badge className={`absolute top-3 left-3 ${getCategoryColor(company.category)}`}>
                    empresa
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="group-hover:text-blue-600 transition-colors">
                    {company.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{company.address}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{company.workingHours}</span>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {company.description}
                  </p>

                  <Button
                    onClick={() => navigate(`/empresa/${company.id}`)}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 group/btn"
                  >
                    Ver Detalhes
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCompanies.length === 0 && subscribedCompanyList.length > 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma empresa encontrada</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgendarPage;
