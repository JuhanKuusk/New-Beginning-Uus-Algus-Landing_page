import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-playfair text-5xl md:text-7xl text-bali-green mb-6">
          UUS Algus Retriit
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-4">
          10-päevane elutransformatsiooni retriit Balil
        </p>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Kaalulangetamine, vaimne taastamine ja uue elu algus kaunil Bali saarel
        </p>
        <div className="space-x-4">
          <button className="bg-bali-gold text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-600 transition">
            Broneeri koht
          </button>
          <button className="border-2 border-bali-green text-bali-green px-8 py-3 rounded-full font-semibold hover:bg-bali-green hover:text-white transition">
            Loe rohkem
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
