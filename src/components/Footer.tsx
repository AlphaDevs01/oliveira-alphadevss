import React from 'react';
import { Code, MessageCircle, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 flex items-center">
            <Code className="text-green-500 mr-2" size={24} />
            <span className="text-xl font-bold text-white">Davi Oliveira</span>
          </div>
          
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a 
              href="https://wa.me/5528999628757?text=Ol%C3%A1%20Davi%21%20Quero%20transformar%20meu%20projeto%20em%20realidade%21" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-500 transition-colors"
              aria-label="Whatsapp"
            >
              <MessageCircle size={22} />
            </a>
            <a 
              href="mailto:ooliveirasdev@gmail.com" 
              className="text-gray-400 hover:text-green-500 transition-colors"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
          </div>
          
          <div className="text-gray-400 text-sm">
            &copy; {currentYear} Davi Oliveira. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};