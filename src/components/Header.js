import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, MessageSquare, Home, Calendar, Building2, Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const Header = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/home', label: 'Início', icon: Home },
    { path: '/agendar', label: 'Agendar', icon: Calendar },
    { path: '/empresas', label: 'Empresas', icon: Search },
    { path: '/agenda', label: 'Minha Agenda', icon: Building2 }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
            Agent Chat
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={`gap-2 transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50 dark:hover:bg-blue-950'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-blue-50 dark:hover:bg-blue-950 transition-all"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-blue-600" />
            ) : (
              <Moon className="w-5 h-5 text-blue-600" />
            )}
          </Button>
          
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <Avatar className="w-9 h-9 border-2 border-blue-500">
              <AvatarImage src={user?.avatar} alt={user?.name || 'Usuário'} />
              <AvatarFallback className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'U'}
              </AvatarFallback>
            </Avatar>
            <span className="hidden sm:block text-sm font-medium">{user?.name || 'Usuário'}</span>
          </div>
        </div>
      </div>

      <nav className="md:hidden border-t border-border">
        <div className="container mx-auto px-4 flex justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className="flex-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full gap-1 flex-col h-auto py-2 ${
                    isActive 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : 'text-muted-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
};

export default Header;