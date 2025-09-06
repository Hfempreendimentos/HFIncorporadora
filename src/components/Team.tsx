import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: "Ricardo Monteiro",
      role: "Engenheiro Civil",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop&crop=face&facepad=3",
      phone: "(11) 99999-9999",
      whatsapp: "(11) 99999-9999"
    },
    {
      name: "Fernanda Albuquerque", 
      role: "Engenheira de Produção",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&crop=face&facepad=3",
      phone: "(11) 99999-8888",
      whatsapp: "(11) 99999-8888"
    },
    {
      name: "Leonardo Vasconcelos",
      role: "Gerente de Projetos", 
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face&facepad=3",
      phone: "(11) 99999-7777",
      whatsapp: "(11) 99999-7777"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <div className="text-[#94181b] font-semibold mb-4 uppercase tracking-wider text-sm">
            Nossa Equipe
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight">
            Quem Cuida do Seu Projeto
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-poppins font-semibold text-xl text-[#111827] mb-2">
                  {member.name}
                </h3>
                <p className="text-[#4b5563] mb-4">
                  {member.role}
                </p>
                
                {/* Contact Buttons */}
                <div className="flex space-x-3">
                  <a 
                    href="tel:+5511970592689"
                    className="flex-1 bg-[#005287] text-white py-3 px-4 rounded-lg hover:bg-[#004670] transition-colors flex items-center justify-center gap-2 group"
                  >
                    <Phone size={16} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold">Ligar</span>
                  </a>
                  <a 
                    href="https://wa.me/5511970592689?text=Olá! Gostaria de saber mais sobre os empreendimentos da HF."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#26bbcc] text-white py-3 px-4 rounded-lg hover:bg-[#14b8a6] transition-colors flex items-center justify-center gap-2 group"
                  >
                    <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;