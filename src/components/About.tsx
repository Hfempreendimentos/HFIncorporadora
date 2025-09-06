import React from 'react';
import { ArrowRight, Award, Users, Building } from 'lucide-react';

const About = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
              Sobre a HF Empreendimentos
            </div>
            
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-8">
              Há 20 anos atuando no mercado imobiliário
            </h2>
            
            <div className="space-y-6 text-[#4b5563] leading-relaxed mb-8">
              <p>
                A HF Empreendimentos é uma das principais incorporadoras do mercado brasileiro, 
                reconhecida pela qualidade de seus empreendimentos e pela solidez de seus projetos.
              </p>
              
              <p>
                Nossa trajetória é marcada pela entrega de empreendimentos que transformam 
                paisagens urbanas e criam valor para nossos clientes e investidores.
              </p>
            </div>

            <div className="flex items-start space-x-4 mb-8">
              <Award className="text-[#005287] mt-1" size={20} />
              <div>
                <h4 className="font-semibold text-[#111827] mb-2">Qualidade Reconhecida</h4>
                <p className="text-[#4b5563] text-sm">
                  Empreendimentos certificados e premiados, seguindo os mais altos padrões de qualidade e sustentabilidade.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 mb-10">
              <Building className="text-[#005287] mt-1" size={20} />
              <div>
                <h4 className="font-semibold text-[#111827] mb-2">Portfólio Diversificado</h4>
                <p className="text-[#4b5563] text-sm">
                  Apartamentos residenciais, empreendimentos comerciais e loteamentos em localizações estratégicas.
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => scrollToSection('empreendimentos')}
              className="border-2 border-[#005287] text-[#005287] px-8 py-4 rounded-lg font-semibold hover:bg-[#005287] hover:text-white transition-all duration-200 flex items-center gap-2 group"
            >
              CONHEÇA NOSSOS EMPREENDIMENTOS
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img 
              src="https://i.ibb.co/20hrc1JS/dezenas.png" 
              alt="Equipe EngiCore" 
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;