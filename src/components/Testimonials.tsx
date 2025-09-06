import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      name: "João Almeida",
      company: "CEO da JAlmeida Construções",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&facepad=2.5",
      content: "Precisávamos expandir nossa fábrica sem parar a operação. A EngiCore entregou exatamente o que foi prometido na primeira conversa: zero atraso e nenhuma surpresa no orçamento.",
      rating: 5
    },
    {
      name: "Maria Santos",
      company: "Diretora de Operações - Indústria ABC",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616c9c6f37a?w=150&h=150&fit=crop&crop=face&facepad=2.5",
      content: "Superaram nossas expectativas! O projeto foi entregue dentro do prazo e orçamento, com qualidade impecável. Finalmente encontramos uma empresa séria no mercado.",
      rating: 5
    },
    {
      name: "Carlos Silva",
      company: "Proprietário - Construtora Silva",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&facepad=2.5",
      content: "A metodologia deles realmente funciona. Tivemos transparência total durante todo o processo e a obra foi concluída sem nenhum problema. Recomendo sem hesitação.",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-[#f3f4f6]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-4">
            Clientes Que Tiveram Suas Obras Sem Complicação
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
              <img 
                src={testimonials[currentTestimonial].avatar}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-[#111827] text-lg">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-[#4b5563] text-sm mb-3">
                  {testimonials[currentTestimonial].company}
                </p>
                <div className="flex space-x-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#26bbcc] fill-current" />
                  ))}
                </div>
              </div>
            </div>
            
            <blockquote className="text-[#4b5563] text-lg leading-relaxed italic">
              "{testimonials[currentTestimonial].content}"
            </blockquote>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#005287] hover:text-[#005287] transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-[#005287]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#005287] hover:text-[#005287] transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;