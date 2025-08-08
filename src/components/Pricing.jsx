import React from 'react';

const Pricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-playfair text-4xl md:text-5xl text-center text-bali-green mb-12">
          Hinnakiri
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-bali-gold transition">
            <h3 className="text-2xl font-semibold mb-4">Jagatud tuba</h3>
            <p className="text-4xl font-bold text-bali-gold mb-6">€1,499</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Jagatud tuba (2 inimest)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Kõik toidukorrad kaasatud</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Kõik programmitegevused</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Transfeer lennujaamast</span>
              </li>
            </ul>
            <button className="w-full bg-bali-green text-white py-3 rounded-full font-semibold hover:bg-green-800 transition">
              Vali pakett
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-bali-gold rounded-lg p-8">
            <div className="bg-bali-gold text-white text-sm inline-block px-3 py-1 rounded-full mb-4">
              POPULAARSEIM
            </div>
            <h3 className="text-2xl font-semibold mb-4">Privaatne tuba</h3>
            <p className="text-4xl font-bold text-bali-gold mb-6">€1,999</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Privaatne tuba</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Kõik toidukorrad kaasatud</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Kõik programmitegevused</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Transfeer lennujaamast</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>1 spa-protseduur</span>
              </li>
            </ul>
            <button className="w-full bg-bali-gold text-white py-3 rounded-full font-semibold hover:bg-yellow-600 transition">
              Vali pakett
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
