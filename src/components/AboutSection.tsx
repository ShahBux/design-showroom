import aboutImg from "@/assets/about-img.png";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
        <div className="overflow-hidden rounded-lg">
          <img
            src={aboutImg}
            alt="Design Showroom Interior"
            className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-6 sm:mb-8">
            Enter a Space <br />
            <span className="text-primary italic">Curated for Visionaries</span>
          </h2>
          <div className="border-l-2 border-primary pl-4 sm:pl-6 mb-6 sm:mb-8">
            <h5 className="font-heading text-lg sm:text-xl text-primary mb-2 sm:mb-4">About us</h5>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-4 sm:mb-6">
            At The Design Showroom, we believe great design begins with imagination and
            is brought to life through intention. As part of the Luxe Family portfolio,
            our concept showroom in West London blends timeless elegance with innovative
            craftsmanship—featuring an expertly curated selection of luxury interiors
            and exteriors.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-8 sm:mb-10">
            This is more than a showroom—it's an immersive design destination. Our
            clients can experience products firsthand, engage with lifestyle displays,
            and receive personalized guidance from our expert team. We proudly showcase
            world-class partners including Momenti, Antonio Liso, Top Ciment, JR Stone,
            and 1810 Sinks.
          </p>
          <a href="#contact" className="theme-btn text-xs sm:text-sm">
            Enquire Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
