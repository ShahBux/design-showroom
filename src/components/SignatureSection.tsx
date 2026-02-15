const SignatureSection = () => {
  return (
    <section className="relative h-[40vh] sm:h-[50vh] md:h-[70vh] lg:h-[80vh] flex items-center justify-center overflow-hidden bg-secondary">
      <div className="text-center z-10 px-4">
        <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-bold text-foreground leading-tight">
          <span className="block">Signature</span>
          <span className="block text-primary italic">Style Solutions</span>
        </h2>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/50" />
    </section>
  );
};

export default SignatureSection;
