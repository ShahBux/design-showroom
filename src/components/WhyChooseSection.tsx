import whyChooseImg from "@/assets/why-choose.png";
import whyChooseIcon from "@/assets/why-choose-icon.png";

const features = [
  "One-Stop Destination for Luxury Interiors & Exteriors",
  "Fully Customized Solutions to Reflect Your Lifestyle",
  "Trusted by Architects, Designers & Property Developers",
  "Premium Access to Globally Celebrated Design Brands",
];

const WhyChooseSection = () => {
  return (
    <section className="section-padding">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-8 sm:mb-12 text-center">
        What Sets Us Apart
      </h2>
      <p className="text-center text-sm sm:text-base text-muted-foreground font-body max-w-3xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        At The Design Showroom, we deliver curated luxury through world-class interiors and
        personalized design support. Our West London showroom features exclusive brands like
        Momenti, JR Stone, Top Ciment, and 1810 Sinks.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-secondary rounded-lg p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 hover:bg-muted transition-colors duration-300"
            >
              <img src={whyChooseIcon} alt="" className="w-8 h-8 sm:w-10 sm:h-10 opacity-80" />
              <h6 className="font-heading text-sm sm:text-base md:text-lg text-foreground leading-snug">{feature}</h6>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-lg">
          <img
            src={whyChooseImg}
            alt="Why Choose Us"
            className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
