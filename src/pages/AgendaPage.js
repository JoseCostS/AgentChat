import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar, Clock, MapPin, X, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const AgendaPage = () => {
  const { appointments, cancelAppointment } = useAppointments();

  const handleCancel = (id, companyName) => {
    if (window.confirm(`Deseja realmente cancelar o agendamento em ${companyName}?`)) {
      cancelAppointment(id);
      toast({
        title: "Agendamento cancelado",
        description: `Seu agendamento em ${companyName} foi cancelado com sucesso.`,
      });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const getStatusInfo = (status) => {
    if (status === 'confirmado') {
      return {
        label: 'Confirmado',
        color: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
        icon: CheckCircle
      };
    }
    return {
      label: 'Pendente',
      color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
      icon: AlertCircle
    };
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(a.date + ' ' + a.time);
    const dateB = new Date(b.date + ' ' + b.time);
    return dateA - dateB;
  });

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              Minha Agenda
            </h1>
            <p className="text-muted-foreground">
              Gerencie seus agendamentos confirmados
            </p>
          </div>

          {sortedAppointments.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Nenhum agendamento encontrado</p>
                <p className="text-muted-foreground text-center mb-6">
                  Você ainda não tem nenhum agendamento. Comece agendando um serviço!
                </p>
                <Button 
                  onClick={() => window.location.href = '/agendar'}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Agendar Serviço
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sortedAppointments.map((appointment, index) => {
                const statusInfo = getStatusInfo(appointment.status);
                const StatusIcon = statusInfo.icon;

                return (
                  <Card
                    key={appointment.id}
                    className="hover:shadow-lg transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">
                            {appointment.companyName}
                          </CardTitle>
                          <p className="text-muted-foreground">
                            {appointment.serviceName}
                          </p>
                        </div>
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
                          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Data</p>
                            <p className="font-medium">{formatDate(appointment.date)}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
                          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                            <Clock className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Horário</p>
                            <p className="font-medium">{appointment.time}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          R$ {appointment.price.toFixed(2)}
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleCancel(appointment.id, appointment.companyName)}
                          className="gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancelar
                        </Button>
                      </div>
                    </CardContent>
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

export default AgendaPage;