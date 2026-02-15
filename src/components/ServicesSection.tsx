import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import serviceImg1 from "@/assets/service-img-1.png";
import serviceImg2 from "@/assets/service-img-2.png";
import serviceImg3 from "@/assets/service-img-3.png";

const services = [
  {
    num: "01",
    title: "Curated Product Sourcing",
    desc: "Explore a curated range of luxury interiors and exteriors—featuring bespoke kitchens, premium finishes, and materials from globally renowned brands like Momenti, JR Stone, and Top Ciment.",
    img: serviceImg1,
  },
  {
    num: "02",
    title: "Collaborative Design Support",
    desc: "We collaborate with industry professionals to provide tailored design solutions, offering expert guidance on product selection, layout, and material integration.",
    img: serviceImg2,
  },
  {
    num: "03",
    title: "Bespoke Surface Solutions",
    desc: "Elevate your interiors with custom finishes in microcement, Venetian plaster, decorative paints, and natural stone—designed to add texture, depth, and timeless elegance to any space.",
    img: serviceImg3,
  },
];

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((p) => (p - 1 + services.length) % services.length);
  const next = () => setActiveIndex((p) => (p + 1) % services.length);

  return (
    <section id="services" className="section-padding">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground">
          Our Signature Approach
        </h2>
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={prev}
            className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Mobile: show active card only. Desktop: show all */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {services.map((service, i) => (
          <div
            key={i}
            className={`group bg-secondary rounded-lg overflow-hidden transition-all duration-500 ${
              i === activeIndex ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setActiveIndex(i)}
          >
            <div className="p-5 lg:p-8">
              <span className="font-heading text-2xl lg:text-4xl font-bold text-primary/30">{service.num}</span>
              <h4 className="font-heading text-lg lg:text-2xl text-foreground mt-3 mb-3 lg:mt-4 lg:mb-4">{service.title}</h4>
              <p className="text-sm lg:text-base text-muted-foreground font-body leading-relaxed mb-4 lg:mb-6">{service.desc}</p>
              <a href="#" className="theme-btn text-xs">
                More Detail
              </a>
            </div>
            <div className="h-48 lg:h-64 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: single card */}
      <div className="md:hidden">
        <div className="group bg-secondary rounded-lg overflow-hidden">
          <div className="p-5">
            <span className="font-heading text-2xl font-bold text-primary/30">{services[activeIndex].num}</span>
            <h4 className="font-heading text-lg text-foreground mt-3 mb-3">{services[activeIndex].title}</h4>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">{services[activeIndex].desc}</p>
            <a href="#" className="theme-btn text-xs">
              More Detail
            </a>
          </div>
          <div className="h-48 overflow-hidden">
            <img
              src={services[activeIndex].img}
              alt={services[activeIndex].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
