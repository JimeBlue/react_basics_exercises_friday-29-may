import heroImage from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section id="home" className="bg-cream">
      <div className="container py-8">
        <h2 className="font-bebas text-4xl lg:text-9xl xl:text-9xl leading-none text-dark text-center">
          Let's change food trucking!
        </h2>
        <img src={heroImage} alt="Food truck event" className="w-full object-bottom" />
      </div>
    </section>
  );
};

export default Hero;
