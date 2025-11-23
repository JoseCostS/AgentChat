import React from 'react';
import { MessageSquare, Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">Agent Chat</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Agende serviços de forma rápida e prática com as melhores empresas da sua região.
            </p>
          </div>


        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Agent Chat. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;