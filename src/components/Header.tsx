import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      
      // Detect active section
      const sections = ['top', 'sobre', 'empreendimentos', 'obras', 'contato'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'obras') {
      window.location.href = '/obras-em-andamento';
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const menuItems = [
    { label: 'HOME', id: 'top' },
    { label: 'SOBRE', id: 'sobre' },
    { label: 'EMPREENDIMENTOS', id: 'empreendimentos' },
    { label: 'OBRAS', id: 'obras' },
    { label: 'CONTATO', id: 'contato' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center h-[90px]">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/rf5GX3wp/Nova-logo-2.png" 
              alt="HF Empreendimentos Logo" 
              className="h-12 transition-all duration-300"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative text-sm font-poppins font-semibold tracking-wider transition-all duration-200 group ${
                  activeSection === item.id 
                    ? isScrolled ? 'text-[#005287]' : 'text-white'
                    : isScrolled ? 'text-gray-700 hover:text-[#005287]' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#005287] transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'w-full' 
                    : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a 
              href="https://wa.me/5511970592689?text=Olá! Gostaria de saber mais sobre os empreendimentos da HF."
              target="_blank"
              rel="noopener noreferrer"
              className={`border-2 border-[#005287] px-6 py-3 rounded-lg font-poppins font-semibold text-sm tracking-wide hover:bg-[#005287] transition-all duration-200 ${
                isScrolled ? 'text-[#005287] hover:text-white' : 'text-white hover:text-white'
              }`}
            >
              FALE CONOSCO
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden transition-colors ${
              isScrolled ? 'text-gray-700 hover:text-[#005287]' : 'text-white hover:text-white/80'
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
          <div className="container mx-auto px-6 py-6 space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-gray-700 hover:text-[#005287] transition-colors font-poppins font-semibold text-sm tracking-wider py-3 border-l-2 pl-4 ${
                  activeSection === item.id 
                    ? 'border-[#005287] text-[#005287]' 
                    : 'border-transparent hover:border-[#005287]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => {
                window.open('https://wa.me/5511970592689?text=Olá! Gostaria de saber mais sobre os empreendimentos da HF.', '_blank');
                setIsMenuOpen(false);
              }}
              className="w-full mt-6 border-2 border-[#005287] text-[#005287] px-6 py-3 rounded-lg font-poppins font-semibold text-sm tracking-wide hover:bg-[#005287] hover:text-white transition-all duration-200"
            >
              FALE CONOSCO
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;