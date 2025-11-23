import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/mock';
import { useSubscriptions } from '../context/SubscriptionContext';
import { STORAGE_KEYS, getStorageItem } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Star, MapPin, Phone, ArrowRight, Search as SearchIcon, CheckCircle, UserPlus, Building2 } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const EmpresasPage = () => {
  const navigate = useNavigate();
  const { isSubscribed, subscribeToCompany } = useSubscriptions();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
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
          category: 'empresa', // Categoria padrão
          rating: 5.0, // Rating padrão
          image: company.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop', // Usa imagem da empresa ou padrão
          address: company.location,
          phone: '(11) 99999-9999', // Telefone padrão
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

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || company.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubscribe = (company) => {
    const success = subscribeToCompany(company.id);
    if (success) {
      toast({
        title: "Inscrição realizada!",
        description: `Você se inscreveu em ${company.name}. Agora você pode agendar serviços!`,
      });
    } else {
      toast({
        title: "Já inscrito",
        description: `Você já está inscrito em ${company.name}.`,
        variant: "destructive"
      });
    }
  };

  const getCategoryColor = (category) => {
    return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700';
  };

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              Buscar Empresas
            </h1>
            <p className="text-muted-foreground mb-6">
              Encontre empresas cadastradas na plataforma
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar por nome ou descrição..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              {filteredCompanies.length} {filteredCompanies.length === 1 ? 'empresa encontrada' : 'empresas encontradas'}
            </p>
          </div>

          {filteredCompanies.length === 0 ? (
            <Card className="border-dashed border-2">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Building2 className="w-20 h-20 text-muted-foreground mb-6 opacity-50" />
                <h3 className="text-xl font-semibold mb-3">Nenhuma empresa encontrada</h3>
                <p className="text-muted-foreground text-center mb-6 max-w-md">
                  {searchTerm ? 'Tente ajustar sua busca' : 'Ainda não há empresas cadastradas na plataforma.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCompanies.map((company, index) => {
                const subscribed = isSubscribed(company.id);
                
                return (
                  <Card
                    key={company.id}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="relative w-full sm:w-40 h-40 flex-shrink-0">
                        <img
                          src={company.image}
                          alt={company.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-sm">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                            {company.rating}
                          </Badge>
                        </div>
                        {subscribed && (
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Inscrito
                            </Badge>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 p-4 sm:p-0 sm:pr-4 sm:py-4">
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="group-hover:text-blue-600 transition-colors">
                            {company.name}
                          </CardTitle>
                          <Badge className={getCategoryColor(company.category)}>
                            empresa
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {company.description}
                        </p>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span className="line-clamp-1">{company.address}</span>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
                            <span>{company.phone}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {!subscribed && (
                            <Button
                              onClick={() => handleSubscribe(company)}
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 gap-2"
                            >
                              <UserPlus className="w-4 h-4" />
                              Inscrever-se
                            </Button>
                          )}
                          <Button
                            onClick={() => navigate(`/empresa/${company.id}`)}
                            size="sm"
                            variant="outline"
                            className="gap-2"
                          >
                            Ver Detalhes
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmpresasPage;
