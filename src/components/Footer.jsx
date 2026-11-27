import React from 'react';
import logo from '../assets/images/bharat-logo png.png';
import dreamzLogo from '/src/assets/images/dreamz_logo.jpg';

const phoneNumber = '919876543210'; // Replace with your real WhatsApp / phone number
const emailAddress = 'info@bharatdesignershow.com'; // Replace with your real email

const explore = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Designers', href: '/designers' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Sponsors', href: '/sponsors' },
  { name: 'Registration', href: '/registration' },
  { name: 'Contact', href: '/contact' },
];

const seasons = [
  { name: 'Season 1', href: '/season1' },
  { name: 'Season 2', href: '/season2' },
  { name: 'Season 3', href: '/season3' },
];

const talent = [
  { name: 'Models', href: '/models' },
  { name: 'Show Directors', href: '/show-directors' },
  { name: 'Hair and Makeup', href: '/hair-and-makeup' },
  { name: 'Model Manager', href: '/model-manager' },
  { name: 'Backstage Managers', href: '/backstage-managers' },
  { name: 'Stylists', href: '/stylists' },
];

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bharat_designer_show/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${phoneNumber}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com', // Replace with your page link
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
      </svg>
    ),
  },
];

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <p className="bds-ft-gold-text mb-5 text-sm font-bold">{title}</p>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.name}>
            <a href={l.href} className="text-white/70 transition hover:text-[#f5d35e]">
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{ fontFamily: '"Manrope", Arial, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;700&display=swap');
        .bds-ft-d { font-family: "Anton", Impact, sans-serif; }
        .bds-ft-gold-bg {
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
        }
        .bds-ft-gold-text {
          background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>

      {/* ═════ Metallic Gold call-to-action band ═════ */}
      <div className="bds-ft-gold-bg px-5 py-14 text-black md:px-10 md:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="bds-ft-d max-w-3xl text-5xl uppercase leading-[.92] md:text-8xl">
            The next season starts with you.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="/registration"
              className="rounded-full bg-black px-8 py-4 text-sm font-bold text-[#f5d35e] transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Register now
            </a>
            <a
              href="/contact"
              className="rounded-full border-2 border-black px-8 py-4 text-sm font-bold transition hover:bg-black hover:text-[#f5d35e]"
            >
              Contact us
            </a>
          </div>
        </div>
      </div>

      {/* ═════ Links ═════ */}
      <div className="bg-black text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="/" aria-label="Bharat Designer Show home">
              <img src={logo} alt="Bharat Designer Show" className="h-20 object-contain" />
            </a>
            <p className="mt-5 max-w-xs leading-relaxed text-white/65">
              Three seasons. One runway for emerging and established Indian designers.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c99824]/60 text-[#f5d35e] transition hover:bg-[#c99824] hover:text-black"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <Column title="Explore" links={explore} />

          <div className="space-y-10">
            <Column title="Seasons" links={seasons} />
          </div>

          <Column title="Talent" links={talent} />

          {/* Contact + organiser */}
          <div>
            <p className="bds-ft-gold-text mb-5 text-sm font-bold">Get in touch</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition hover:text-[#f5d35e]"
                >
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`tel:+${phoneNumber}`} className="text-white/70 transition hover:text-[#f5d35e]">
                  Call us
                </a>
              </li>
              <li>
                <a href={`mailto:${emailAddress}`} className="text-white/70 transition hover:text-[#f5d35e]">
                  Email us
                </a>
              </li>
            </ul>

            <p className="bds-ft-gold-text mb-4 mt-10 text-sm font-bold">Organised by</p>
            <a
              href="https://www.dreamzproductionhouse.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >
              <img
                src={dreamzLogo}
                alt="Dreamz Production House"
                className="h-14 w-14 rounded-full border border-[#c99824]/50 object-contain"
              />
              <span className="text-sm text-white/70 transition group-hover:text-[#f5d35e]">
                Dreamz Production
                <br />
                House ↗
              </span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-white/50 md:px-10">
            <p>© {new Date().getFullYear()} Bharat Designer Show. All rights reserved.</p>
            <p>
              Organised by <span className="bds-ft-gold-text font-medium">Dreamz Production House</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;