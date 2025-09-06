import React, { useState } from 'react';
import { X, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

const OngoingProjects = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const ongoingProjects = [
    {
      id: 1,
      image: "https://i.ibb.co/TxVcGm4B/1.jpg"
    },
    {
      id: 2,
      image: "https://i.ibb.co/9k5QWLjy/2.jpg"
    },
    {
      id: 3,
      image: "https://i.ibb.co/gbCrhwVg/3.jpg"
    },
    {
      id: 4,
      image: "https://i.ibb.co/tGc4ww8/4.jpg"
    },
    {
      id: 5,
      image: "https://i.ibb.co/C3fHzDV8/5.jpg"
    },
    {
      id: 6,
      image: "https://i.ibb.co/5XsxG4J2/6.jpg"
    },
    {
      id: 7,
      image: "https://i.ibb.co/svCcxDB9/7.jpg"
    },
    {
      id: 8,
      image: "https://i.ibb.co/wFZ2qZv9/8.jpg"
    },
    {
      id: 9,
      image: "https://i.ibb.co/MDzRPpzY/9.jpg"
    },
    {
      id: 10,
      image: "https://i.ibb.co/HLvGz3v6/10.jpg"
    },
    {
      id: 11,
      image: "https://i.ibb.co/6R8QDDbP/11.jpg"
    },
    {
      id: 12,
      image: "https://i.ibb.co/S4Q4wjBZ/12.jpg"
    }
  ];

  const openModal = (image: string, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % ongoingProjects.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(ongoingProjects[nextIndex].image);
  };

  const prevImage = () => {
    const prevIndex = (currentImageIndex - 1 + ongoingProjects.length) % ongoingProjects.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(ongoingProjects[prevIndex].image);
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#0f1115] py-6">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={goBack}
                className="text-white hover:text-[#005287] transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                <span className="font-semibold">Voltar</span>
              </button>
            </div>
            <img 
              src="https://i.ibb.co/rf5GX3wp/Nova-logo-2.png" 
              alt="EngiCore Logo" 
              className="h-8"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Page Title */}
          <div className="text-center mb-16">
            <div className="text-[#005287] font-semibold mb-4 uppercase tracking-wider text-sm">
              Empreendimentos Atuais
            </div>
            <h1 className="font-poppins font-bold text-3xl md:text-4xl text-[#111827] leading-tight mb-6">
              Obras em Andamento
            </h1>
            <p className="text-[#4b5563] text-lg max-w-2xl mx-auto">
              Acompanhe o progresso dos nossos empreendimentos em construção. 
              Cada projeto segue nossos rigorosos padrões de qualidade e cronograma.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ongoingProjects.map((project, index) => (
              <div 
                key={project.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div 
                  className="relative overflow-hidden cursor-pointer"
                  onClick={() => openModal(project.image, index)}
                >
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#005287] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      EM ANDAMENTO
                    </span>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 z-10 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <img 
              src={selectedImage}
              alt="Projeto em andamento"
              className="max-w-[calc(100vw-3rem)] max-h-[calc(100vh-3rem)] object-contain shadow-2xl"
            />

            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
              {currentImageIndex + 1} / {ongoingProjects.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OngoingProjects;