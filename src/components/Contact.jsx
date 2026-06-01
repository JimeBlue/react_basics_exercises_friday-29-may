const Contact = () => {
  return (
    <section id="contact" className="bg-cream">
      <div className="container py-12">
        <div className="flex flex-col lg:flex-row items-center gap-4">
          <h2 className="font-bebas text-4xl md:text-2xl lg:text-8xl xl:text-9xl leading-none text-dark shrink-0">Questions?</h2>
          <a href="mailto:info@thefoodtruckrental.com" className="flex-1 bg-lime-300 rounded-full px-12 py-7 flex items-center justify-center font-dm-sans text-dark text-xl">
            info@thefoodtruckrental.com
          </a>
          <figure className="w-24 h-24 shrink-0 rounded-full bg-pink-300 border-2 border-dashed border-dark flex items-center justify-center">
            <a href="https://www.instagram.com/thefoodtruckrental" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </figure>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-4 mt-4">
          <a href="tel:+4930987654932" className="w-full md:w-1/2 lg:w-6/12 border-2 border-dashed border-dark rounded-full px-12 py-7 flex items-center justify-center font-dm-sans text-dark text-xl">
            +49 30 98765432
          </a>
          <h2 className="font-bebas text-4xl md:text-2xl lg:text-8xl xl:text-9xl  leading-none text-dark flex-1 text-right">Give us a ring</h2>
        </div>
      </div>
    </section>
  );
};

export default Contact;
