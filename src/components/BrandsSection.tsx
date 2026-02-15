import brand1 from "@/assets/brand-1.png";
import brand2 from "@/assets/brand-2.png";
import brand3 from "@/assets/brand-3.png";
import brand4 from "@/assets/brand-4.png";
import brand5 from "@/assets/brand-5.png";

const brands = [
  { img: brand1, name: "Momenti" },
  { img: brand2, name: "Antonio Liso" },
  { img: brand3, name: "Top Ciment" },
  { img: brand4, name: "JR Stone" },
  { img: brand5, name: "1810 Sinks" },
];

const BrandsSection = () => {
  const doubled = [...brands, ...brands, ...brands];

  return (
    <section className="section-padding !pb-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-8 sm:mb-12 text-center">
        Our Curated Collaborators
      </h2>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <div
              key={i}
              className={`flex-shrink-0 w-40 sm:w-48 md:w-56 mx-2 sm:mx-4 ${i % 2 === 1 ? "mt-4 sm:mt-6" : ""}`}
            >
              <div className="bg-secondary rounded-lg p-3 sm:p-4 md:p-6 flex flex-col items-center gap-2 sm:gap-4 hover:bg-muted transition-colors duration-300">
                <div className="w-full aspect-square overflow-hidden rounded">
                  <img
                    src={brand.img}
                    alt={brand.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-heading text-sm sm:text-base md:text-lg text-foreground text-center">{brand.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
