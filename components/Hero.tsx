"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import heroData from "../data/hero.json";
import { Button } from "./ui/button";

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaAction: string;
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = heroData.slides as HeroSlide[];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleCTAClick = (action: string) => {
    if (action.startsWith("#")) {
      const element = document.querySelector(action);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.open(action, "_blank");
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-br from-orange-300-900 via-zinc-500 to-navy-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-navy-900/10"></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="w-full">
          {/* Carousel Content */}
          <div className="relative">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`transition-all duration-700 ${
                  index === currentSlide
                    ? "opacity-100 transform translate-x-0"
                    : "opacity-0 transform translate-x-8 absolute inset-0"
                }`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {/* Text Content */}
                  <div className="text-white space-y-6 lg:space-y-8 order-2 lg:order-1">
                    <div className="space-y-2">
                      <h2 className="text-navy-900 text-lg font-semibold uppercase tracking-wider">
                        {slide.subtitle}
                      </h2>
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                        {slide.description}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        size="lg"
                        className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8 py-4 text-lg group"
                        onClick={() => handleCTAClick(slide.ctaAction)}
                      >
                        {slide.ctaText}
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-white text-white hover:bg-white hover:text-navy-900 px-8 py-4 text-lg"
                        onClick={() =>
                          window.open("https://wa.me/5591980924511", "_blank")
                        }
                      >
                        WhatsApp
                      </Button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-white/20">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gold-400">
                          15+
                        </div>
                        <div className="text-sm text-gray-300">
                          Anos de Experiência
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gold-400">
                          95%
                        </div>
                        <div className="text-sm text-gray-300">
                          Casos Vencidos
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gold-400">
                          500+
                        </div>
                        <div className="text-sm text-gray-300">
                          Clientes Atendidos
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Image Content */}
                  <div className="order-1 lg:order-2 relative">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          className="object-cover"
                          priority={index === 0}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>

                      {/* Overlay with gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-12">
            {/* Dots Indicators */}
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-gold-400 w-8"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex space-x-2">
              <button
                onClick={goToPrevious}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
