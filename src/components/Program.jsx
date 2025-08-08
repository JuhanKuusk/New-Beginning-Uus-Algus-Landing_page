import React from 'react';

const Program = () => {
  const schedule = [
    { time: '07:00', activity: 'Hommikujooga' },
    { time: '08:00', activity: 'Tervislik hommikusöök' },
    { time: '10:00', activity: 'Workshop / Loeng' },
    { time: '12:00', activity: 'Lõunasöök' },
    { time: '14:00', activity: 'Vaba aeg / Spa' },
    { time: '16:00', activity: 'Pärastlõunane jooga' },
    { time: '18:00', activity: 'Õhtusöök' },
    { time: '20:00', activity: 'Meditsioon / Vaba aeg' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="font-playfair text-4xl md:text-5xl text-center text-bali-green mb-12">
          Päevakava
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">Tüüpiline päev retriidil</h3>
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div key={index} className="flex items-center border-b pb-3">
                  <span className="text-bali-gold font-semibold w-20">{item.time}</span>
                  <span className="text-gray-700">{item.activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Program;
