import React from 'react';
import { Building, Home, TreePine, Briefcase, Users, MapPin } from 'lucide-react';

const Segmentos = () => {
  const segments = [
    {
      icon: <Building size={32} />,
      title: 'Apartamentos',
      description: 'Residenciais modernos com acabamento de alto padrão'
    },
    {
      icon: <Home size={32} />,
      title: 'Casas em Condomínio',
      description: 'Condomínios fechados com segurança e lazer completo'
    },
    {
      icon: <TreePine size={32} />,
      title: 'Casa na Praia',
      description: 'Imóveis em localizações privilegiadas no litoral'
    },
    {
      icon: <Briefcase size={32} />,
      title: 'Terrenos',
      description: 'Lotes residenciais e comerciais em regiões valorizadas'
    },
    {
      icon: <Users size={32} />,
      title: 'Salas Comerciais',
      description: 'Espaços corporativos em centros empresariais'
    },
    {
      icon: <MapPin size={32} />,
      title: 'Galpões',
      description: 'Espaços industriais e logísticos estratégicos'
    }
  ];

  return (
    <section className="py-24 bg-[#f8f9fa]">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Disponível para
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight">
            Compra ou Aluguel
          </h2>
        </div>

        {/* Segments Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className="text-[#005287] mb-4 flex justify-center group-hover:scale-110 transition-transform">
                {segment.icon}
              </div>
              
              <h3 className="font-semibold text-[#111827] text-sm mb-2">
                {segment.title}
              </h3>
              
              <p className="text-[#4b5563] text-xs leading-relaxed">
                {segment.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Segmentos;