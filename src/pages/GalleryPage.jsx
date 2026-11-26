import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Meta from '../components/Meta.jsx';

// --- Import Videos ---
import g1 from '../assets/videos/g1.mp4';

// Ramp Photos Imports
import ramp_img1 from '../assets/images/ramp/ramp1.JPG';
import ramp_img2 from '../assets/images/ramp/ramp2.JPG';
import ramp_img3 from '../assets/images/ramp/ramp3.JPG';
import ramp_img4 from '../assets/images/ramp/ramp4.JPG';
import ramp_img5 from '../assets/images/ramp/ramp5.JPG';
import ramp_img6 from '../assets/images/ramp/ram6.JPG';
import ramp_img7 from '../assets/images/ramp/ramp7.JPG';
import ramp_img8 from '../assets/images/ramp/ramp8.JPG';
import ramp_img9 from '../assets/images/ramp/ramp9.JPG';
import ramp_img10 from '../assets/images/ramp/ramp10.JPG';
import ramp_img11 from '../assets/images/ramp/ramp11.JPG';
import ramp_img12 from '../assets/images/ramp/ramp12.JPG';
import ramp_img13 from '../assets/images/ramp/ramp13.JPG';
import ramp_img14 from '../assets/images/ramp/ramp14.JPG';
import ramp_img15 from '../assets/images/ramp/ramp15.JPG';
import ramp_img16 from '../assets/images/ramp/ramp16.JPG';
import ramp_img17 from '../assets/images/ramp/ramp17.JPG';
import ramp_img18 from '../assets/images/ramp/ramp18.JPG';
import ramp_img19 from '../assets/images/ramp/ramp19.JPG';
import ramp_img20 from '../assets/images/ramp/ramp20.JPG';

const rampImages = [
  ramp_img1,
  ramp_img2,
  ramp_img3,
  ramp_img4,
  ramp_img5,
  ramp_img6,
  ramp_img7,
  ramp_img8,
  ramp_img9,
  ramp_img10,
  ramp_img11,
  ramp_img12,
  ramp_img13,
  ramp_img14,
  ramp_img15,
  ramp_img16,
  ramp_img17,
  ramp_img18,
  ramp_img19,
  ramp_img20,
];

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

function GalleryPage() {
  const containerRef = useRef(null);
  const { pageRef, progress } = useContinuousScrollMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('.b-sub', { opacity: 0, x: -20, duration: 0.8, ease: 'power2.out' })
        .from('.b-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' }, '-=0.4')
        .from('.b-line', { scaleY: 0, transformOrigin: 'top', duration: 0.8 }, '-=0.5');

      gsap.from('.reveal-img', {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.image-grid-section',
          start: 'top 80%',
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const setRefs = (el) => {
    containerRef.current = el;
    pageRef.current = el;
  };

  return (
    <>
      <Meta
        title="Event Gallery | Bharat Designer Show"
        description="Explore the official gallery of the Bharat Designer Show."
      />

      <style>{`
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

      <main ref={setRefs} className="min-h-screen overflow-hidden bg-black text-white">
        {/* --- Dynamic Video Banner --- */}
        <section className="relative flex h-[70vh] items-end overflow-hidden pb-20 md:h-[85vh]">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 h-full w-full object-cover opacity-60"
          >
            <source src={g1} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          <div
            data-scroll-item
            data-speed="0.05"
            className="container relative z-10 mx-auto px-8 md:px-16"
          >
            <h4 className="bds-gold-text b-sub mb-4 text-[10px] font-bold uppercase tracking-[0.6em] md:text-xs">
              Creative Visionaries
            </h4>
            <div className="b-title">
              <h1 className="text-6xl font-bold uppercase leading-[0.85] tracking-tighter md:text-9xl">
                EVENT
              </h1>
              <h1
                className="text-6xl font-bold uppercase leading-[0.85] tracking-tighter text-transparent md:text-9xl"
                style={{ WebkitTextStroke: '1px #e8be48' }}
              >
                GALLERY
              </h1>
            </div>
            <div className="b-line bds-gold-bg mt-8 ml-2 h-16 w-[2px]" />
          </div>
        </section>

        {/* --- Head Ramp Photos Section --- */}
        <section className="image-grid-section mx-auto max-w-screen-2xl px-6 py-16 sm:px-10 lg:px-16">
          <div className="mb-8" data-scroll-item data-speed="0.04">
            <p className="bds-gold-text text-xs uppercase tracking-[0.4em]">
              Season Two · Behind the runway
            </p>

            <h3 className="mt-3 font-serif text-3xl uppercase sm:text-4xl">
              Head Ramp Photos
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {rampImages.map((src, idx) => (
              <div
                key={`ramp-${idx}`}
                data-scroll-item
                data-speed={idx % 2 === 0 ? '0.03' : '-0.03'}
                className="bds-gold-border reveal-img group overflow-hidden border bg-zinc-950"
              >
                <img
                  src={src}
                  alt={`Head ramp photo ${idx + 1}`}
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default GalleryPage;