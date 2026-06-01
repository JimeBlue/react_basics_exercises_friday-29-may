import Navigation from "./Navigation";

const Header = () => {
  return (
    <header className="bg-cream font-bebas" style={{ borderBottom: '4px solid black' }}>
      <div className="container flex flex-col items-center gap-4 py-4 lg:flex-row lg:gap-0">
        <div className="flex-1">
          <Navigation />
        </div>
        <h1 className=" text-4xl tracking-wide">
          THE FOOD TRUCK RENTAL
        </h1>
        <div className="flex-1 flex justify-end">
          <button className="border-2 border-dark text-black font-bold rounded-full px-6 py-2  uppercase text-base tracking-widest bg-pink-300">
            Rent a Truck
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
