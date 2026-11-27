import React from 'react';
import Meta from '../components/Meta.jsx';

import dreamzLogo from '../assets/images/dreamz_logo.jpg';
import season1HeroImg from '../assets/images/hero/230A1957.jpg';
import season2Img from '../assets/images/season2/IMG_5236.JPG';
import season3AboutImg from '../assets/images/bds-aboutus.webp';
import aboutRunwayImg from '../assets/images/hero/230A1927.jpg';

import moment1 from '../assets/images/Image-329.jpg';
import moment2 from '../assets/images/Image-752.jpg';
import moment3 from '../assets/images/img000.jpg';
import moment4 from '../assets/images/Image-182.jpg';
import moment5 from '../assets/images/Image-183.jpg';
import moment6 from '../assets/images/Image-330.jpg';
import moment7 from '../assets/images/Image-331.jpg';
import moment8 from '../assets/images/Image-332.jpg';
import moment9 from '../assets/images/Image-178.jpg';
import moment10 from '../assets/images/Image-189.jpg';

const ACCENT = '#d4af37';
const S1 = season1HeroImg;
const S2 = season2Img;
const S3 = season3AboutImg;

const pickedRampPhotos = [
  season1HeroImg,
  season2Img,
  aboutRunwayImg,
  '/hero/_Y7A7024.JPG',
  '/hero/_Y7A7029.JPG',
   '/hero/s3r1.JPG',
  '/hero/s3r2.JPG',
  '/hero/s3r6.JPG',
  '/hero/s32.JPG',
  '/hero/s33.JPG',
  '/hero/_Y7A7126.jpg',
  '/hero/_Y7A7433.JPG',
  '/hero/_Y7A7483.JPG',
  '/hero/IMG_6336 (1).JPG',
  '/hero/_Y7A7866.JPG',
  '/hero/sb5.JPG',
  '/hero/230A1252.JPG',
  '/hero/230A1923.jpg',
  '/hero/sbb3.JPG',
  '/hero/230A2025.JPG',
 
  '/hero/s34.JPG',
  '/hero/s35.JPG',
  '/hero/s36.JPG',
  '/hero/s38.JPG',
].map((path) => (typeof path === 'string' && path.startsWith('/') ? encodeURI(path) : path));

const totalGalleryCount = pickedRampPhotos.length;
const galleryTileSpans = [
  'col-span-2 row-span-2',
  '',
  'row-span-2',
  '',
  'col-span-2',
  '',
  'row-span-2',
  '',
  '',
  'col-span-2',
  '',
  '',
  'row-span-2',
  '',
  '',
  'col-span-2',
  '',
  '',
  'row-span-2',
  '',
  '',
  '',
  '',
  '',
];


/* Facts checked against press coverage. Confirm Season 3 exact dates. */
const seasons = [
  {
    no: '01',
    city: 'Noida',
    when: 'January 2025',
    line: 'The first runway. Established and emerging designers, with Dubai Beauty School on makeup.',
    image: S1,
  },
  {
    no: '02',
    city: 'Noida Film City',
    when: '29–31 August 2025',
    line: 'An all-white theme, and India’s first pre-bidding format: designers chose their own models.',
    image: S2,
  },
  {
    no: '03',
    city: 'Delhi',
    when: '2026',
    line: 'No fixed theme, complete creative freedom. Prince Narula, Celina Jaitly and Miss Universe India 2026 Kaziah Liz Mejo walked the ramp.',
    image: S3,
  },
];

/* Images from public/hero */
const heroImages = [
  '/hero/saa5.JPG',
  '/hero/saa4.JPG',
  '/hero/saa8.JPG',
  '/hero/sbb3.JPG',
  '/hero/s3a.JPG',
  '/hero/season31.JPG',
  '/hero/230A1374.jpg',
  '/hero/230A1849.JPG',
  '/hero/sa2.JPG',
  '/hero/sa3.JPG',
  '/hero/s32.JPG',
  '/hero/s33.JPG',
  '/hero/s34.JPG',
  '/hero/s35.JPG',
  '/hero/s37.JPG',
  '/hero/s310.JPG',
  '/hero/IMG_6336 (1).JPG',
].map((path) => encodeURI(path));

