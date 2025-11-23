import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { STORAGE_KEYS, getStorageItem } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';
import { useAppointments } from '../context/AppointmentContext';
import { useSubscriptions } from '../context/SubscriptionContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from '../hooks/use-toast';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Calendar,
  ArrowLeft,
  CheckCircle,
  UserPlus
} from 'lucide-react';

const EmpresaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addAppointment } = useAppointments();
  const { isSubscribed, subscribeToCompany } = useSubscriptions();
  
  const [company, setCompany] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Carregar dados da empresa
  useEffect(() => {
    const loadCompany = () => {
      const storedCompanies = getStorageItem(STORAGE_KEYS.COMPANIES) || [];
      const services = getStorageItem(STORAGE_KEYS.SERVICES) || [];
      
      const foundCompany = storedCompanies.find(c => c.company_id === id);
      
      if (foundCompany) {
        const companyServices = services.filter(s => s.company_id === id);
        
        const companyData = {
          id: foundCompany.company_id,
          name: foundCompany.company_name,
          category: 'empresa',
          rating: 5.0,
          image: foundCompany.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
          address: foundCompany.location,
          phone: '(11) 99999-9999',
          workingHours: `${foundCompany.opening_hours} - ${foundCompany.closing_hours}`,
          description: foundCompany.description,
          services: companyServices.map(s => ({
            id: s.service_id,
            name: s.service_name,
            duration: `${s.duration} min`,
            price: s.price
          })),
          availableDays: foundCompany.working_days
        };
        
        setCompany(companyData);
      }
    };
    
    loadCompany();
  }, [id]);

  // Reset selected time if it's no longer available when date changes
  useEffect(() => {
    if (selectedDate && selectedTime) {
      const availableTimes = getAvailableTimes();
      if (!availableTimes.includes(selectedTime)) {
        setSelectedTime('');
      }
    }
  }, [selectedDate]);

  if (!company) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-muted-foreground">Empresa não encontrada</p>
      </div>
    );
  }

  const subscribed = isSubscribed(company.id);

  // Gerar horários baseado no horário de funcionamento da empresa
  const generateAllTimes = () => {
    if (!company) return [];
    
    const times = [];
    const [openHour, openMin] = company.workingHours.split(' - ')[0].split(':').map(Number);
    const [closeHour, closeMin] = company.workingHours.split(' - ')[1].split(':').map(Number);
    
    let currentHour = openHour;
    let currentMin = openMin;
    
    while (currentHour < closeHour || (currentHour === closeHour && currentMin < closeMin)) {
      const time = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`;
      times.push(time);
      
      // Adicionar 30 minutos
      currentMin += 30;
      if (currentMin >= 60) {
        currentMin = 0;
        currentHour += 1;
      }
    }
    
    return times;
  };

  const availableTimes = generateAllTimes();

  // Get only future dates (starting from tomorrow)
  const getNextDates = () => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  // Check if time is in the past for today's date
  const isTimeAvailable = (time, selectedDateStr) => {
    if (!selectedDateStr) return true;

    const now = new Date();
    const selectedDate = new Date(selectedDateStr);
    
    // Set both dates to midnight to compare only the date part
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const selectDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    
    // If selected date is not today, all times are available
    if (selectDay.getTime() !== today.getTime()) {
      return true;
    }
    
    // If it's today, check if the time has passed
    const [hours, minutes] = time.split(':').map(Number);
    const timeDate = new Date();
    timeDate.setHours(hours, minutes, 0, 0);
    
    return timeDate > now;
  };

  // Verificar se horário está bloqueado pela empresa
  const isSlotBlocked = (time, date) => {
    const blockedSlots = getStorageItem('agentchat_blocked_slots') || [];
    return blockedSlots.some(slot => 
      slot.company_id === company.id && 
      slot.date === date && 
      slot.time === time
    );
  };

  // Verificar se horário já está agendado
  const isSlotBooked = (time, date) => {
    const appointments = getStorageItem('agentchat_appointments') || [];
    return appointments.some(apt => 
      apt.companyId === company.id && 
      apt.date === date && 
      apt.time === time
    );
  };

  // Get available times based on selected date
  const getAvailableTimes = () => {
    if (!selectedDate) return [];
    
    return availableTimes.filter(time => {
      // Verificar se está no passado
      if (!isTimeAvailable(time, selectedDate)) return false;
      
      // Verificar se está bloqueado pela empresa
      if (isSlotBlocked(time, selectedDate)) return false;
      
      // Verificar se já está agendado
      if (isSlotBooked(time, selectedDate)) return false;
      
      return true;
    });
  };

  const formatDateBR = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      weekday: 'short',
      day: '2-digit', 
      month: 'short'
    });
  };

  const handleSubscribe = () => {
    const success = subscribeToCompany(company.id);
    if (success) {
      toast({
        title: "Inscrição realizada!",
        description: `Você se inscreveu em ${company.name}. Agora você pode agendar serviços!`,
      });
    }
  };

  const handleConfirm = () => {
    if (!subscribed) {
      toast({
        title: "Inscrição necessária",
        description: "Você precisa se inscrever nesta empresa antes de agendar um serviço.",
        variant: "destructive"
      });
      return;
    }

    if (!selectedService || !selectedDate || !selectedTime) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, selecione um serviço, data e horário.",
        variant: "destructive"
      });
      return;
    }

    const service = company.services.find(s => s.id === selectedService);
    addAppointment({
      companyId: company.id,
      companyName: company.name,
      serviceName: service.name,
      date: selectedDate,
      time: selectedTime,
      price: service.price,
      clientId: user.user_id,
      clientName: user.name,
      clientEmail: user.email
    });

    toast({
      title: "Agendamento confirmado!",
      description: `Seu agendamento em ${company.name} foi confirmado para ${formatDateBR(selectedDate)} às ${selectedTime}.`,
    });

    setTimeout(() => {
      navigate('/agenda');
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6 gap-2 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="overflow-hidden">
                <div className="relative h-64">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-sm text-lg py-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      {company.rating}
                    </Badge>
                  </div>
                  {subscribed && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 text-base py-1">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Inscrito
                      </Badge>
                    </div>
                  )}
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-2">{company.name}</CardTitle>
                      <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {company.category}
                      </Badge>
                    </div>
                    {!subscribed && (
                      <Button
                        onClick={handleSubscribe}
                        className="bg-green-600 hover:bg-green-700 gap-2"
                      >
                        <UserPlus className="w-4 h-4" />
                        Inscrever-se
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{company.description}</p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{company.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span className="text-sm">{company.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span className="text-sm">{company.workingHours}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Serviços Disponíveis</CardTitle>
                  {!subscribed && (
                    <p className="text-sm text-muted-foreground">
                      Inscreva-se na empresa para poder agendar serviços
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  {company.services.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">Nenhum serviço cadastrado ainda</p>
                  ) : (
                    <RadioGroup 
                      value={selectedService?.toString()} 
                      onValueChange={(value) => subscribed && setSelectedService(value)}
                      disabled={!subscribed}
                    >
                      <div className="space-y-3">
                        {company.services.map((service) => (
                          <div
                            key={service.id}
                            className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                              subscribed ? 'cursor-pointer hover:border-blue-500' : 'opacity-60 cursor-not-allowed'
                            } ${
                              selectedService === service.id && subscribed
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                                : 'border-border'
                            }`}
                            onClick={() => subscribed && setSelectedService(service.id)}
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <RadioGroupItem 
                                value={service.id.toString()} 
                                id={`service-${service.id}`}
                                disabled={!subscribed}
                              />
                              <Label htmlFor={`service-${service.id}`} className={subscribed ? 'cursor-pointer' : 'cursor-not-allowed'}>
                                <div>
                                  <p className="font-medium">{service.name}</p>
                                  <p className="text-sm text-muted-foreground">{service.duration}</p>
                                </div>
                              </Label>
                            </div>
                            <div className="text-lg font-bold text-blue-600">
                              R$ {service.price.toFixed(2)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    Agendar
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!subscribed && (
                    <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        Inscreva-se primeiro para poder agendar
                      </p>
                    </div>
                  )}

                  <div>
                    <Label className="mb-3 block">Selecione a Data</Label>
                    <RadioGroup 
                      value={selectedDate} 
                      onValueChange={(value) => subscribed && setSelectedDate(value)}
                      disabled={!subscribed}
                    >
                      <div className="space-y-2">
                        {getNextDates().map((date) => (
                          <div
                            key={date}
                            className={`flex items-center p-3 rounded-lg border-2 transition-all ${
                              subscribed ? 'cursor-pointer hover:border-blue-500' : 'opacity-60 cursor-not-allowed'
                            } ${
                              selectedDate === date && subscribed
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                                : 'border-border'
                            }`}
                            onClick={() => subscribed && setSelectedDate(date)}
                          >
                            <RadioGroupItem value={date} id={`date-${date}`} disabled={!subscribed} />
                            <Label htmlFor={`date-${date}`} className={`ml-3 flex-1 ${subscribed ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                              {formatDateBR(date)}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="mb-3 block">Selecione o Horário</Label>
                    {getAvailableTimes().length === 0 ? (
                      <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                          Não há horários disponíveis para esta data. Todos os horários já passaram.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {getAvailableTimes().map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            size="sm"
                            onClick={() => subscribed && setSelectedTime(time)}
                            className={selectedTime === time ? 'bg-blue-600 hover:bg-blue-700' : ''}
                            disabled={!subscribed}
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-muted-foreground">Total:</span>
                      <span className="text-2xl font-bold text-blue-600">
                        R$ {selectedService ? company.services.find(s => s.id === selectedService)?.price.toFixed(2) : '0.00'}
                      </span>
                    </div>
                    <Button
                      onClick={handleConfirm}
                      disabled={!subscribed || !selectedService || !selectedDate || !selectedTime || company.services.length === 0}
                      className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Confirmar Agendamento
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpresaPage;
