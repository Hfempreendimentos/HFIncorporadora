import React from 'react';
import { Shield, Clock, Award, Users, CheckCircle, TrendingUp } from 'lucide-react';

const ProjectAnalysis = () => {
  const benefits = [
    {
      icon: <Shield size={24} />,
      title: "Segurança Jurídica",
      description: "Todos os documentos e licenças em conformidade com a legislação vigente."
    },
    {
      icon: <Clock size={24} />,
      title: "Prazos Cumpridos",
      description: "Cronograma realista e metodologia comprovada para entregas pontuais."
    },
    {
      icon: <Award size={24} />,
      title: "Qualidade Garantida",
      description: "Materiais premium e acabamentos de alto padrão em todos os projetos."
    },
    {
      icon: <Users size={24} />,
      title: "Equipe Especializada",
      description: "Profissionais experientes dedicados exclusivamente ao seu projeto."
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Transparência Total",
      description: "Relatórios periódicos e comunicação clara sobre o andamento da obra."
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Valorização Garantida",
      description: "Empreendimentos em localizações estratégicas com potencial de valorização."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
              Nossos Benefícios
            </div>
            
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-8">
              Por Que Escolher Nossos Empreendimentos
            </h2>
            
            <p className="text-[#4b5563] text-lg leading-relaxed mb-10">
              Nossos empreendimentos oferecem qualidade superior, localização privilegiada 
              e os melhores benefícios para você e sua família.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-[#005287] to-[#004670] rounded-xl p-6 text-white hover:from-[#004670] hover:to-[#003a5a] transition-all duration-300 group cursor-pointer shadow-lg"
                >
                  <div className="text-white mb-4 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img 
              src="https://i.ibb.co/JRZK9SW3/nova-imagem-mulher.png" 
              alt="Benefícios dos Empreendimentos" 
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectAnalysis;