import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import projectImg1 from "@/assets/project-img-1.png";
import projectImg2 from "@/assets/project-img-2.png";
import projectImg3 from "@/assets/project-img-3.png";

const projects = [projectImg1, projectImg2, projectImg3];

const PortfolioSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((p) => (p - 1 + projects.length) % projects.length);
  const next = () => setCurrent((p) => (p + 1) % projects.length);

  return (
    <section id="portfolio" className="section-padding">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-8 sm:mb-12 text-center">
        Design Portfolio
      </h2>

      <div className="relative max-w-5xl mx-auto">
        <div className="overflow-hidden rounded-lg">
          <img
            src={projects[current]}
            alt={`Project ${current + 1}`}
            className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] object-cover transition-all duration-500"
          />
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 sm:gap-4 mt-4 sm:mt-6 justify-center">
          {projects.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-16 h-12 sm:w-20 sm:h-16 md:w-28 md:h-20 rounded overflow-hidden border-2 transition-all ${
                i === current ? "border-primary" : "border-border opacity-50"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={prev}
          className="absolute top-[35%] sm:top-1/2 left-2 sm:left-4 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          className="absolute top-[35%] sm:top-1/2 right-2 sm:right-4 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default PortfolioSection;
