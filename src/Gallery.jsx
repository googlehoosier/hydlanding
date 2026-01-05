import React from 'react';

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1731068381691-dd9f121114e9?q=80&w=2070&auto=format&fit=crop",
    "https://media.istockphoto.com/id/1383949483/photo/indian-pickle-in-a-traditional-jar-closeup-with-selective-focus-and-blur.jpg?s=612x612&w=0&k=20&c=lvGsSEp-jRz-bZ5jkuLYX9N_Fyv0TZ8KPgGfX7JLbos=",
    "https://img.freepik.com/free-photo/person-organising-live-shop_23-2149947461.jpg?q=80&w=2070&auto=format&fit=crop",
    "https://img.freepik.com/premium-photo/open-cardboard-box-with-medicines-healthcare-medication-buying-delivery-medications-concept_708636-810.jpg",
    "https://plus.unsplash.com/premium_photo-1661295649213-ed9c73204520?q=80&w=2070&auto=format&fit=crop",
    "https://images.pexels.com/photos/19151502/pexels-photo-19151502/free-photo-of-sweets-in-a-box.jpeg"
  ];

  return (
    <section className="py-12 bg-slate-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 text-center">
          Handling with Care and Precision
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <div key={i} className="w-full h-40 md:h-48 lg:h-56 overflow-hidden rounded-xl shadow-sm bg-white">
              <img
                src={src}
                alt={`service-sample-${i}`}
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;