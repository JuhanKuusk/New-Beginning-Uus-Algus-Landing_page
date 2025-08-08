import React from 'react';

const Contact = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="font-playfair text-4xl md:text-5xl text-center text-bali-green mb-12">
          Võta ühendust
        </h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Nimi</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-bali-gold"
                  placeholder="Sinu nimi"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">E-post</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-bali-gold"
                  placeholder="sinu@email.ee"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Telefon</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-bali-gold"
                  placeholder="+372 5XXX XXXX"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Sõnum</label>
                <textarea 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-bali-gold h-32"
                  placeholder="Kirjuta siia oma küsimused..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-bali-gold text-white py-3 rounded-full font-semibold hover:bg-yellow-600 transition"
              >
                Saada sõnum
              </button>
            </form>
            
            <div className="mt-8 pt-8 border-t text-center">
              <p className="text-gray-600 mb-2">Või võta otse ühendust:</p>
              <p className="font-semibold">Krislin Kuuskemaa</p>
              <p className="text-gray-600">info@uusalgus.ee</p>
              <p className="text-gray-600">+372 5XXX XXXX</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
