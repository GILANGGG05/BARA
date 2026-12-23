import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ORIGINS } from '../data/coffeeData.js';

gsap.registerPlugin(ScrollTrigger);

export default function OriginsSection() {
  const [selectedOrigin, setSelectedOrigin] = useState(ORIGINS[0]);
  const sectionRef = useRef(null);
  const roastImgRef = useRef(null);
  const captionRef = useRef(null);
  const isFirstSelection = useRef(true);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.origins-intro', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.origin-row', {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.origins-list',
            start: 'top 80%',
            once: true,
          },
        });

        // Smooth scrubbed image parallax inside the framed roast photograph
        if (roastImgRef.current) {
          gsap.fromTo(
            roastImgRef.current,
            { yPercent: -8, scale: 1.16 },
            {
              yPercent: 8,
              scale: 1.16,
              ease: 'none',
              scrollTrigger: {
                trigger: '.origins-figure',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (isFirstSelection.current) {
      isFirstSelection.current = false;
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !captionRef.current) return;

    gsap.fromTo(
      captionRef.current,
      { y: 6, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out', overwrite: 'auto' },
    );
  }, [selectedOrigin.id]);

  return (
    <section ref={sectionRef} id="biji" className="bg-linen text-roast">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="origins-intro lg:col-span-5">
            <h2 className="font-display text-4xl leading-[1.06] font-normal tracking-tight text-roast sm:text-5xl">
              Biji dari Tiga Dataran Tinggi
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-roast-muted sm:text-[15px]">
              Kami bekerja langsung dengan petani dan prosesor skala mikro di
              Aceh, Flores, dan Jawa Timur. Disangrai kecil tiga kilogram per
              tumpukan, lalu diistirahatkan tujuh hari sebelum diseduh.
            </p>

            <figure className="origins-figure mt-9 border border-roast/12 bg-linen-deep/60 p-4">
              <div className="aspect-[4/3] w-full overflow-hidden bg-roast">
                <img
                  ref={roastImgRef}
                  src="/images/roast.jpg"
                  alt="Biji Arabika sangrai segar dari tungku BARA"
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
              <figcaption
                ref={captionRef}
                className="mt-3.5 text-xs text-roast-muted"
              >
                <span className="font-medium text-roast">
                  {selectedOrigin.region}
                </span>{' '}
                · {selectedOrigin.meta}
              </figcaption>
            </figure>
          </div>

          <div className="origins-list divide-y divide-roast/12 border-y border-roast/12 lg:col-span-7 lg:mt-2">
            {ORIGINS.map((origin) => {
              const isSelected = origin.id === selectedOrigin.id;
              return (
                <button
                  key={origin.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedOrigin(origin)}
                  className={`origin-row menu-row pressable block w-full cursor-pointer border-l-2 py-7 pr-4 pl-5 text-left focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-amber sm:py-8 sm:pl-6 ${
                    isSelected
                      ? 'border-amber bg-linen-deep/75'
                      : 'border-transparent hover:bg-linen-deep/40'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl font-normal text-roast">
                      {origin.region}
                    </h3>
                    <span className="text-xs text-roast-muted">
                      {origin.province}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-roast-muted">
                    {origin.meta}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-roast/85">
                    {origin.notes}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
