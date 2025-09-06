import React from 'react';
import { Building, Award, Shield, Zap, ChevronRight } from 'lucide-react';

const TrustedBy = () => {
  const partners = [
    {
      icon: <Building size={32} />,
      title: "CONSTRUTIVA",
      description: "Obras Residenciais"
    },
    {
      icon: <Award size={32} />,
      title: "QUALIDADE",
      description: "Certificações"
    },
    {
      icon: <Shield size={32} />,
      title: "SEGURANÇA",
      description: "Normas Técnicas"
    },
    {
      icon: <Zap size={32} />,
      title: "AGILIDADE",
      description: "Prazos Cumpridos"
    }
  ];

  return (
    <section className="py-16 bg-[#f3f4f6]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Nossos Clientes
          </div>
          <h2 className="font-poppins font-bold text-2xl md:text-3xl text-[#111827]">
            Quem Já Confia na Nossa Metodologia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-[#005287] to-[#004670] rounded-2xl p-8 text-center hover:from-[#004670] hover:to-[#003a5a] transition-all duration-300 group cursor-pointer shadow-lg"
            >
              <div className="text-white mb-4 flex justify-center group-hover:scale-110 transition-transform">
                {partner.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">
                {partner.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {partner.description}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Arrow */}
        <div className="flex justify-center mt-8">
          <button className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#005287] hover:text-[#005287] transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;