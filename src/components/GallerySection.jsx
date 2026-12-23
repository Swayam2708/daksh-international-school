import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/schoolData';
import { Tilt3DCard } from './Tilt3DCard';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxItem) return;
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const navigateLightbox = (direction) => {
    if (!lightboxItem) return;
    const currentIndex = filteredItems.findIndex(
      (i) => i.id === lightboxItem.id
    );
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIndex]);
  };

  return (
    <section
      id="gallery"
      className="bg-[#F7F9FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-block font-nav text-[12px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
            Campus Life
          </span>
          <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
            School Gallery
          </h2>
          <p className="mt-4 max-w-2xl font-body text-[15px] sm:text-[16.5px] leading-relaxed text-[#64748B]">
            Glimpses of joyful learning, vibrant celebrations, athletic spirit,
            and architectural serenity across Daksh International School.
          </p>

          {/* Category Filter Pills */}
          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 font-nav text-[13.5px] font-semibold transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#102A43] text-white shadow-md shadow-[#102A43]/20'
                      : 'border border-[#102A43]/12 bg-white text-[#64748B] hover:border-[#D4AF37] hover:text-[#102A43]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Masonry-Style Columns Grid */}
        <motion.div
          layout
          className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <Tilt3DCard maxTilt={9} scaleOnHover={1.02} glareOpacity={0.22}>
                  <figure
                    className="group relative overflow-hidden rounded-[20px] bg-white shadow-lg cursor-pointer"
                    onClick={() => setLightboxItem(item)}
                  >
                    <div className={`relative w-full overflow-hidden ${item.aspect}`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      {/* Glassmorphism Hover Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#071B33]/85 via-[#071B33]/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="flex justify-end">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md shadow-lg">
                            <ZoomIn className="h-5 w-5" />
                          </span>
                        </div>
                        <div className="rounded-xl glass-card-dark p-3.5">
                          <span className="font-nav text-[10.5px] font-semibold tracking-wider text-[#D4AF37] uppercase">
                            {item.category}
                          </span>
                          <figcaption className="mt-0.5 font-heading text-[18px] font-bold text-white">
                            {item.title}
                          </figcaption>
                        </div>
                      </div>
                    </div>
                  </figure>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/92 p-4 backdrop-blur-md"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
              className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={lightboxItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-4xl overflow-hidden rounded-[22px] bg-[#071B33] shadow-2xl"
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[72vh] w-full object-contain bg-black/30"
              />
              <div className="flex items-center justify-between px-6 py-4 text-white">
                <div>
                  <span className="font-nav text-[11px] font-semibold tracking-wider text-[#D4AF37] uppercase">
                    {lightboxItem.category}
                  </span>
                  <p className="font-heading text-[20px] font-bold">
                    {lightboxItem.title}
                  </p>
                </div>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
              className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