/* Hero: two photo columns using only the public/hero folder images */
const colA = heroImages.filter((_, idx) => idx % 2 === 0);
const colB = heroImages.filter((_, idx) => idx % 2 !== 0);

const moments = [
  { id: 'DUguoa8kyyv', img: moment1, span: 'md:col-span-2 md:row-span-2' },
  { id: 'DTZ98X-ETFy', img: moment2, span: '' },
  { id: 'DSwwBTekbKe', img: moment3, span: '' },
  { id: 'DRw_aFIjJlp', img: moment4, span: 'md:row-span-2' },
  { id: 'DSP7N4eCRBS', img: moment5, span: '' },
  { id: 'DP8qS-BEWbT', img: moment6, span: '' },
  { id: 'DP8K3ExEbFZ', img: moment7, span: 'md:col-span-2' },
  { id: 'DP8LsMgkYOQ', img: moment8, span: '' },
  { id: 'DPLp64_EbJh', img: moment9, span: '' },
  { id: 'DPywk1KD0wr', img: moment10, span: '' },
];

/* Your original two testimonials. Replace with real guest quotes before launch. */
const testimonials = [
  {
    name: 'Ananya Sharma',
    role: 'Visionary Creator',
    quote:
      'Bharat Designer Show is not just a stage; it is a cultural movement. It’s where our heritage breathes through every thread of modern couture.',
  },
  {
    name: 'Vikram Mehta',
    role: 'Couture Specialist',
    quote:
      'The energy and the attention to detail at this show are unmatched. It provides the perfect bridge between tradition and global trends.',
  },
];

/* Verified from press coverage. Add your own sponsors here (name, role, optional logo import). */
const partners = [
  { name: 'Dubai Beauty School', role: 'Official makeup partner', logo: null },
  { name: 'Dreamz Production House', role: 'Organiser', logo: dreamzLogo },
];
const press = ['Outlook India', 'The Hans India', 'Deccan Chronicle', 'Asianet Newsable', 'Fashion Value Chain'];

const IG = 'https://www.instagram.com/bharat_designer_show/reels/';

function useContinuousScrollMotion() {
  const pageRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateMotion = () => {
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight - vh;
      const scrollY = window.scrollY;

      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      );

      const items = document.querySelectorAll('[data-scroll-item]');
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute('data-speed') || '0.06');
        const axis = el.getAttribute('data-axis') || 'y';
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh, Math.min(vh, centerOffset));
        const shift = -clamped * speed;

        if (axis === 'x') {
          el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        } else {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      });

      rafId = null;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateMotion);
      }
    };

    updateMotion();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { pageRef, progress };
}

function BrandCard({ item }) {
  return (
    <div className="bds-gold-border flex h-24 w-64 shrink-0 items-center gap-4 rounded-2xl border bg-black/90 px-5 py-3 shadow-lg transition hover:border-[#f5d35e] md:h-28 md:w-72">
      {item.logo ? (
        <img
          src={item.logo}
          alt={item.name}
          className="h-12 w-12 shrink-0 rounded-full border border-[#d4af37]/40 object-cover"
        />
      ) : (
        <span className="bds-gold-bg bds-d flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-semibold text-black">
          {item.name.charAt(0)}
        </span>
      )}
      <div className="min-w-0">
        <span className="bds-gold-text block text-[10px] font-semibold uppercase tracking-[0.25em]">
          {item.tag}
        </span>
        <p className="mt-1 truncate text-sm font-medium text-white md:text-base">{item.name}</p>
      </div>
    </div>
  );
}

