import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BREW_CREATIONS, CATEGORIES } from '../data/coffeeData.js';

gsap.registerPlugin(ScrollTrigger);

export default function BrewShowcase() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [selectedIds, setSelectedIds] = useState({
    signature: 'asap-gula-aren',
    manual: 'gayo-pantan',
    espresso: 'cortado-tembaga',
  });

  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const photoRef = useRef(null);
  const metaRef = useRef(null);
  const placardRef = useRef(null);
  const isFirstCategoryRender = useRef(true);
  const isFirstItemRender = useRef(true);

  const visibleCreations = BREW_CREATIONS.filter(
    (item) => item.category === activeCategory,
  );

  const activeItem =
    visibleCreations.find((item) => item.id === selectedIds[activeCategory]) ??
    visibleCreations[0];

  const handleSelectItem = (itemId) => {
    setSelectedIds((prev) => ({ ...prev, [activeCategory]: itemId }));
  };

  // ScrollTrigger entrance for the section
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.menu-heading', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.menu-row-item', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from(placardRef.current, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: placardRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Stagger animation when switching category tabs
  useEffect(() => {
    if (isFirstCategoryRender.current) {
      isFirstCategoryRender.current = false;
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !listRef.current) return;

    const rows = listRef.current.querySelectorAll('.menu-row-item');
    gsap.fromTo(
      rows,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    );
  }, [activeCategory]);

  // Smooth GSAP curtain + scale reveal when switching active drink
  useEffect(() => {
    if (isFirstItemRender.current) {
      isFirstItemRender.current = false;
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        {
          clipPath: 'inset(7% 0% 0% 0%)',
          scale: 1.07,
          opacity: 0.4,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: 'auto',
        },
      );
    }

    if (metaRef.current) {
      gsap.fromTo(
        metaRef.current.children,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        },
      );
    }
  }, [activeItem.id]);

  // Subtle tactile 3D tilt on the Tasting Placard (desktop fine pointer only)
  useEffect(() => {
    const card = placardRef.current;
    if (!card) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const rotateXTo = gsap.quickTo(card, 'rotateX', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const rotateYTo = gsap.quickTo(card, 'rotateY', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const onMove = (event) => {
      const rect = card.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      rotateXTo(-relY * 4.5);
      rotateYTo(relX * 4.5);
    };

    const onLeave = () => {
      rotateXTo(0);
      rotateYTo(0);
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    return () => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="ambient-warmth mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="menu-heading flex flex-col gap-8 border-b border-ivory/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-4xl font-normal tracking-tight text-ivory sm:text-5xl">
            Menu Seduh Malam
          </h2>
          <p className="mt-2.5 text-sm text-sand">
            Diracik satu per satu di meja bar, dari biji yang disangrai tiap
            pekan.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Kategori menu seduh"
          className="flex flex-wrap gap-8"
        >
          {CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="menu-panel"
                onClick={() => setActiveCategory(category.id)}
                className={`pressable relative cursor-pointer pb-2.5 text-sm transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber ${
                  isActive ? 'text-ivory' : 'text-sand hover:text-ivory/85'
                }`}
              >
                {category.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-px bg-amber transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory}`}
        className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14"
      >
        {/* Left: Tactile Evening Bar Menu */}
        <div
          ref={listRef}
          className="divide-y divide-ivory/10 border-b border-ivory/10 lg:col-span-7"
        >
          {visibleCreations.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectItem(item.id)}
                onMouseEnter={() => handleSelectItem(item.id)}
                className={`menu-row-item menu-row pressable relative block w-full cursor-pointer border-l-2 py-7 pr-4 pl-5 text-left focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-amber sm:py-8 sm:pl-6 ${
                  isSelected
                    ? 'border-amber bg-timber/70'
                    : 'border-transparent hover:bg-timber/35'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-3xl font-normal text-ivory sm:text-[2.15rem]">
                    {item.name}
                  </h3>
                  <span className="text-xs text-amber">{item.method}</span>
                </div>

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-sand">
                  {item.tagline}
                </p>

                <p className="mt-3 font-display text-[17px] text-ivory/80 italic">
                  {item.notes}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Framed Tasting Placard with GSAP reveal & subtle 3D tilt */}
        <aside className="lg:col-span-5" style={{ perspective: '1000px' }}>
          <div
            ref={placardRef}
            className="border border-ivory/10 bg-timber/80 p-5 will-change-transform sm:p-6 lg:sticky lg:top-28"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-espresso">
              <img
                ref={photoRef}
                src={activeItem.image}
                alt={activeItem.name}
                className="photo-warm h-full w-full object-cover"
              />
            </div>

            <div ref={metaRef} className="mt-6 space-y-3.5">
              <div className="flex items-baseline justify-between gap-3 border-b border-ivory/10 pb-3">
                <p className="font-display text-2xl text-ivory">
                  {activeItem.name}
                </p>
                <span className="text-xs text-amber">{activeItem.method}</span>
              </div>

              <p className="text-xs text-sand">{activeItem.origin}</p>

              <p className="text-sm leading-relaxed text-ivory/85">
                {activeItem.description}
              </p>

              <p className="border-t border-ivory/10 pt-4 font-display text-lg leading-snug text-sand italic">
                “{activeItem.baristaNote}”
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
