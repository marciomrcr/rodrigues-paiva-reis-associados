"use client";

import {
  Building,
  CheckCircle,
  ChevronRight,
  Home,
  Shield,
} from "lucide-react";
import Image from "next/image";
import civilData from "../data/servicos-civil.json";
import previdenciarioData from "../data/servicos-previdenciario.json";
import tributarioData from "../data/servicos-tributario.json";
import { Button } from "./ui/button";

interface ServiceData {
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  services: Array<{
    name: string;
    description: string;
  }>;
  specialties: string[];
}

const iconMap = {
  Shield,
  Home,
  Building,
};

const imageMap = {
  "Direito Previdenciário": "/images/direito-previdenciario.jpg",
  "Direito Civil": "/images/direito-civil.jpg",
  "Direito Tributário e Empresarial": "/images/direito-tributario.jpg",
};

export default function Servicos() {
  const services = [
    previdenciarioData as ServiceData,
    civilData as ServiceData,
    tributarioData as ServiceData,
  ];

  const handleContactClick = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Oferecemos serviços especializados nas principais áreas do direito,
            com foco em resultados e atendimento personalizado para cada
            cliente.
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  !isEven ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={`space-y-6 ${!isEven ? "lg:col-start-2" : ""}`}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-navy-900 rounded-xl flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-navy-900">
                        {service.title}
                      </h3>
                      <p className="text-lg text-gold-600 font-semibold">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 text-lg leading-relaxed">
                    {service.description}
                  </p>

                  {/* Main Services */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-navy-900 mb-4">
                      Principais Serviços:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.services.slice(0, 6).map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="font-medium text-gray-900">
                              {item.name}
                            </span>
                            <p className="text-sm text-gray-600 mt-1">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specialties */}
                  {service.specialties && service.specialties.length > 0 && (
                    <div className="border-l-4 border-gold-500 pl-6">
                      <h4 className="text-lg font-semibold text-navy-900 mb-3">
                        Especialidades:
                      </h4>
                      <div className="space-y-2">
                        {service.specialties.map((specialty, idx) => (
                          <div
                            key={idx}
                            className="flex items-center space-x-2"
                          >
                            <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                            <span className="text-gray-700">{specialty}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button
                    size="lg"
                    onClick={handleContactClick}
                    className="bg-navy-900 hover:bg-navy-800 text-white px-8 group"
                  >
                    Consultar Especialista
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Image/Visual */}
                <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="relative">
                    <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-lg">
                      {imageMap[service.title as keyof typeof imageMap] ? (
                        <Image
                          src={imageMap[service.title as keyof typeof imageMap]}
                          alt={`${service.title} - ${service.subtitle}`}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="aspect-[4/3] bg-gradient-to-br from-navy-100 to-navy-200 rounded-2xl flex items-center justify-center">
                          <IconComponent className="w-24 h-24 text-navy-400" />
                        </div>
                      )}
                      {/* Overlay para melhor contraste */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 via-transparent to-transparent"></div>
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -top-4 -right-4 bg-gold-500 text-navy-900 px-4 py-2 rounded-full font-bold shadow-lg">
                      Especialista
                    </div>

                    {/* Stats Card */}
                    <div className="absolute -bottom-6 left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-navy-900">
                          95%
                        </div>
                        <div className="text-sm text-gray-600">Sucesso</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Não encontrou o serviço que precisa?
          </h3>
          <p className="text-xl text-navy-200 mb-8 max-w-2xl mx-auto">
            Nossa equipe está preparada para atender diversas demandas
            jurídicas. Entre em contato conosco para uma consulta personalizada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 px-8"
              onClick={() =>
                window.open("https://wa.me/5591980924511", "_blank")
              }
            >
              WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-navy-900 px-8"
              onClick={() => window.open("tel:+5591981753359", "_blank")}
            >
              Ligar Agora
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
