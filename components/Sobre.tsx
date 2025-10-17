"use client";

import { CheckCircle, Heart, Shield, Users } from "lucide-react";
import Image from "next/image";
import sobreData from "../data/sobre.json";

interface Highlight {
  icon: string;
  title: string;
  description: string;
}

const iconMap = {
  Shield,
  Heart,
  Users,
  CheckCircle,
};

export default function Sobre() {
  const { title, subtitle, description, highlights, mainText, mission } =
    sobreData;

  return (
    <section id="sobre" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            {title}
          </h2>
          <p className="text-xl text-gold-600 font-semibold mb-6">{subtitle}</p>
          <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="prose prose-lg">
              <p className="text-gray-700 leading-relaxed text-lg">
                {description}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-6">
              {highlights.map((highlight: Highlight, index: number) => {
                const IconComponent =
                  iconMap[highlight.icon as keyof typeof iconMap];
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-gold-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900 mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-gray-600">{highlight.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Image and Stats */}
          <div className="space-y-8">
            {/* Main Image */}
            <div className="relative">
              <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200">
                <Image
                  src="/images/sobre.jpg"
                  alt="Profissionais do escritório Rodrigues Paiva Reis & Associados em reunião de negócios, demonstrando confiança e profissionalismo"
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
                {/* Overlay sutil para melhor contraste */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/20 via-transparent to-transparent"></div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border-t-4 border-gold-500">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-navy-900">15+</div>
                    <div className="text-sm text-gray-600">Anos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-navy-900">500+</div>
                    <div className="text-sm text-gray-600">Clientes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">
                Nossa Abordagem
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">{mainText}</p>

              {/* Mission */}
              <div className="bg-navy-50 p-6 rounded-lg border-l-4 border-gold-500">
                <h4 className="text-lg font-semibold text-navy-900 mb-3">
                  Nossa Missão
                </h4>
                <p className="text-gray-700 italic">&ldquo;{mission}&rdquo;</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Key Features */}
              <div className="space-y-4">
                {[
                  "Atendimento personalizado e humanizado",
                  "Transparência em todas as etapas",
                  "Resultados comprovados e efetivos",
                  "Compromisso com a ética profissional",
                  "Acompanhamento até a conclusão do caso",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Contact CTA */}
              <div className="pt-6">
                <div className="bg-gradient-to-r from-navy-900 to-navy-800 p-6 rounded-lg text-white">
                  <h4 className="text-lg font-semibold mb-2">
                    Pronto para começar?
                  </h4>
                  <p className="text-navy-200 mb-4">
                    Entre em contato conosco para uma consulta inicial gratuita.
                  </p>
                  <button
                    onClick={() => {
                      const element = document.querySelector("#contato");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="bg-gold-500 hover:bg-gold-600 text-navy-900 px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Falar Conosco
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
