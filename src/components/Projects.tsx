import React, { useRef, useState, useEffect } from "react";
import { useInView } from "../hooks/useInView";
import { ExternalLink } from "lucide-react";

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });

  // Estado do modal
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const projects = [
    {
      title: "Global informática",
      description: "Projeto inspirado em lojade técnologias real para estudos.",
      imageUrl:
        "https://cdn.discordapp.com/attachments/1446984839512199229/1450568859172995112/image.png?ex=69430306&is=6941b186&hm=9d93a8bcb6038a2767a95517b777519057824c0436bc1828dae4725b796954aa&",
      link: "https://global-informatica.vercel.app/",
    }
  ];

  return (
    <>
      {/* MODAL DE IMAGEM */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            className="max-w-4xl w-full max-h-[90vh] rounded-lg shadow-2xl"
            alt="Imagem ampliada"
          />
        </div>
      )}

      <section id="projetos" ref={sectionRef} className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2
            className={`text-3xl md:text-4xl font-bold mb-12 text-center transition-all duration-700 ${
              isInView
                ? "opacity-100 transform-none"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-white">Meus</span>
            <span className="text-green-500 ml-2">Projetos</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`bg-gray-900 rounded-xl overflow-hidden shadow-xl transition-all duration-700 hover:shadow-2xl ${
                  isInView
                    ? "opacity-100 transform-none"
                    : "opacity-0 translate-y-20"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="h-48 overflow-hidden cursor-pointer">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    onClick={() => setSelectedImage(project.imageUrl)}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-green-500 hover:text-green-400 transition-colors font-medium"
                  >
                    Visitar Projeto
                    <ExternalLink size={16} className="ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
