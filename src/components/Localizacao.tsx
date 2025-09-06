import React from 'react';
import { MapPin } from 'lucide-react';

const Localizacao = () => {
  const locations = [
    {
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
      title: "Le Jardin",
      location: "Vila Madalena"
    },
    {
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop", 
      title: "Reserva Vista Verde",
      location: "Morumbi"
    },
    {
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=300&h=200&fit=crop",
      title: "Villa Floratta",
      location: "Jardins"
    },
    {
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=300&h=200&fit=crop",
      title: "Morada Residencial",
      location: "Alto de Pinheiros"
    },
    {
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop",
      title: "Morada dos Pássaros",
      location: "Alphaville"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="mb-16">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Disponível para
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight">
            Localização
          </h2>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {locations.map((location, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img 
                  src={location.image}
                  alt={location.title}
                  className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <h3 className="font-semibold text-[#111827] text-sm mb-1">
                {location.title}
              </h3>
              
              <div className="flex items-center text-[#4b5563] text-xs">
                <MapPin size={12} className="mr-1 text-[#005287]" />
                {location.location}
              </div>
            </div>
          ))}
        </div>

        {/* Logo */}
        <div className="flex justify-end mt-12">
          <div className="text-[#005287] font-bold text-2xl">
            HF EMPREENDIMENTOS
          </div>
        </div>
      </div>
    </section>
  );
};

export default Localizacao;