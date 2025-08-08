import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-playfair text-4xl md:text-5xl text-center text-bali-green mb-12">
          Mis on UUS Algus?
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              UUS Algus on 10-päevane tervise- ja heaoluprogramm Bali paradiisisaarel, 
              mis on loodud nende jaoks, kes soovivad oma elus teha positiivseid muutusi.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Programm hõlmab mahlapaastu, joogat, meditatsiooni ja personaalset 
              juhendamist, aidates sul vabaneda üleliigsest kaalust, stressist ja 
              negatiivsetest harjumustest.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-bali-gold mr-2">✓</span>
                <span>Professionaalne toitumisnõustamine</span>
              </li>
              <li className="flex items-start">
                <span className="text-bali-gold mr-2">✓</span>
                <span>Igapäevased jooga ja meditatsiooniseansid</span>
              </li>
              <li className="flex items-start">
                <span className="text-bali-gold mr-2">✓</span>
                <span>Luksuslik majutus Bali villas</span>
              </li>
              <li className="flex items-start">
                <span className="text-bali-gold mr-2">✓</span>
                <span>Väikesed grupid (max 12 inimest)</span>
              </li>
            </ul>
          </div>
          <div className="bg-gray-200 h-96 rounded-lg">
            {/* Placeholder for image */}
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              Bali villa pilt
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
