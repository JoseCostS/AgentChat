import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, ClipboardList, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();
  
  const features = [
    {
      icon: Calendar,
      title: 'Agendar Serviço',
      description: 'Agende com empresas cadastradas de forma rápida',
      path: '/agendar',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    },
    {
      icon: Search,
      title: 'Buscar Empresas',
      description: 'Encontre novos estabelecimentos na sua região',
      path: '/empresas',
      gradient: 'from-sky-500 to-blue-600',
      bgColor: 'bg-sky-50 dark:bg-sky-950/30'
    },
    {
      icon: ClipboardList,
      title: 'Minha Agenda',
      description: 'Gerencie seus agendamentos confirmados',
      path: '/agenda',
      gradient: 'from-indigo-500 to-blue-700',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/30'
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  // Extrair primeiro nome
  const firstName = user?.name ? user.name.split(' ')[0] : 'Usuário';

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 animate-fade-in">
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 dark:from-blue-400 dark:via-blue-500 dark:to-blue-600 bg-clip-text text-transparent">
                {getGreeting()}, {firstName}!
              </h1>
            </div>
            <p className="text-lg text-muted-foreground ml-11">
              Bem-vindo ao Agent Chat. O que deseja fazer hoje?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.path}
                  className="group animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Card className="h-full border-2 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer overflow-hidden">
                    <CardContent className="p-8">
                      <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all">
                        <span>Acessar</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
