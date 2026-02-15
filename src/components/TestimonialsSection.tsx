import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import testimonialImg from "@/assets/testimonial-img.png";

const testimonials = [
  {
    text: "Walking into The Design Showroom felt like stepping into a world built for people who love great design. Their team helped us pair the perfect kitchen with bespoke wall textures—and everything looks and feels incredible. It's luxury without getting overwhelmed.",
    name: "Sophia Malik",
    role: "Homeowner",
  },
  {
    text: "As a designer, having all these top-tier brands under one roof is a game-changer. From Momenti's artistic finishes to JR Stone's custom marble, everything I need is right here—plus the team offers real insight and flexibility. A truly inspiring space.",
    name: "Clara James",
    role: "Interior Designer",
  },
  {
    text: "The Design Showroom is our go-to destination for premium materials and expert guidance. Their curated selection—from marble surfaces to modular kitchens—saves us time and elevates every project we deliver. A rare combination of luxury, efficiency, and partnership.",
    name: "Daniel Wright",
    role: "Property Developer",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((p) => (p + 1) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-secondary">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-8 sm:mb-12 text-center">
        Words from the Inspired
      </h2>

      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-lg p-5 sm:p-8 md:p-12 relative">
          <Quote className="text-primary/20 w-10 h-10 sm:w-16 sm:h-16 absolute top-4 left-4 sm:top-6 sm:left-6" />

          <div className="flex gap-1 mb-4 sm:mb-6 justify-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-primary" />
            ))}
          </div>

          <p className="text-foreground font-body text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-center mb-6 sm:mb-8 italic">
            "{testimonials[current].text}"
          </p>

          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <img
              src={testimonialImg}
              alt={testimonials[current].name}
              className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-primary"
            />
            <div>
              <h6 className="font-heading text-sm sm:text-base md:text-lg text-foreground">{testimonials[current].name}</h6>
              <p className="text-muted-foreground font-body text-xs sm:text-sm">{testimonials[current].role}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
          <button
            onClick={prev}
            className="w-9 h-9 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all my-auto ${
                i === current ? "bg-primary scale-125" : "bg-border"
              }`}
            />
          ))}
          <button
            onClick={next}
            className="w-9 h-9 sm:w-12 sm:h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
