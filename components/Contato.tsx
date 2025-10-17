"use client";

import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Shield,
  Star,
} from "lucide-react";
import contatoData from "../data/contato.json";
import { Button } from "./ui/button";

interface ContactInfo {
  type: string;
  icon: string;
  label: string;
  value: string;
  link: string;
  description: string;
}

const iconMap = {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Shield,
};

export default function Contato() {
  const {
    title,
    subtitle,
    description,
    mainMessage,
    contacts,
    office,
    emergencyContact,
  } = contatoData;

  const handleContactClick = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <section
      id="contato"
      className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/10 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-navy-200 mb-6 max-w-3xl mx-auto">
            {subtitle}
          </p>
          <div className="w-24 h-1 bg-gold-500 mx-auto mb-8"></div>

          {/* Main Message */}
          <div className="bg-gold-500/10 border border-gold-500/30 rounded-2xl p-6 max-w-4xl mx-auto">
            <Quote className="w-12 h-12 text-gold-400 mx-auto mb-4" />
            <blockquote className="text-2xl md:text-3xl font-bold text-gold-400 italic">
              {mainMessage}
            </blockquote>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Fale Conosco</h3>
              <p className="text-navy-200 mb-8 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {(contacts as ContactInfo[]).map((contact, index) => {
                const IconComponent =
                  iconMap[contact.icon as keyof typeof iconMap];

                return (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-all duration-300 group cursor-pointer"
                    onClick={() => handleContactClick(contact.link)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComponent className="w-7 h-7 text-navy-900" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white mb-1">
                          {contact.label}
                        </h4>
                        <p className="text-gold-400 text-xl font-semibold mb-1">
                          {contact.value}
                        </p>
                        <p className="text-navy-200 text-sm">
                          {contact.description}
                        </p>
                      </div>
                      <div className="text-gold-400 group-hover:translate-x-1 transition-transform">
                        →
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Emergency Contact */}
            {emergencyContact.available && (
              <div className="bg-red-500/20 border border-red-400/50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                  <h4 className="text-lg font-bold text-white">
                    Atendimento de Emergência
                  </h4>
                </div>
                <p className="text-red-100 mb-2">
                  {emergencyContact.description}
                </p>
                <p className="text-red-200 text-sm">{emergencyContact.hours}</p>
              </div>
            )}
          </div>

          {/* Office Info & Quick Actions */}
          <div className="space-y-8">
            {/* Office Information */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Nosso Escritório</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-gold-400 mt-1" />
                  <div>
                    <p className="text-white font-medium">{office.address}</p>
                    <p className="text-navy-200">{office.city}</p>
                    <p className="text-navy-200">{office.cep}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-gold-400 mt-1" />
                  <div className="space-y-1">
                    <p className="text-white font-medium">
                      Horário de Funcionamento
                    </p>
                    <p className="text-navy-200 text-sm">
                      {office.businessHours.weekdays}
                    </p>
                    <p className="text-navy-200 text-sm">
                      {office.businessHours.saturday}
                    </p>
                    <p className="text-navy-200 text-sm">
                      {office.businessHours.sunday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-navy-700 rounded-lg p-8 text-center">
                <MapPin className="w-12 h-12 text-gold-400 mx-auto mb-2" />
                <p className="text-navy-200">Mapa da Localização</p>
                <p className="text-navy-300 text-sm mt-1">
                  Clique para abrir no Google Maps
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Ações Rápidas</h3>

              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg group"
                onClick={() =>
                  handleContactClick("https://wa.me/5591980924511")
                }
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                Iniciar Conversa no WhatsApp
                <span className="ml-auto group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full border-white text-white hover:bg-white hover:text-navy-900 py-4 text-lg group"
                onClick={() => handleContactClick("tel:+5591981753359")}
              >
                <Phone className="w-6 h-6 mr-3" />
                Ligar Agora
                <span className="ml-auto group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white py-4 text-lg group"
                onClick={() =>
                  handleContactClick(
                    "https://instagram.com/paivarodriguesereis"
                  )
                }
              >
                <Instagram className="w-6 h-6 mr-3" />
                Seguir no Instagram
                <span className="ml-auto group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="bg-white/5 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-gold-400" />
                Garantias de Atendimento
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-navy-200 text-sm">
                    Resposta em até 2 horas úteis
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-navy-200 text-sm">
                    Primeira consulta gratuita
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-navy-200 text-sm">
                    Atendimento personalizado
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-navy-200 text-sm">
                    Sigilo profissional absoluto
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8">
          <Star className="w-16 h-16 text-gold-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">
            Pronto para Resolver Seu Caso?
          </h3>
          <p className="text-navy-200 mb-6 max-w-2xl mx-auto">
            Nossa equipe está pronta para oferecer o suporte jurídico que você
            precisa. Entre em contato agora e dê o primeiro passo rumo à
            solução.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-4 text-lg font-bold"
              onClick={() => handleContactClick("https://wa.me/5591980924511")}
            >
              Começar Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-navy-900 px-8 py-4 text-lg"
              onClick={() => {
                const element = document.querySelector("#sobre");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Saber Mais
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
