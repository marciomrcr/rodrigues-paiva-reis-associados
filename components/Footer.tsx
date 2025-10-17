"use client";

import {
  ArrowUp,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";

const navigation = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Equipe", href: "#equipe" },
  { label: "Como Funciona", href: "#fluxo" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const services = [
  "Direito Previdenciário",
  "Regularização Fundiária",
  "Direito Civil",
  "Direito de Família",
  "Direito Tributário",
  "Consultoria Empresarial",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-950 text-white relative">
      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gold-500 hover:bg-gold-600 text-navy-900 rounded-full flex items-center justify-center shadow-lg transition-colors group"
      >
        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center">
                <span className="text-navy-900 font-bold text-lg">RPR</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Rodrigues Paiva Reis</h3>
                <p className="text-gold-400 text-sm">& Associados</p>
              </div>
            </div>

            <p className="text-navy-300 leading-relaxed">
              Escritório de advocacia especializado em Direito Previdenciário,
              Civil e Tributário. Oferecemos atendimento personalizado com total
              discrição, privacidade e segurança jurídica.
            </p>

            {/* Trust Badges */}
            <div className="flex space-x-4">
              <div className="text-center">
                <div className="text-xl font-bold text-gold-400">15+</div>
                <div className="text-xs text-navy-400">Anos</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gold-400">95%</div>
                <div className="text-xs text-navy-400">Sucesso</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gold-400">500+</div>
                <div className="text-xs text-navy-400">Clientes</div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gold-400">Navegação</h4>
            <nav className="space-y-3">
              {navigation.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="block text-navy-300 hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gold-400">Serviços</h4>
            <div className="space-y-3">
              {services.map((service, index) => (
                <div key={index} className="text-navy-300 text-sm">
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gold-400">Contato</h4>

            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-400" />
                <div>
                  <a
                    href="tel:+5591981753359"
                    className="text-navy-300 hover:text-white transition-colors"
                  >
                    (91) 98175-3359
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-gold-400" />
                <div>
                  <a
                    href="https://wa.me/5591980924511"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy-300 hover:text-white transition-colors"
                  >
                    (91) 98092-4511
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-center space-x-3">
                <Instagram className="w-5 h-5 text-gold-400" />
                <div>
                  <a
                    href="https://instagram.com/paivarodriguesereis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy-300 hover:text-white transition-colors flex items-center"
                  >
                    @paivarodriguesereis
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-400 mt-0.5" />
                <div className="text-navy-300 text-sm">
                  <p>Rua dos Advogados, 123 - Centro</p>
                  <p>Belém - PA, 66010-000</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="space-y-2 pt-4">
              <Button
                size="sm"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={() =>
                  window.open("https://wa.me/5591980924511", "_blank")
                }
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-full border-navy-600 text-navy-300 hover:bg-navy-800 hover:text-white"
                onClick={() => window.open("tel:+5591981753359", "_blank")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Ligar
              </Button>
            </div>
          </div>
        </div>

        {/* Professional Info Section */}
        <div className="border-t border-navy-800 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-navy-900/50 p-6 rounded-xl">
              <div className="text-2xl mb-2">⚖️</div>
              <h5 className="font-semibold text-white mb-1">
                OAB Regularizada
              </h5>
              <p className="text-navy-400 text-sm">
                Todos os advogados possuem inscrição ativa na OAB
              </p>
            </div>

            <div className="bg-navy-900/50 p-6 rounded-xl">
              <div className="text-2xl mb-2">🛡️</div>
              <h5 className="font-semibold text-white mb-1">
                Sigilo Profissional
              </h5>
              <p className="text-navy-400 text-sm">
                Garantia de absoluto sigilo em todos os atendimentos
              </p>
            </div>

            <div className="bg-navy-900/50 p-6 rounded-xl">
              <div className="text-2xl mb-2">📋</div>
              <h5 className="font-semibold text-white mb-1">Código de Ética</h5>
              <p className="text-navy-400 text-sm">
                Conduta pautada no Código de Ética da OAB
              </p>
            </div>
          </div>
        </div>

        {/* Business Hours */}
        <div className="bg-navy-900/30 rounded-xl p-6 mb-8 text-center">
          <h5 className="font-semibold text-gold-400 mb-3">
            Horário de Atendimento
          </h5>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-navy-300">
            <div>
              <strong className="text-white">Segunda à Sexta:</strong>
              <br />
              8h às 18h
            </div>
            <div>
              <strong className="text-white">Sábado:</strong>
              <br />
              8h às 12h (agendado)
            </div>
            <div>
              <strong className="text-white">WhatsApp:</strong>
              <br />
              Disponível 24h
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-navy-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-navy-400 text-sm">
                © {currentYear} Rodrigues Paiva Reis & Associados. Todos os
                direitos reservados.
              </p>
              <p className="text-navy-500 text-xs mt-1">
                Desenvolvido com excelência para oferecer a melhor experiência
                aos nossos clientes.
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6 text-sm">
              <button
                onClick={() => handleNavClick("#sobre")}
                className="text-navy-400 hover:text-white transition-colors"
              >
                Política de Privacidade
              </button>
              <button
                onClick={() => handleNavClick("#sobre")}
                className="text-navy-400 hover:text-white transition-colors"
              >
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
