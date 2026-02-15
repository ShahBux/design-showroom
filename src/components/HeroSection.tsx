import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bannerBg1 from "@/assets/banner-bg.png";
import bannerBg2 from "@/assets/banner-bg-2.png";
import aboutImg from "@/assets/about-img.png";

const slides = [bannerBg1, bannerBg2, aboutImg];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide}
            alt="Luxury interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center section-padding">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-bold leading-[1.1] text-foreground mb-4 sm:mb-6">
            <span className="block">Where Vision Takes</span>
            <span className="block text-primary italic">Shape in Curated Luxury</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground font-body max-w-xl mb-6 sm:mb-10">
            An immersive design destination featuring world-class luxury interiors and exteriors.
          </p>
          <a href="#about" className="theme-btn">
            Explore More
          </a>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-10 right-4 sm:right-6 md:right-20 z-10 flex items-center gap-2 sm:gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Progress */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-border z-10">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${((current + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
