const Footer = () => {
  return (
    <footer className="bg-dark" style={{ borderTop: '4px solid black' }}>
      <div className="container py-6 flex flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-0">
        <p className="font-dm-sans text-cream text-xs sm:text-sm">
          &copy; 2026 THE FOOD TRUCK RENTAL. All rights reserved.
        </p>
        <nav className="flex gap-6">
          <a href="#" className="font-dm-sans text-cream text-sm hover:underline">Data Privacy</a>
          <a href="#" className="font-dm-sans text-cream text-sm hover:underline">Imprint</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
