"use client";

import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  Quote,
  Shield,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import depoimentosData from "../data/depoimentos.json";

interface Testimonial {
  id: number;
  name: string;
  occupation: string;
  city: string;
  rating: number;
  text: string;
  highlight: string;
  case: string;
  image: string;
}

export default function Depoimentos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { title, subtitle, testimonials, stats } = depoimentosData;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-gold-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section
      id="depoimentos"
      className="py-20 bg-gradient-to-br from-navy-50 to-gray-50"
    >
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

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-navy-900 mb-2">
              {stats.casesWon}
            </div>
            <div className="text-sm text-gray-600">Casos Vencidos</div>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-navy-900 mb-2">
              {stats.clientSatisfaction}
            </div>
            <div className="text-sm text-gray-600">Satisfação</div>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-navy-900 mb-2">
              {stats.yearsExperience}
            </div>
            <div className="text-sm text-gray-600">Anos de Experiência</div>
          </div>
          <div className="text-center bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-navy-900 mb-2">
              {stats.specializations}
            </div>
            <div className="text-sm text-gray-600">Especializações</div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="relative min-h-[400px] flex items-center">
            {(testimonials as Testimonial[]).map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex
                    ? "opacity-100 transform translate-x-0"
                    : index < currentIndex
                    ? "opacity-0 transform -translate-x-full"
                    : "opacity-0 transform translate-x-full"
                }`}
              >
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Content */}
                    <div className="space-y-6">
                      {/* Quote Icon */}
                      <div className="flex justify-center md:justify-start">
                        <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center">
                          <Quote className="w-8 h-8 text-gold-600" />
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex justify-center md:justify-start space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Testimonial Text */}
                      <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed text-center md:text-left">
                        &ldquo;{testimonial.text}&rdquo;
                      </blockquote>

                      {/* Highlight */}
                      <div className="bg-navy-50 p-4 rounded-lg border-l-4 border-gold-500">
                        <p className="text-navy-800 font-medium italic text-center md:text-left">
                          {testimonial.highlight}
                        </p>
                      </div>

                      {/* Case Type */}
                      <div className="text-center md:text-left">
                        <span className="bg-navy-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                          {testimonial.case}
                        </span>
                      </div>
                    </div>

                    {/* Client Info */}
                    <div className="text-center">
                      <div className="mb-6">
                        <div className="w-32 h-32 bg-gradient-to-br from-navy-100 to-navy-200 rounded-full mx-auto flex items-center justify-center shadow-lg">
                          {/* Placeholder for client photo */}
                          <span className="text-4xl text-navy-400">👤</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xl font-bold text-navy-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-gold-600 font-medium">
                          {testimonial.occupation}
                        </p>
                        <p className="text-gray-500">{testimonial.city}</p>
                      </div>

                      {/* Trust Badges */}
                      <div className="flex justify-center space-x-4 mt-6">
                        <div className="text-center">
                          <Shield className="w-8 h-8 text-navy-600 mx-auto mb-1" />
                          <div className="text-xs text-gray-600">Sigilo</div>
                        </div>
                        <div className="text-center">
                          <Heart className="w-8 h-8 text-red-500 mx-auto mb-1" />
                          <div className="text-xs text-gray-600">Confiança</div>
                        </div>
                        <div className="text-center">
                          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-1" />
                          <div className="text-xs text-gray-600">Resultado</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-navy-900 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={goToPrevious}
                className="w-10 h-10 bg-navy-900 hover:bg-navy-800 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                className="w-10 h-10 bg-navy-900 hover:bg-navy-800 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Key Values Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-3">Confiança</h3>
            <p className="text-gray-600">
              Construímos relacionamentos duradouros baseados na confiança mútua
              e resultados consistentes.
            </p>
          </div>

          <div className="text-center bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤐</span>
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-3">Sigilo</h3>
            <p className="text-gray-600">
              Todas as informações são tratadas com absoluto sigilo
              profissional, garantindo sua privacidade.
            </p>
          </div>

          <div className="text-center bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-3">
              Segurança Jurídica
            </h3>
            <p className="text-gray-600">
              Oferecemos soluções seguras e fundamentadas, proporcionando
              tranquilidade em suas decisões.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
