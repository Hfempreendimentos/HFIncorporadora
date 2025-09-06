import React from 'react';
import { Calendar, MessageSquare, CheckCircle, Users, Shield, DollarSign } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <Calendar size={24} />,
      title: "Cronograma Realista",
      description: "Levantamento completo antes de dar prazos, eliminando estimativas otimistas que atrasam."
    },
    {
      icon: <MessageSquare size={24} />,
      title: "Comunicação Transparente", 
      description: "Relatórios semanais simples mostram o andamento real, sem esconder problemas."
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Aprovação Garantida",
      description: "Conhecemos cada exigência técnica, evitando rejeições que param o projeto da sua obra."
    },
    {
      icon: <DollarSign size={24} />,
      title: "Orçamento Protegido",
      description: "Todos os custos mapeados no planejamento, eliminando os 'não estava previsto' no projeto."
    },
    {
      icon: <Users size={24} />,
      title: "Equipe Dedicada",
      description: "Profissionais específicos do início ao fim, sem rodízio que gera perda de contexto."
    },
    {
      icon: <Shield size={24} />,
      title: "Metodologia Testada",
      description: "Protocolos padronizados para cada obra eliminam improvisações que criam retrabalho."
    }
  ];

  return (
    <section className="pt-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Por que escolher a gente
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight max-w-4xl mx-auto">
            Por Que Nossos Clientes Não Enfrentam Problemas Comuns em Obras
          </h2>
        </div>

        {/* Desktop Layout - Central Image with Benefits Around */}
        <div className="hidden lg:block relative">
          <div className="flex justify-center">
            {/* Central Image */}
            <div className="relative z-10">
              <img 
                src="https://i.ibb.co/350n9kJb/imagem-sess-o-por-que-escolher-a-gente.png"
                alt="Profissional de construção" 
                className="max-w-sm h-auto"
              />
            </div>
          </div>

          {/* Benefits positioned around the image */}
          <div className="absolute inset-0 flex items-center justify-between">
            {/* Left Side Benefits */}
            <div className="flex flex-col justify-center space-y-16 w-80">
              {/* Cronograma Realista - Top Left */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-start space-x-4 text-right">
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[0].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[0].description}
                    </p>
                  </div>
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[0].icon}
                  </div>
                </div>
              </div>

              {/* Comunicação Transparente - Middle Left */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-start space-x-4 text-right">
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[1].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[1].description}
                    </p>
                  </div>
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[1].icon}
                  </div>
                </div>
              </div>

              {/* Aprovação Garantida - Bottom Left */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-start space-x-4 text-right">
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[2].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[2].description}
                    </p>
                  </div>
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[2].icon}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Benefits */}
            <div className="flex flex-col justify-center space-y-16 w-80">
              {/* Orçamento Protegido - Top Right */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-start space-x-4">
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[3].icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[3].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[3].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Equipe Dedicada - Middle Right */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-start space-x-4">
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[4].icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[4].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[4].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Metodologia Testada - Bottom Right */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-start space-x-4">
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefits[5].icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefits[5].title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefits[5].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden">
          {/* Central Image */}
          <div className="flex justify-center mb-12 px-4">
            <img 
              src="https://i.ibb.co/350n9kJb/imagem-sess-o-por-que-escolher-a-gente.png"
              alt="Profissional de construção" 
              className="w-full max-w-xs h-auto object-contain"
            />
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-[#94181b] flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-poppins font-semibold text-lg text-[#111827] mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-[#4b5563] text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;