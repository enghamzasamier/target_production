"use client";

import { Button } from "@/components/ui/button";
import heroImage from "../public/assets/hero-hotel.webp";
import { useLanguage } from "@/context/LanguageContext";
import ExportedImage from "next-image-export-optimizer";

const HeroSection = () => {
  const { t, language } = useLanguage();
  const isRTL = language === "ar";

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ExportedImage
          src={heroImage}
          alt="Hero Background"
          fill
          priority
          placeholder="blur"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center text-white">
        <div className="mb-8">
          <span className="inline-block bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            Trusted by 500+ hotels worldwide
          </span>
        </div>
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
          dir={isRTL ? "rtl" : "ltr"}
        >
          Grow your hotel business
        </h1>
        <p
          className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed"
          dir={isRTL ? "rtl" : "ltr"}
        >
          Smart marketing, modern management, and data-driven strategies to boost occupancy and revenue.
        </p>
        <Button
          onClick={() => scrollToSection("services")}
          className="bg-white text-primary hover:bg-white/95 rounded-full px-8 py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300"
          aria-label="Scroll to services section"
        >
          Explore How We Help →
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
