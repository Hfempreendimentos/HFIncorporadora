import React from 'react';
import { ArrowRight, Construction, Calendar, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OngoingWorksSection = () => {
  const navigate = useNavigate();

  const handleViewWorks = () => {
    navigate('/obras-em-andamento');
  };

  return (
    <section 
      className="py-24 relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://i.ibb.co/Rp5Fdpmm/Background-nova-sess-o-correta.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="text-[#26bbcc] font-semibold mb-4 uppercase tracking-wider text-sm">
              Acompanhe nosso progresso
            </div>
            
            <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8">
              Obras em Andamento
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              Conheça os empreendimentos que estão sendo construídos com nossa metodologia 
              comprovada. Cada obra segue rigorosamente nossos padrões de qualidade, 
              cronograma e transparência.
            </p>
          </div>

          {/* Right - Card and Button */}
          <div className="flex flex-col items-center space-y-8">
            {/* Single Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 group text-center w-64">
              <div className="text-white mb-4 flex justify-center group-hover:scale-110 transition-transform">
                <Construction size={32} />
              </div>
              <div className="text-white font-semibold text-lg">
                Projetos sendo executados
              </div>
            </div>
            
            {/* Button */}
            <button 
              onClick={handleViewWorks}
              className="bg-[#005287] text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-[#004670] transition-all duration-200 flex items-center gap-3 group shadow-xl hover:shadow-2xl w-64"
            >
              VER OBRAS
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OngoingWorksSection;