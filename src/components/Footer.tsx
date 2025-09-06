import React from 'react';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0f1115] border-t border-gray-800">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Main Footer */}
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <img 
              src="https://i.ibb.co/rf5GX3wp/Nova-logo-2.png"
              alt="HF Empreendimentos Logo" 
              className="h-10 mb-6"
            />
            <p className="text-gray-400 leading-relaxed mb-6">
              Há mais de 20 anos construindo sonhos e transformando vidas com 
              empreendimentos de alto padrão e qualidade reconhecida no mercado.
            </p>
            <div>
              <a href="https://www.instagram.com/hfincorporadora" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#94181b] transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navegação</h4>
            <nav className="space-y-4">
              <button 
                onClick={() => scrollToSection('top')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('empreendimentos')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Empreendimentos
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Contato
              </button>
            </nav>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={16} className="text-[#94181b]" />
                <div>
                  <div className="text-sm">+55 11 97059-2689</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={16} className="text-[#94181b] mt-0.5" />
                <div>
                  <div className="text-sm">Rua João Carlos de Artur 81<br />Jardim dos Prado, São Paulo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2024 HF Empreendimentos. Todos os direitos reservados.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;