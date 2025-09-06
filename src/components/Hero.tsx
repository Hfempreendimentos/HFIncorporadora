import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="top"
      className="relative min-h-screen flex items-center pt-[90px]"
      style={{
        backgroundImage: 'url(https://i.ibb.co/WWJHDRvW/Banner-sess-o-1.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1115]/75 to-[#0f1115]/45"></div>
      
      {/* Content */}
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="max-w-3xl pt-8">
          {/* Badge */}
          <div className="inline-block mb-8">
            <span className="bg-[#005287]/20 backdrop-blur-md text-white border border-[#005287]/30 rounded-full px-4 py-2 md:px-6 md:py-3 font-semibold text-xs md:text-sm uppercase tracking-wide md:tracking-wider shadow-lg">
              HF Empreendimentos
            </span>
          </div>

          <h1 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            <span className="text-white">Venha conhecer nossos</span>
            <span className="block text-white">empreendimentos</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-12 max-w-2xl">
            Há mais de 20 anos construindo sonhos e transformando vidas com empreendimentos de alto padrão.
          </p>
          
          {/* CTA Button */}
          <div className="mb-16">
            <a 
              onClick={() => scrollToSection('empreendimentos')}
              className="inline-flex bg-[#005287] text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-[#004670] transition-all duration-200 items-center gap-3 group"
            >
              CONHECER EMPREENDIMENTOS
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Button */}
      <button 
        onClick={() => scrollToSection('sobre')}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white hover:text-gray-300 transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;