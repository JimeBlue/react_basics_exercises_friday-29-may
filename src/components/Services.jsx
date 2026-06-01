import serviceImgOne from "../assets/service-img-one.jpg";
import serviceImgTwo from "../assets/service-img-two.jpg";
import serviceImgThree from "../assets/service-image-three.jpg";
import serviceImgFour from "../assets/service-image-four.jpg";
import serviceImgFive from "../assets/service-image-five.jpg";
import serviceImgSix from "../assets/service-image-six.jpg";

const Services = () => {
  return (
    <section id="services" className="bg-dark">
      <div className="container py-16">
        <div className="text-center space-y-4">
          <h2 className="text-6xl font-bebas uppercase"><span className="text-cream">our</span> <span className="text-pink-300">Services</span></h2>
          <p className="text-cream font-dm-sans text-lg">Planning a party or event and looking to hire food trucks? We’ll provide an unforgettable experience with our catering food trucks!
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 mt-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgOne} alt="Food Truck Rental" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">Food Truck Rental</h3>
              <p className="font-dm-sans text-sm text-gray-600">Planning a party or event and looking to hire food trucks? We’ll provide an unforgettable experience with our catering food trucks.</p>
            </div>
          </div>
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgTwo} alt="Food Truck Festivals" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">Food Truck Festivals</h3>
              <p className="font-dm-sans text-sm text-gray-600">Food truck festivals — a vibrant and tasty phenomenon that has grown enormously popular in recent years, offering incredible variety.</p>
            </div>
          </div>
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgThree} alt="BBQ Catering" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">BBQ Catering</h3>
              <p className="font-dm-sans text-sm text-gray-600">Looking for a BBQ caterer? Our BBQ catering offers an unforgettable experience where you can enjoy delicious grilled food with your guests.</p>
            </div>
          </div>
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgFour} alt="Food Truck Wedding" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">Food Truck Wedding</h3>
              <p className="font-dm-sans text-sm text-gray-600">Hiring food trucks for your wedding? We guarantee unforgettable catering that contributes to the most beautiful day of your life.</p>
            </div>
          </div>
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgFive} alt="Event Catering" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">Event Catering</h3>
              <p className="font-dm-sans text-sm text-gray-600">Planning a great event? We are the right place for unforgettable event catering that will truly impress your guests.</p>
            </div>
          </div>
          <div className="group bg-white rounded-3xl overflow-hidden border-2 border-cream cursor-pointer">
            <img src={serviceImgSix} alt="Corporate Catering" className="w-full h-52 object-cover border-b-2 border-dark transition-transform duration-500 group-hover:scale-110" />
            <div className="p-6">
              <h3 className="font-bebas text-xl tracking-wide uppercase mb-2">Corporate Catering</h3>
              <p className="font-dm-sans text-sm text-gray-600">Planning a company party? We’ve got you covered! We provide unforgettable catering for your corporate event.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
