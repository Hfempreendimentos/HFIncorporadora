import React, { useState } from 'react';
import { Phone, MapPin } from 'lucide-react';

const ContactForm = () => {
  return (
    <section id="contato" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Entre em contato
          </div>
          
          <h3 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-8">
            Será um prazer te atender
          </h3>
          
          <p className="text-[#4b5563] text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Nossa equipe está pronta para ajudá-lo a encontrar o imóvel perfeito. 
            Entre em contato e descubra as melhores oportunidades do mercado.
          </p>
        </div>

        {/* Contact Cards - Centered */}
        <div className="flex justify-center">
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
            <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-[#005287] rounded-lg flex items-center justify-center">
                <Phone size={24} className="text-white" />
              </div>
              <div>
                <div className="font-semibold text-[#111827] text-lg">Telefone</div>
                <div className="text-[#4b5563]">+55 11 97059-2689</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-[#005287] rounded-lg flex items-center justify-center">
                <MapPin size={24} className="text-white" />
              </div>
              <div>
                <div className="font-semibold text-[#111827] text-lg">Endereço</div>
                <div className="text-[#4b5563]">Rua João Carlos de Artur 81<br />Jardim dos Prado, São Paulo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;