function HomePage() {
  const [tab, setTab] = React.useState(2);
  const s = seasons[tab];
  const [playing, setPlaying] = React.useState(null);
  const [ti, setTi] = React.useState(0);
  const n = testimonials.length;
  const [active, setActive] = React.useState(0);
  const total = moments.length;
  const hold = React.useRef(false);
  const touchX = React.useRef(0);
  const playingRef = React.useRef(null);
  playingRef.current = playing;

  const [brandFilter, setBrandFilter] = React.useState('all');

  const allBrandItems = React.useMemo(
    () => [
      ...partners.map((p) => ({ tag: p.role, name: p.name, logo: p.logo, kind: 'partner' })),
      ...press.map((name) => ({ tag: 'Press', name, logo: null, kind: 'press' })),
    ],
    []
  );

  const filteredBrands = React.useMemo(() => {
    if (brandFilter === 'all') return allBrandItems;
    return allBrandItems.filter((item) => item.kind === brandFilter);
  }, [allBrandItems, brandFilter]);

  const filteredBrandsReversed = React.useMemo(
    () => [...filteredBrands].reverse(),
    [filteredBrands]
  );

  const { pageRef, progress } = useContinuousScrollMotion();

  const go = (d) => {
    setPlaying(null);
    setActive((v) => (v + d + total) % total);
  };

  /* Reels deal themselves: the centre card advances every few seconds */
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!hold.current && !playingRef.current) setActive((v) => (v + 1) % total);
    }, 3200);
    return () => clearInterval(id);
  }, [total, active]);

  /* Testimonials cycle on their own */
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setTi((v) => (v + 1) % n), 7000);
    return () => clearInterval(id);
  }, [n, ti]);

  return (
    <>
      <Meta
        title="Bharat Designer Show | Three Seasons of Indian Fashion"
        description="Bharat Designer Show by Dreamz Production House. Three seasons, one runway for Indian designers."
      />

      <style>{`
        @keyframes bds-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes bds-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        @keyframes bds-tick { to { transform: translateX(-50%); } }
        @keyframes bds-tickr { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes bds-sway { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
        .bds-pass { transform-origin: top center; }
        .bds-pass:hover { animation-play-state: paused; }
        @keyframes bds-spin { to { transform: rotate(360deg); } }
        .bds-cols:hover .bds-col { animation-play-state: paused; }
        .bds-brand-track:hover { animation-play-state: paused; }

        /* Brushed Metallic Gold matching reference texture */
        .bds-gold-bg {
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
        }
        .bds-gold-text {
          background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .bds-gold-border {
          border-color: rgba(217, 167, 56, 0.45);
        }

        [data-scroll-item] {
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .bds-col, .bds-tick, .bds-brand-track, .bds-spin, .bds-pass { animation: none !important; }
          [data-scroll-item] { transform: none !important; transition: none !important; }
        }
      `}</style>

      {/* Top Scroll Progress Line */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div
          className="bds-gold-bg h-full transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div ref={pageRef} className="bds-b bg-black font-normal text-white">
        {/* ═════ HERO: full-screen panel + moving photo wall ═════ */}
        <section className="grid w-full flex-1 md:grid-cols-2">
          <div
            data-scroll-item
            data-speed="0.05"
            className="order-2 flex flex-col justify-center px-5 pb-10 pt-8 md:order-1 md:px-12 md:pt-24 lg:px-16"
          >
            <p className="bds-gold-text mb-4 text-[10px] font-bold uppercase tracking-[0.5em]">
              Dreamz Production House presents
            </p>
            <h1 className="bds-d text-5xl uppercase leading-[.96] sm:text-6xl md:text-7xl">
              Bharat
              <br />
              Designer
              <br />
              <span className="bds-gold-bg mt-1 inline-block px-3 text-black">Show</span>
            </h1>
            <p className="mt-6 max-w-sm text-sm font-light leading-7 text-white/60 md:text-base">
              Three seasons. One runway for emerging and established Indian designers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d35e]"
              >
                Register your interest
              </a>
              <a
                href="#seasons"
                className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20"
              >
                Explore the seasons
              </a>
            </div>
          </div>

          <div className="bds-cols relative order-1 grid h-[58svh] grid-cols-2 gap-3 overflow-hidden bg-black p-3 pt-20 md:order-2 md:h-auto md:max-h-[calc(100dvh-48px)] md:pt-3">
            {[colA, colB].map((col, ci) => (
              <div key={ci} className="overflow-hidden">
                <div
                  className="bds-col flex flex-col gap-3"
                  style={{ animation: `${ci ? 'bds-down' : 'bds-up'} 95s linear infinite` }}
                >
                  {[...col, ...col].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={i < col.length ? 'Bharat Designer Show' : ''}
                      aria-hidden={i >= col.length}
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  ))}
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent" />
          </div>
        </section>

        {/* ═════ TICKER ═════ */}
        <div
          className="bds-gold-border shrink-0 overflow-hidden border-y bg-black py-3 text-[#e8be48]"
          aria-hidden="true"
        >
          <div
            className="bds-tick flex w-max gap-10 whitespace-nowrap"
            style={{ animation: 'bds-tick 30s linear infinite' }}
          >
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="bds-d text-lg uppercase md:text-xl">
                Noida 2025 ✦ Noida Film City 2025 ✦ Delhi 2026 ✦ Dreamz Production House ✦
              </span>
            ))}
          </div>
        </div>

        {/* ═════ ABOUT: Clean Luxury Editorial ═════ */}
        <section className="border-y border-white/10 bg-[#0b0b0b] px-5 py-16 text-white md:px-10 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6" data-scroll-item data-speed="0.07">
              <div className="bds-gold-border relative overflow-hidden border p-2">
                <img
                  src={aboutRunwayImg}
                  alt="Bharat Designer Show Runway"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-6" data-scroll-item data-speed="-0.05">
              <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.5em]">
                About the Show
              </p>

              <h2 className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                Come for the fashion.
                <br />
                <span className="bds-gold-text">Stay for the feeling.</span>
              </h2>

              <div className="bds-gold-bg my-7 h-px w-20" />

              <p className="text-sm font-light leading-7 text-white/60 md:text-base">
                Big ideas, beautiful designs, and the joy of being together. Bharat Designer Show brings
                art, culture, and fashion onto one stage—giving emerging and established Indian designers a
                true runway to shine.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                <div>
                  <p className="bds-d bds-gold-text text-2xl md:text-3xl">03</p>
                  <p className="mt-1 text-xs font-light uppercase tracking-wider text-white/60">Seasons</p>
                </div>
                <div>
                  <p className="bds-d bds-gold-text text-2xl md:text-3xl">100%</p>
                  <p className="mt-1 text-xs font-light uppercase tracking-wider text-white/60">Indian Couture</p>
                </div>
                <div>
                  <p className="bds-d bds-gold-text text-2xl md:text-3xl">1</p>
                  <p className="mt-1 text-xs font-light uppercase tracking-wider text-white/60">Grand Stage</p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="/gallery"
                  className="bds-gold-bg inline-block rounded-full px-8 py-3.5 text-sm font-medium text-black transition hover:brightness-110"
                >
                  See the gallery
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ SEASONS: pick a season, see it big ═════ */}
        <section id="seasons" className="bg-black px-5 py-16 text-white md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">
            <h2
              data-scroll-item
              data-speed="0.05"
              className="bds-d bds-gold-text mb-10 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl"
            >
              Three seasons.
              <br />
              One story.
            </h2>

            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div
                role="tablist"
                aria-label="Seasons"
                className="border-t-2 border-white/25"
                data-scroll-item
                data-speed="0.04"
              >
                {seasons.map((x, i) => (
                  <button
                    key={x.no}
                    role="tab"
                    aria-selected={tab === i}
                    type="button"
                    onClick={() => setTab(i)}
                    onMouseEnter={() => setTab(i)}
                    className={`flex w-full items-baseline gap-5 border-b-2 border-white/25 px-3 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d35e] ${
                      tab === i ? 'bds-gold-bg text-black' : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="bds-d text-2xl md:text-4xl">{x.no}</span>
                    <span className="bds-d text-2xl uppercase md:text-4xl">{x.city}</span>
                    <span className="ml-auto hidden text-sm font-light sm:block">{x.when}</span>
                  </button>
                ))}
              </div>

              <div
                className="border border-white/15 bg-zinc-950 p-3 text-white lg:-mt-40"
                data-scroll-item
                data-speed="-0.07"
              >
                <img
                  key={s.no}
                  src={s.image}
                  alt={`Season ${s.no}, ${s.city}`}
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-5 md:p-6">
                  <p className="bds-gold-text text-sm font-medium">
                    Season {s.no} · {s.when}
                  </p>
                  <p className="mt-2 text-sm font-light leading-7 text-white/60">{s.line}</p>
                  <a
                    href="/gallery"
                    className="bds-gold-text mt-3 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    Open the gallery →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ MOMENTS: reels on a rotating stage ═════ */}
        <section className="relative overflow-hidden bg-black py-16 md:py-24" aria-label="The moments">
          <span
            aria-hidden="true"
            data-scroll-item
            data-speed="-0.12"
            className="bds-d pointer-events-none absolute inset-x-0 top-56 z-0 select-none text-center text-7xl leading-none md:top-64 md:text-[10rem]"
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(217,167,56,.24)' }}
          >
            REELS
          </span>

          <div className="relative z-10 mx-auto max-w-[1400px]">
            <div
              className="mb-10 flex flex-wrap items-end justify-between gap-5 px-5 md:px-10"
              data-scroll-item
              data-speed="0.04"
            >
              <div>
                <h2 className="bds-d text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  The <span className="bds-gold-text">moments</span>
                </h2>
                <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/60 md:text-base">
                  Tap the centre reel to play it here. More on Instagram at @bharat_designer_show.
                </p>
              </div>
              <a
                href={IG}
                target="_blank"
                rel="noopener noreferrer"
                className="bds-gold-bg rounded-full px-6 py-3 text-sm font-medium text-black transition hover:brightness-110"
              >
                Follow on Instagram
              </a>
            </div>

            <div
              className="relative mx-auto h-[420px] max-w-5xl sm:h-[460px] md:h-[500px]"
              style={{ perspective: '1200px' }}
              onPointerEnter={() => (hold.current = true)}
              onPointerLeave={() => (hold.current = false)}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              }}
            >
              {moments.map((m, i) => {
                let d = i - active;
                if (d > total / 2) d -= total;
                if (d < -total / 2) d += total;
                const ad = Math.abs(d);
                const centre = d === 0;
                return (
                  <div
                    key={m.id}
                    aria-hidden={!centre}
                    style={{
                      transform: `translateX(calc(-50% + ${d * 58}%)) scale(${1 - ad * 0.16}) rotateY(${
                        -d * 16
                      }deg)`,
                      zIndex: 10 - ad,
                      opacity: ad <= 2 ? 1 - ad * 0.22 : 0,
                      pointerEvents: ad <= 2 ? 'auto' : 'none',
                    }}
                    className={`absolute left-1/2 top-0 aspect-[9/16] w-[56vw] overflow-hidden rounded-3xl border-2 bg-neutral-900 transition-all duration-700 ease-out sm:w-[250px] md:w-[270px] ${
                      centre
                        ? 'border-[#e8be48] shadow-[0_0_60px_rgba(217,167,56,.32)]'
                        : 'border-white/10'
                    }`}
                  >
                    {centre && playing === m.id ? (
                      <iframe
                        src={`https://www.instagram.com/reel/${m.id}/embed/`}
                        title={`Bharat Designer Show reel ${i + 1}`}
                        allow="autoplay; encrypted-media; fullscreen"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full bg-black"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => (centre ? setPlaying(m.id) : setActive(i))}
                        tabIndex={centre ? undefined : -1}
                        aria-label={centre ? `Play reel ${i + 1}` : `Show reel ${i + 1}`}
                        className="group absolute inset-0 block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e]"
                      >
                        <img src={m.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                        <span
                          className={`absolute inset-0 ${
                            centre
                              ? 'bg-gradient-to-t from-black/70 via-transparent to-black/30'
                              : 'bg-black/55'
                          }`}
                        />
                        {centre && (
                          <>
                            <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-normal text-[#f5d35e] backdrop-blur-sm">
                              <svg
                                viewBox="0 0 24 24"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                              >
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                              </svg>
                              Reel
                            </span>
                            <span className="bds-gold-bg absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition group-hover:scale-110">
                              <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-black" />
                            </span>
                            <span className="absolute bottom-4 left-4 text-sm font-normal">Tap to play</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="relative mt-8 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous reel"
                className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20"
              >
                ←
              </button>
              <span className="bds-d bds-gold-text w-24 text-center text-xl">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next reel"
                className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20"
              >
                →
              </button>
            </div>
            <p className="relative mt-4 text-center">
              <a
                href={`https://www.instagram.com/reel/${moments[active].id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="bds-gold-text text-xs font-normal underline underline-offset-4"
              >
                Open this reel on Instagram ↗
              </a>
            </p>
          </div>
        </section>

        {/* ═════ TESTIMONIALS: a stack of cards that deals itself ═════ */}
        <section className="bds-gold-border overflow-hidden border-t bg-[#0b0b0b] px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div data-scroll-item data-speed="0.05">
              <h2 className="bds-d text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                Voices of the <span className="bds-gold-text">evening</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm font-light leading-7 text-white/60 md:text-base">
                A few words from the people who made it unforgettable.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setTi((ti - 1 + n) % n)}
                  aria-label="Previous testimonial"
                  className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setTi((ti + 1) % n)}
                  aria-label="Next testimonial"
                  className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20"
                >
                  →
                </button>
                <span className="bds-d bds-gold-text text-xl">
                  {String(ti + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div
              className="relative mr-6 h-[390px] md:h-[410px]"
              aria-live="polite"
              data-scroll-item
              data-speed="-0.06"
            >
              {testimonials.map((x, i) => {
                const off = (i - ti + n) % n;
                const front = off === 0;
                return (
                  <figure
                    key={x.name}
                    aria-hidden={!front}
                    onClick={() => setTi((ti + 1) % n)}
                    style={{
                      transform: front
                        ? 'none'
                        : `translate(${off * 22}px, ${off * 22}px) rotate(${off * 3}deg)`,
                      zIndex: n - off,
                      opacity: off > 2 ? 0 : 1,
                    }}
                    className={`absolute inset-0 flex cursor-pointer flex-col justify-between rounded-[2rem] p-7 transition-all duration-700 md:p-9 ${
                      front
                        ? 'bds-gold-bg text-black'
                        : 'bds-gold-border border bg-[#1a1a1a] text-white'
                    }`}
                  >
                    <span className="bds-d text-6xl leading-[.6]">“</span>
                    <blockquote className="text-lg font-light leading-relaxed md:text-2xl">{x.quote}</blockquote>
                    <figcaption className="flex items-center gap-4">
                      <span
                        className={`bds-d flex h-11 w-11 items-center justify-center rounded-full text-xl ${
                          front ? 'bg-black text-[#f5d35e]' : 'bds-gold-bg text-black'
                        }`}
                      >
                        {x.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{x.name}</span>
                        <span className="block text-xs font-light opacity-80">{x.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
{/* ═════ GALLERY: mosaic preview + full gallery CTA ═════ */}
      <section className="bds-gold-border border-t bg-black px-3 py-16 text-white md:px-6 md:py-24" aria-label="Gallery">
        <div className="mx-auto max-w-7xl">
          <div
            className="mb-10 flex flex-wrap items-end justify-between gap-6 px-2"
            data-scroll-item
            data-speed="0.04"
          >
            <div>
              <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.5em]">
                Gallery
              </p>
              <h2 className="bds-d mt-2 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                Every season, <span className="bds-gold-text">every look.</span>
              </h2>
              <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/60 md:text-base">
                A glimpse of the runway. See every photo and video in the full gallery.
              </p>
            </div>
            <a
              href="/gallery"
              className="bds-gold-bg group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d35e]"
            >
              View full gallery
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>

          <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[190px] md:auto-rows-[210px] md:grid-cols-4 md:gap-3">
            {pickedRampPhotos.map((src, i) => (
              <a
                key={`${src}-${i}`}
                href="/gallery"
                aria-label={`Open the gallery, photo ${i + 1}`}
                data-scroll-item
                data-speed={i % 2 === 0 ? '0.03' : '-0.03'}
                className={`bds-gold-border group relative block overflow-hidden rounded-xl border bg-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e] ${
                  galleryTileSpans[i] || ''
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-sm text-[#f5d35e] opacity-0 transition-all duration-500 group-hover:opacity-100">
                  ↗
                </span>
              </a>
            ))}

            <a
              href="/gallery"
              className="bds-gold-bg group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-xl p-5 text-black transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d35e] md:p-7"
            >
              <span className="text-xs font-medium uppercase tracking-[0.3em]">
                {`${totalGalleryCount} photos and videos`}
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="bds-d text-3xl uppercase leading-[.95] md:text-4xl">
                  See the
                  <br />
                  full gallery
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-xl text-[#f5d35e] transition-transform duration-300 group-hover:translate-x-1.5 md:h-14 md:w-14">
                  →
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
        {/* ═════ TRUSTED BRANDS: Creative Dual-Row Marquee + Filter ═════ */}
        <section
          className="bds-gold-border overflow-hidden border-t bg-[#0b0b0b] py-16 text-white md:py-24"
          aria-label="Trusted brands"
        >
          <div className="mx-auto max-w-[1400px] px-5 md:px-10" data-scroll-item data-speed="0.04">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.5em]">
                  Partners & Media Coverage
                </p>
                <h2 className="bds-d mt-2 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  Trusted <span className="bds-gold-text">brands</span>
                </h2>
                <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/60 md:text-base">
                  The partners and press that stood behind Bharat Designer Show across every season.
                </p>
              </div>

              {/* Subtle Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'partner', label: 'Partners' },
                  { key: 'press', label: 'Press' },
                ].map((pill) => {
                  const activeFilter = brandFilter === pill.key;
                  return (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setBrandFilter(pill.key)}
                      className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition ${
                        activeFilter
                          ? 'bds-gold-bg text-black'
                          : 'border border-white/15 bg-black/60 text-white/70 hover:border-[#c99824]/70 hover:text-white'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 1: Moves Left */}
          <div className="group relative mt-10 overflow-hidden">
            <div
              className="flex w-max gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]"
              style={{ animation: 'bds-tick 28s linear infinite' }}
            >
              {[...filteredBrands, ...filteredBrands, ...filteredBrands].map((item, i) => (
                <div
                  key={`r1-${i}`}
                  className="bds-gold-border flex items-center gap-3 rounded-full border bg-black/80 px-5 py-3"
                >
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  )}
                  <span className="bds-d text-lg uppercase text-white">{item.name}</span>
                  <span className="bds-gold-text text-[10px] font-medium uppercase tracking-widest">
                    · {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Moves Right */}
          <div className="group relative mt-4 overflow-hidden">
            <div
              className="flex w-max gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]"
              style={{ animation: 'bds-tickr 32s linear infinite' }}
            >
              {[...filteredBrandsReversed, ...filteredBrandsReversed, ...filteredBrandsReversed].map(
                (item, i) => (
                  <div
                    key={`r2-${i}`}
                    className="bds-gold-border flex items-center gap-3 rounded-full border bg-black/80 px-5 py-3"
                  >
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                    )}
                    <span className="bds-d text-lg uppercase text-white">{item.name}</span>
                    <span className="bds-gold-text text-[10px] font-medium uppercase tracking-widest">
                      · {item.tag}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;
