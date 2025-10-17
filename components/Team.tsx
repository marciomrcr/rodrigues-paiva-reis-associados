"use client";

import { Award, BookOpen, Linkedin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import teamData from "../data/team.json";
import { Button } from "./ui/button";

interface TeamMember {
  id: number;
  name: string;
  position: string;
  specialization: string;
  oab: string;
  image: string;
  description: string;
  expertise: string[];
}

// Mapeamento das imagens dos advogados
const teamImageMap: { [key: string]: string } = {
  "Davi Rodrigues": "/team/Davi-Rodrigues.jpg",
  "Jozélia Paiva": "/team/Jozélia-Paiva.jpg",
  "Carla Reis": "/team/Carla-Reis.jpg",
};

export default function Team() {
  const { title, subtitle, members } = teamData;

  const handleContactClick = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="equipe" className="py-20 bg-gray-50">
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

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {(members as TeamMember[]).map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image Section */}
              <div className="relative">
                <div className="aspect-[4/5] relative bg-gray-100 overflow-hidden">
                  <Image
                    src={teamImageMap[member.name] || member.image}
                    alt={`${member.name} - ${member.position} do escritório Rodrigues Paiva Reis & Associados`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={member.id === 1}
                  />
                </div>

                {/* Overlay with social links */}
                <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-3">
                    <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-gold-500 text-navy-900 px-3 py-1 rounded-full text-sm font-bold">
                  {member.position}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-navy-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gold-600 font-semibold mb-1">
                    {member.specialization}
                  </p>
                  <p className="text-sm text-gray-500">{member.oab}</p>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {member.description}
                </p>

                {/* Expertise */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-navy-900 mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-gold-500" />
                    Especialidades
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-navy-50 text-navy-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Button */}
                <Button
                  size="sm"
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white"
                  onClick={handleContactClick}
                >
                  Agendar Consulta
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-navy-600" />
              </div>
              <div className="text-3xl font-bold text-navy-900 mb-2">15+</div>
              <div className="text-sm text-gray-600">
                Anos de Experiência Conjunta
              </div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-navy-900 mb-2">500+</div>
              <div className="text-sm text-gray-600">Casos Atendidos</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚖️</span>
              </div>
              <div className="text-3xl font-bold text-navy-900 mb-2">95%</div>
              <div className="text-sm text-gray-600">Taxa de Sucesso</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <div className="text-3xl font-bold text-navy-900 mb-2">3</div>
              <div className="text-sm text-gray-600">
                Áreas de Especialização
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Conheça Nossa Equipe Pessoalmente
            </h3>
            <p className="text-xl text-navy-200 mb-8 max-w-2xl mx-auto">
              Agende uma consulta gratuita para conhecer melhor nossos
              profissionais e entender como podemos ajudar com seu caso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold-500 hover:bg-gold-600 text-navy-900 px-8"
                onClick={() =>
                  window.open("https://wa.me/5591980924511", "_blank")
                }
              >
                Agendar pelo WhatsApp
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
      </div>
    </section>
  );
}
