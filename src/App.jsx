import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrewShowcase from './components/BrewShowcase.jsx';
import { ArrowUpRightIcon } from './components/Icons.jsx';
import Navbar from './components/Navbar.jsx';
import OriginsSection from './components/OriginsSection.jsx';
import { BRAND } from './data/coffeeData.js';
import { getBarStatus } from './utils/barHours.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [status] = useState(getBarStatus);
  const rootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroGlowRef = useRef(null);
  const heroLinkRef = useRef(null);

  // GSAP choreographed hero entrance, ScrollTrigger parallax, and curtain reveals
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero opening choreography
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
          .fromTo(
            '.hero-bg',
            { scale: 1.09 },
            { scale: 1, duration: 1.5, ease: 'power2.out' },
            0,
          )
          .from(
            '.hero-line',
            {
              yPercent: 108,
              duration: 1.05,
              stagger: 0.12,
              ease: 'power4.out',
            },
            0.12,
          )
          .from(
            '.hero-sub',
            {
              y: 18,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
            },
            0.42,
          );

        // 2. Hero scrubbed scroll parallax
        gsap.to('.hero-bg', {
          yPercent: 16,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.hero-foreground', {
          y: -36,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // 3. Tentang Meja Seduh band reveal
        gsap.from('.about-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top 82%',
            once: true,
          },
        });

        // 4. Ruang Malam: curtain photo reveals + differential scroll parallax
        gsap.from('.space-heading', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#ruang',
            start: 'top 80%',
            once: true,
          },
        });

        gsap.fromTo(
          '.space-curtain',
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.space-grid',
              start: 'top 82%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          '.space-wide-img',
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '.space-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          '.space-portrait-col',
          { y: 26 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: '.space-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        // 5. Kunjungi footer staggered entrance
        gsap.from('.visit-col', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#kunjungi',
            start: 'top 85%',
            once: true,
          },
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // GSAP quickTo damped candlelight pointer glow + subtle magnetic hero link
  useEffect(() => {
    const section = heroSectionRef.current;
    const glow = heroGlowRef.current;
    const link = heroLinkRef.current;
    if (!section || !glow) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const xTo = gsap.quickTo(glow, 'x', { duration: 0.85, ease: 'power3.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 0.85, ease: 'power3.out' });

    const onPointerMove = (event) => {
      const rect = section.getBoundingClientRect();
      xTo(event.clientX - rect.left - 240);
      yTo(event.clientY - rect.top - 240);
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });

    let cleanupMagnetic = null;
    if (link) {
      const linkX = gsap.quickTo(link, 'x', { duration: 0.35, ease: 'power3.out' });
      const linkY = gsap.quickTo(link, 'y', { duration: 0.35, ease: 'power3.out' });

      const onLinkMove = (event) => {
        const rect = link.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.25;
        linkX(dx);
        linkY(dy);
      };

      const onLinkLeave = () => {
        gsap.to(link, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto',
        });
      };

      link.addEventListener('pointermove', onLinkMove, { passive: true });
      link.addEventListener('pointerleave', onLinkLeave);
      cleanupMagnetic = () => {
        link.removeEventListener('pointermove', onLinkMove);
        link.removeEventListener('pointerleave', onLinkLeave);
      };
    }

    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      cleanupMagnetic?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-espresso text-ivory">
      <Navbar />

      <main>
        {/* Full-Bleed Hero aligned with the photograph's natural left shadow */}
        <section
          ref={heroSectionRef}
          id="beranda"
          className="relative flex min-h-[96svh] items-end overflow-hidden"
        >
          <img
            src="/images/hero.jpg"
            alt="Seduhan kopi manual brew di meja bar BARA saat malam"
            className="hero-bg absolute inset-0 h-full w-full object-cover object-center brightness-[0.72] contrast-[1.05] sepia-[0.06] will-change-transform"
          />

          {/* Damped GSAP candlelight bloom following desktop cursor */}
          <div
            ref={heroGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[480px] w-[480px] rounded-full opacity-35 will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(199, 139, 86, 0.34) 0%, transparent 68%)',
              transform: 'translate3d(40vw, 25vh, 0)',
            }}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/55 to-espresso/15" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/50" />

          <div className="hero-foreground relative mx-auto flex w-full max-w-6xl flex-col justify-between gap-10 px-6 pb-16 sm:px-10 sm:pb-20 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h1 className="font-display text-5xl leading-[0.98] font-normal tracking-tight text-ivory sm:text-7xl lg:text-[5.25rem]">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">Malam yang</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">diseduh pelan.</span>
                </span>
              </h1>

              <p className="hero-sub mt-6 max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
                Kedai kopi malam dan roastery kecil di Cipete. Menyajikan kopi
                single origin nusantara setiap hari selepas matahari turun.
              </p>

              <div className="hero-sub mt-8">
                <a
                  ref={heroLinkRef}
                  href="#menu"
                  className="quiet-link pressable inline-block text-sm tracking-[0.06em] text-ivory hover:text-amber focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber"
                >
                  Lihat menu seduh malam ini
                </a>
              </div>
            </div>

            <div className="hero-sub border-t border-ivory/20 pt-4 text-xs text-ivory/80 md:border-t-0 md:border-l md:pt-0 md:pl-6 md:text-right">
              <p className="text-ivory">
                {BRAND.neighborhood}, {BRAND.region}
              </p>
              <p className="mt-1 text-sand">{BRAND.hoursLabel}</p>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Two-Column Opening Note */}
        <section className="about-section border-y border-ivory/10 bg-timber">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:items-baseline">
            <p className="about-reveal text-xs tracking-[0.14em] text-amber uppercase lg:col-span-4">
              Tentang Meja Seduh
            </p>
            <p className="about-reveal font-display text-2xl leading-[1.35] font-normal text-ivory/92 sm:text-4xl lg:col-span-8">
              Tidak ada tergesa di balik bar kami. Air ditimbang pelan, lampu
              diredupkan, dan piringan hitam berputar menemani aroma sangrai
              hingga pukul satu dini hari.
            </p>
          </div>
        </section>

        <BrewShowcase />
        <OriginsSection />

        {/* Nocturnal Space Photo Spread with GSAP curtain & differential parallax */}
        <section
          id="ruang"
          className="ambient-warmth mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="space-heading font-display text-4xl leading-[1.05] font-normal tracking-tight text-ivory sm:text-5xl lg:col-span-6">
              Ruang Malam di Cipete
            </h2>
            <p className="space-heading text-sm leading-relaxed text-sand sm:text-[15px] lg:col-span-6">
              Hanya empat belas kursi kayu jati menghadap meja seduh terbuka.
              Cahaya tembaga rendah, aroma espresso hangat, dan alunan jazz
              analog untuk menutup hari dengan tenang.
            </p>
          </div>

          <div className="space-grid mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            <figure className="space-curtain lg:col-span-8">
              <div className="aspect-[16/10] w-full overflow-hidden border border-ivory/10 bg-timber">
                <img
                  src="/images/bar.jpg"
                  alt="Suasana ruang malam di BARA Coffee Bar"
                  loading="lazy"
                  className="space-wide-img photo-warm h-full w-full object-cover will-change-transform"
                />
              </div>
              <figcaption className="mt-3 text-xs text-sand">
                Meja seduh terbuka, Cipete, Jakarta Selatan
              </figcaption>
            </figure>

            <div className="space-portrait-col flex flex-col gap-8 will-change-transform lg:col-span-4 lg:pt-12">
              <figure className="space-curtain">
                <div className="aspect-[4/5] w-full overflow-hidden border border-ivory/10 bg-timber">
                  <img
                    src="/images/latte.jpg"
                    alt="Cangkir kopi keramik hangat di atas meja kayu gelap"
                    loading="lazy"
                    className="photo-warm h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-sand">
                  Cangkir keramik yang dihangatkan sebelum dituang
                </figcaption>
              </figure>

              <div className="border-t border-ivory/10 pt-5 text-sm leading-relaxed text-sand">
                <p className="text-ivory">Empat belas kursi, tanpa bising.</p>
                <p className="mt-2">
                  Meja bar dirancang cukup dekat agar kamu bisa mencium uap
                  tuangan pertama dan berbincang santai soal karakter biji.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Grounded Visit & Location Band */}
        <section
          id="kunjungi"
          className="border-t border-ivory/10 bg-timber py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 md:grid-cols-3">
            <div className="visit-col">
              <p className="font-display text-2xl tracking-[0.22em] text-ivory uppercase">
                {BRAND.name}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand">
                {BRAND.subtitle}. Tanpa reservasi. Cukup datang, duduk di depan
                meja seduh, dan pilih kopi yang cocok untuk malammu.
              </p>
            </div>

            <div className="visit-col space-y-4 text-sm">
              <div>
                <p className="text-xs text-amber">Alamat</p>
                <p className="mt-1.5 text-ivory">{BRAND.addressLine1}</p>
                <p className="text-sand">{BRAND.addressLine2}</p>
              </div>

              <div>
                <p className="text-xs text-amber">Jam Buka</p>
                <p className="mt-1.5 text-ivory">
                  Setiap hari, {BRAND.hoursLabel}
                </p>
                <p className="mt-1 text-xs text-sand">{status.label}</p>
              </div>
            </div>

            <div className="visit-col flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs text-amber">Temukan Kami</p>
                <div className="flex flex-col items-start gap-2.5 text-sm">
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quiet-link inline-flex items-center gap-1.5 text-ivory hover:text-amber focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber"
                  >
                    <span>Petunjuk arah di Google Maps</span>
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="quiet-link inline-flex items-center gap-1.5 text-sand hover:text-ivory focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber"
                  >
                    <span>Instagram {BRAND.instagramHandle}</span>
                    <ArrowUpRightIcon />
                  </a>
                </div>
              </div>

              <p className="text-xs text-sand/75">
                © {new Date().getFullYear()} {BRAND.name} Coffee
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
