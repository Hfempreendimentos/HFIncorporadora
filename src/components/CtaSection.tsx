import React from 'react';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

const CtaSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#0f1115]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Main CTA */}
          <div className="lg:col-span-2">
            <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
              Fale conosco
            </div>
            
            <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8">
              Sua Obra Sem Atraso Ou Estouro de Orçamento
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              Receba uma análise gratuita e um orçamento realista e verdadeiro sobre prazo,
              Sem pegadinhas, só metodologia funcional e transparente.
            </p>
            
            <a 
              href="https://wa.me/5511970592689?text=Olá! Gostaria de agendar uma análise do meu projeto."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#005287] text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-[#004670] transition-all duration-200 flex items-center gap-3 group mb-8 lg:mb-0"
            >
              AGENDAR ANÁLISE DO PROJETO IMEDIATAMENTE
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          {/* Contact Cards */}
          <div className="space-y-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#005287] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">Número de telefone</div>
                  <div className="text-gray-300 text-sm">+55 11 97059-2689</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#005287] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">E-mail</div>
                  <div className="text-gray-300 text-sm">contato@hfempreendimentos.com.br</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#005287] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">Endereço</div>
                  <div className="text-gray-300 text-sm">Rua João Carlos de Artur 81<br />Jardim dos Prado, São Paulo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;