"use client";

import { ArrowRight, Calendar, CheckCircle, Search, Users } from "lucide-react";
import fluxoData from "../data/fluxo.json";
import { Button } from "./ui/button";

interface FluxoStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
  details: string[];
}

const iconMap = {
  Calendar,
  Users,
  Search,
  CheckCircle,
};

export default function FluxoAtendimento() {
  const { title, subtitle, steps, commitment } = fluxoData;

  const handleContactClick = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="fluxo" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            {title}
          </h2>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            {subtitle}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 transform -translate-y-1/2 z-0"></div>

          <div className="grid lg:grid-cols-4 gap-8 relative z-10">
            {(steps as FluxoStep[]).map((step, index) => {
              const IconComponent = iconMap[step.icon as keyof typeof iconMap];

              return (
                <div key={step.id} className="text-center group">
                  {/* Step Number & Icon */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-navy-900 to-navy-700 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-10 h-10 text-gold-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold-500 text-navy-900 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.id}
                    </div>

                    {/* Arrow for mobile */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden flex justify-center mt-4">
                        <ArrowRight className="w-6 h-6 text-gold-500 rotate-90" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-navy-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gold-600 font-semibold text-sm">
                        {step.subtitle}
                      </p>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>

                    {/* Details */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <ul className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="flex items-start space-x-2 text-xs"
                          >
                            <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0"></div>
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Commitment Section */}
        <div className="mt-20 bg-gradient-to-r from-navy-50 to-gray-50 rounded-2xl p-8 md:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6">
              Nosso Compromisso
            </h3>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {commitment}
            </p>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-navy-900 mb-2">
                  Transparência Total
                </h4>
                <p className="text-sm text-gray-600">
                  Informações claras sobre custos e prazos desde o início
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-navy-900 mb-2">
                  Atendimento Humanizado
                </h4>
                <p className="text-sm text-gray-600">
                  Tratamento personalizado e respeitoso em todas as interações
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">⚖️</span>
                </div>
                <h4 className="font-semibold text-navy-900 mb-2">
                  Resultados Efetivos
                </h4>
                <p className="text-sm text-gray-600">
                  Estratégias comprovadas para alcançar os melhores resultados
                </p>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleContactClick}
              className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 text-lg group"
            >
              Iniciar Meu Processo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">📱</span>
              </div>
              <div>
                <h4 className="font-bold text-green-900">
                  Atendimento Imediato
                </h4>
                <p className="text-green-700 text-sm">
                  WhatsApp disponível 24h
                </p>
              </div>
            </div>
            <p className="text-green-800 mb-4">
              Para casos urgentes ou dúvidas rápidas, fale conosco pelo
              WhatsApp.
            </p>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white w-full"
              onClick={() =>
                window.open("https://wa.me/5591980924511", "_blank")
              }
            >
              Conversar no WhatsApp
            </Button>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900">Consulta Presencial</h4>
                <p className="text-blue-700 text-sm">
                  Agendamento por telefone
                </p>
              </div>
            </div>
            <p className="text-blue-800 mb-4">
              Prefere conversar pessoalmente? Agende uma consulta em nosso
              escritório.
            </p>
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white w-full"
              onClick={() => window.open("tel:+5591981753359", "_blank")}
            >
              Agendar Consulta
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
