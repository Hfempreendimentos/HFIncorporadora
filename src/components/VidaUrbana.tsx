import React from 'react';
import { ArrowRight, Factory, Building2, GraduationCap } from 'lucide-react';

const VidaUrbana = () => {
  const services = [
    {
      icon: <Factory size={32} />,
      title: "Projetos Industriais",
      description: "Executamos e adequamos indústrias com padrão internacional, normas rigorosas de segurança com normas técnicas e prazos que respeitam sua emergência operacional."
    },
    {
      icon: <Building2 size={32} />,
      title: "Engenharia Civil",
      description: "Residencial e comercial com entregas para você investir no mercado e empresas no cronograma, sem retrabalho, sem pessoas tomara de obra que não terminam."
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Consultoria Técnica",
      description: "Diagnósticos que encontram problemas antes mesmo que você perceba que existiu para obras travadas, adequações obrigatórias e melhorias que realmente valem o investimento."
    }
  ];

  return (
    <section 
      className="py-24 relative"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 82, 135, 0.9), rgba(0, 82, 135, 0.9)), url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=600&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-white/80 font-semibold mb-4 uppercase tracking-wider text-sm">
            SERVIÇOS
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white leading-tight mb-6">
            Onde Nossa Metodologia Garante Resultados
          </h2>
          <p className="text-white/90 text-lg max-w-3xl mx-auto">
            Do planejamento inicial à entrega final, nossa abordagem elimina os problemas mais 
            comuns que atrasam obras e dilapidaram custos em projetos civis, industriais e residenciais.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="text-white mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-white/90 leading-relaxed mb-6">
                {service.description}
              </p>
              
              <button className="text-white font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all border-b border-white/30 pb-1">
              <a 
                href="https://wa.me/5511970592689?text=Olá! Gostaria de analisar meu projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all border-b border-white/30 pb-1"
              >
                ANALISAR MEU PROJETO
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    )
    )
    }
    </section>
  );
};

export default VidaUrbana;