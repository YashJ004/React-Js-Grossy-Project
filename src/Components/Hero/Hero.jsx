import React from 'react';
import grocery from '../../assets/grocery.png';
import Button from '../Button/Button';

const Hero = () => {
  return (
    <section className="pt-20 bg-gray-50 min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* Hero Text */}
        <div className="flex-1 text-center md:text-left">
          <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-lg font-bold inline-block mb-4">
            Export best quality products at affordable prices
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
            Testly organic grocery store and <span className="text-orange-500">Fruits</span> and <span className="text-orange-500">Vegetables</span> at the best price with my smile
          </h1>
          <p className="text-zinc-800 text-lg mb-6 max-w-[600px] mx-auto md:mx-0">
            Bread for a high content of beneficial substances.
          </p>
          <Button content="Shop now" />
        </div>

        {/* Hero Image */}
        <div className="flex-1">
          <img src={grocery} alt="Hero image" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;