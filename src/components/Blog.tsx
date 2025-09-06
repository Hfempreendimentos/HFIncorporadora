import React from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop",
      title: "Como escolher o apartamento ideal para investimento imobiliário",
      excerpt: "Dicas essenciais para fazer a escolha certa na hora de investir em imóveis.",
      author: "EngiCore",
      date: "15 Jan 2024",
      category: "Investimento"
    },
    {
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=250&fit=crop",
      title: "Tendências do mercado imobiliário para 2024",
      excerpt: "Análise completa das principais tendências que vão movimentar o setor.",
      author: "HF Empreendimentos",
      date: "10 Jan 2024", 
      category: "Mercado"
    },
    {
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop",
      title: "Vantagens de morar em condomínios fechados",
      excerpt: "Descubra os benefícios de escolher um condomínio para sua família.",
      author: "HF Empreendimentos",
      date: "05 Jan 2024",
      category: "Lifestyle"
    }
  ];

  return (
    <section className="py-24 bg-[#e8eaf0]">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
            Últimas postagens
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight">
            Nosso Blog
          </h2>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#005287] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-poppins font-semibold text-lg text-[#111827] mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-[#4b5563] text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-[#4b5563] mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User size={12} />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </div>
                  </div>
                </div>
                
                <button className="text-[#94181b] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                <button className="text-[#005287] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  LER MAIS
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    )
    )
    }
    </section>
  );
};

export default Blog;