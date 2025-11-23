// Mock data for Agent Chat

export const mockUser = {
  id: 1,
  name: "João Silva",
  email: "joao.silva@email.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
};

export const mockCompanies = [
  {
    id: 1,
    name: "Barbearia Estilo",
    category: "barbearia",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop",
    address: "Rua das Flores, 123 - Centro",
    phone: "(11) 98765-4321",
    workingHours: "Seg-Sáb: 9h às 19h",
    description: "Barbeiro profissional com mais de 10 anos de experiência",
    services: [
      { id: 1, name: "Corte Masculino", duration: "30 min", price: 40 },
      { id: 2, name: "Barba", duration: "20 min", price: 25 },
      { id: 3, name: "Corte + Barba", duration: "45 min", price: 60 }
    ],
    availableDays: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]
  },
  {
    id: 2,
    name: "Clínica Saúde Total",
    category: "clinica",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    address: "Av. Paulista, 456 - Bela Vista",
    phone: "(11) 97654-3210",
    workingHours: "Seg-Sex: 8h às 18h",
    description: "Clínica médica com especialidades diversas",
    services: [
      { id: 4, name: "Consulta Clínico Geral", duration: "30 min", price: 150 },
      { id: 5, name: "Consulta Dermatologia", duration: "40 min", price: 200 },
      { id: 6, name: "Exames de Rotina", duration: "20 min", price: 80 }
    ],
    availableDays: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"]
  },
  {
    id: 3,
    name: "Academia FitPro",
    category: "academia",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    address: "Rua dos Esportes, 789 - Jardim",
    phone: "(11) 96543-2109",
    workingHours: "Seg-Sex: 6h às 22h | Sáb: 8h às 14h",
    description: "Academia completa com personal trainers qualificados",
    services: [
      { id: 7, name: "Avaliação Física", duration: "60 min", price: 100 },
      { id: 8, name: "Personal Training", duration: "50 min", price: 120 },
      { id: 9, name: "Aula de Spinning", duration: "45 min", price: 35 }
    ],
    availableDays: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]
  },
  {
    id: 4,
    name: "Oficina AutoMaster",
    category: "oficina",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop",
    address: "Av. Industrial, 321 - Distrito",
    phone: "(11) 95432-1098",
    workingHours: "Seg-Sex: 8h às 18h | Sáb: 8h às 12h",
    description: "Oficina mecânica especializada em manutenção preventiva",
    services: [
      { id: 10, name: "Troca de Óleo", duration: "30 min", price: 80 },
      { id: 11, name: "Revisão Completa", duration: "120 min", price: 250 },
      { id: 12, name: "Alinhamento e Balanceamento", duration: "60 min", price: 120 }
    ],
    availableDays: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]
  },
  {
    id: 5,
    name: "Salão Beleza Pura",
    category: "salao",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop",
    address: "Rua das Acácias, 567 - Centro",
    phone: "(11) 94321-0987",
    workingHours: "Ter-Sáb: 9h às 20h",
    description: "Salão de beleza com profissionais especializados",
    services: [
      { id: 13, name: "Corte Feminino", duration: "45 min", price: 80 },
      { id: 14, name: "Escova Progressiva", duration: "180 min", price: 300 },
      { id: 15, name: "Manicure e Pedicure", duration: "60 min", price: 50 }
    ],
    availableDays: ["Terça", "Quarta", "Quinta", "Sexta", "Sábado"]
  },
  {
    id: 6,
    name: "Consultório Dr. Santos",
    category: "clinica",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop",
    address: "Rua Saúde, 890 - Vila Nova",
    phone: "(11) 93210-9876",
    workingHours: "Seg-Qui: 14h às 20h",
    description: "Consultório odontológico com tecnologia de ponta",
    services: [
      { id: 16, name: "Limpeza Dental", duration: "40 min", price: 150 },
      { id: 17, name: "Clareamento", duration: "60 min", price: 400 },
      { id: 18, name: "Restauração", duration: "50 min", price: 200 }
    ],
    availableDays: ["Segunda", "Terça", "Quarta", "Quinta"]
  }
];

export const mockAppointments = [];

export const categories = [
  { id: "todos", name: "Todos", icon: "grid-3x3" },
  { id: "barbearia", name: "Barbearias", icon: "scissors" },
  { id: "clinica", name: "Clínicas", icon: "heart-pulse" },
  { id: "academia", name: "Academias", icon: "dumbbell" },
  { id: "oficina", name: "Oficinas", icon: "wrench" },
  { id: "salao", name: "Salões", icon: "sparkles" }
];