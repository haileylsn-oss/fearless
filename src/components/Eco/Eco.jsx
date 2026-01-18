import React from "react";
import "../Eco/eco.css"; // we'll put custom animations here

const Eco = () => {
  return (
    <section className="overflow-hidden pb-20 relative bg-black">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
        {/* Text Content */}
        <div className="text md:w-1/2 space-y-6">
          <h1 className="text-3xl md:text-5xl text-white font-bold mb-2">
            Effortless Multi-Chain Management
          </h1>
          <p className="text-gray-200 text-sm md:text-base mb-6">
            Fearless Wallet makes DeFi simple for beginners and unlocks
            advanced features for pros.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a
              href="/wallet"
              className="flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded font-bold hover:bg-pink-700"
            >
              <img
                src="https://fearlesswallet.io/icons/desktop.svg"
                alt="desktop icon"
                className="w-5 h-5 mr-2"
              />
              Get extension
            </a>
            <a
              href="/wallet"
              className="flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded font-bold hover:bg-pink-700"
            >
              <img
                src="https://fearlesswallet.io/icons/mobile.svg"
                alt="mobile icon"
                className="w-5 h-5 mr-2"
              />
              Get mobile app
            </a>
          </div>

          {/* Benefits */}
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col items-center px-4 py-2 border rounded">
              <img
                src="https://fearlesswallet.io/icons/networks.svg"
                alt="networks icon"
                className="w-6 h-6 mb-1"
              />
              <span className="text-pink-600 font-bold">80+</span>
              <span className="text-sm text-gray-600">networks</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 border rounded">
              <img
                src="https://fearlesswallet.io/icons/user.svg"
                alt="user icon"
                className="w-6 h-6 mb-1"
              />
              <span className="text-pink-600 font-bold">250k+</span>
              <span className="text-sm text-gray-600">users</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 border rounded">
              <img
                src="https://fearlesswallet.io/icons/star.svg"
                alt="star icon"
                className="w-6 h-6 mb-1"
              />
              <span className="text-pink-600 font-bold">4+</span>
              <span className="text-sm text-gray-600">rating</span>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 relative mt-10 md:mt-0 flex justify-center">
          <figure className="relative w-80 md:w-[375px] h-auto">
            <img
              src="https://fearlesswallet.io/_vercel/image?url=%2Fhero%2Fback.svg&w=1536&q=100"
              alt="Fearless Wallet background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <img
              src="https://fearlesswallet.io/_vercel/image?url=%2Fhero%2Fscreen.svg&w=1536&q=100"
              alt="Fearless Wallet mobile screen"
              className="relative w-full h-auto z-10"
            />
            {/* Decorative elements with rotation */}
            <div
              className="absolute top-[28%] w-[343px] h-[32px] bg-no-repeat animate-rotate-slow"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/second1.svg')" }}
            />
            <div
              className="absolute top-[34%] w-[343px] h-[32px] bg-no-repeat animate-rotate-reverse"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/second2.svg')" }}
            />
            <div
              className="absolute top-[45%] w-[343px] h-[32px] bg-no-repeat animate-rotate-slow"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/second3.svg')" }}
            />
            <div
              className="absolute top-[67%] w-[343px] h-[32px] bg-no-repeat animate-rotate-reverse"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/second4.svg')" }}
            />
            <div
              className="absolute top-[78%] w-[343px] h-[32px] bg-no-repeat animate-rotate-slow"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/second5.svg')" }}
            />
            <div
              className="absolute left-[-24%] w-[21px] h-[10px] bg-no-repeat animate-rotate-slow"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/third1.svg')" }}
            />
            <div
              className="absolute left-[23%] w-[21px] h-[10px] bg-no-repeat animate-rotate-reverse"
              style={{ backgroundImage: "url('https://fearlesswallet.io/hero/third2.svg')" }}
            />
          </figure>
        </div>
      </div>

      {/* Trailer Button */}
      <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm">
        Trailer
      </button>
    </section>
  );
};

export default Eco;
