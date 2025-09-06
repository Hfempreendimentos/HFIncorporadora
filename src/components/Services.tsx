import React from 'react';
import { ArrowRight } from 'lucide-react';

const Services = () => {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const developments = [
    {
      image: "https://i.ibb.co/CkS8VFK/1.png",
      title: "Condomínio Daruma",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/9HydYMMQ/2.png", 
      title: "Edifício Golden Garden",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/365KBG6/3.png",
      title: "Edifício Port au Prince",
      status: "Entregue", 
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/YThmrqJ5/4.png",
      title: "Edificio Kowarick",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/N2kyhvXW/5.png",
      title: "Edifício Maison Bouganville",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/Z1gFkhmS/6.png",
      title: "Condomínio Micheli",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/nNLmb7Fx/7.png",
      title: "Edifício Port au Prince",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/n8R5jVQy/8-1.png",
      title: "Edifício Todinca",
      status: "Entregue",
      badge: "ENTREGUE"
    },
    {
      image: "https://i.ibb.co/1GsPS5gm/10.png",
      title: "Edifício Veneza",
      status: "Entregue",
      badge: "ENTREGUE"
    }
  ];


  return (
    <section id="empreendimentos" className="py-24 bg-[#f8f9fa]">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Conheça nossos
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-6">
            Empreendimentos
          </h2>
          <p className="text-[#4b5563] max-w-2xl mx-auto">
            Projetos únicos que combinam localização privilegiada, arquitetura moderna 
            e acabamentos de alto padrão para oferecer o melhor em qualidade de vida.
          </p>
        </div>

        {/* Developments Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {developments.map((dev, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={dev.image}
                  alt={dev.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#005287] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {dev.badge}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-7">
                <h3 className="font-poppins font-semibold text-xl text-[#111827] mb-2">
                  {dev.title}
                </h3>
                
                <div className="flex justify-end">
                  <button 
                    onClick={() => scrollToSection('contato')}
                    className="text-[#005287] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Ver mais
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://wa.me/5511970592689?text=Olá! Gostaria de saber mais sobre os empreendimentos da HF."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-[#005287] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#004670] transition-all duration-200 items-center gap-2 group"
          >
            FALE CONOSCO
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;