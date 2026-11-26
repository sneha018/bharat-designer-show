import React, { useState, useEffect } from 'react';
import logo from '../assets/images/bharat-logo.png';
import menuHeroImg from '../assets/images/hero/_Y7A7866.JPG';

const menuLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Season',
    isDropdown: true,
    subLinks: [
      { name: 'Season 1', href: '/season1' },
      { name: 'Season 2', href: '/season2' },
      { name: 'Season 3', href: '/season3' },
    ],
  },
  {
    name: 'Talent',
    isDropdown: true,
    subLinks: [
      { name: 'Models', href: '/models' },
      { name: 'Show Directors', href: '/show-directors' },
      { name: 'Hair and Makeup', href: '/hair-and-makeup' },
      { name: 'Model Manager', href: '/model-manager' },
      { name: 'Backstage Managers', href: '/backstage-managers' },
      { name: 'Stylists', href: '/stylists' },
    ],
  },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Designers', href: '/designers' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Sponsors', href: '/sponsors' },
  { name: 'Registration', href: '/registration' },
  { name: 'Contact', href: '/contact' },
];

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bharat_designer_show/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/919876543210',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
      </svg>
    ),
  },
];

function Socials() {
  return (
    <div className="flex items-center gap-3">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          title={s.name}
          aria-label={s.name}
          className="bds-gold-border flex h-10 w-10 items-center justify-center rounded-full border text-[#f5d35e] transition hover:bg-[#c99824] hover:text-black"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const path = typeof window !== 'undefined' ? window.location.pathname : '';

  const close = () => {
    setOpen(false);
    setOpenKey(null);
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600&display=swap');
        .bds-hd-d { font-family: "Cormorant Garamond", Georgia, serif; }
        .bds-hd-b { font-family: "Manrope", Arial, sans-serif; }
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
          border-color: rgba(217, 167, 56, 0.5);
        }
      `}</style>

      {/* ═════ TOP BAR ═════ */}
      <header className="bds-hd-b fixed left-0 top-0 z-[60] w-full bg-transparent">
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 md:px-8 md:py-3">
          <a href="/" onClick={close} aria-label="Bharat Designer Show home">
            <img src={logo} alt="Bharat Designer Show" className="h-14 object-contain md:h-20" />
          </a>

          <div className="flex items-center gap-3 md:gap-5">
            <a
              href="/registration"
              onClick={close}
              className="bds-gold-bg rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition hover:brightness-110 md:px-5 md:py-2.5"
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="bds-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="group flex items-center justify-center p-2"
            >
              <span className="relative block h-5 w-7">
                <span
                  className={`bds-gold-bg absolute left-0 h-[1.5px] w-7 transition-all duration-300 ${
                    open ? 'top-[9px] rotate-45' : 'top-[4px]'
                  }`}
                />
                <span
                  className={`bds-gold-bg absolute left-0 h-[1.5px] transition-all duration-300 ${
                    open ? 'top-[9px] w-7 -rotate-45' : 'top-[14px] w-5'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ═════ FULL-SCREEN MENU ═════ */}
      <div
        id="bds-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className="bds-hd-b fixed inset-0 z-[55] bg-black text-white"
        style={{
          clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
          visibility: open ? 'visible' : 'hidden',
          transition: `clip-path .8s cubic-bezier(.77,0,.18,1), visibility 0s linear ${open ? '0s' : '.8s'}`,
        }}
      >
        <div className="mx-auto grid h-full max-w-7xl gap-10 px-5 pb-6 pt-24 md:px-10 lg:grid-cols-[1.1fr_.9fr]">
          {/* Links */}
          <div className="min-h-0 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
            <ul>
              {menuLinks.map((link, i) => {
                const active = !link.isDropdown && link.href === path;
                const expanded = openKey === link.name;
                const row = 'group flex w-full items-center gap-4 border-b border-white/10 py-2.5 text-left transition-colors';
                const style = {
                  opacity: open ? 1 : 0,
                  transform: open ? 'none' : 'translateY(24px)',
                  transition: `opacity .6s ease ${open ? 250 + i * 45 : 0}ms, transform .6s ease ${open ? 250 + i * 45 : 0}ms`,
                };
                const label = (
                  <>
                    <span className="bds-gold-text w-6 shrink-0 text-[11px] font-medium tracking-widest">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`bds-hd-d text-2xl font-medium uppercase leading-none tracking-[0.08em] transition-colors sm:text-3xl ${
                        active || expanded ? 'bds-gold-text' : 'text-white/90 group-hover:text-[#f5d35e]'
                      }`}
                    >
                      {link.name}
                    </span>
                  </>
                );

                return (
                  <li key={link.name} style={style}>
                    {link.isDropdown ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setOpenKey(expanded ? null : link.name)}
                          className={row}
                        >
                          {label}
                          <span className="bds-gold-text ml-auto text-lg font-normal">{expanded ? '−' : '+'}</span>
                        </button>
                        {expanded && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              gap: '8px',
                              paddingTop: '8px',
                              paddingBottom: '12px',
                              paddingLeft: '40px',
                            }}
                          >
                            {link.subLinks.map((sub) => {
                              const subActive = sub.href === path;
                              return (
                                <a
                                  key={sub.name}
                                  href={sub.href}
                                  onClick={close}
                                  className={`text-xs font-medium uppercase tracking-[0.18em] transition ${
                                    subActive
                                      ? 'bds-gold-text font-semibold'
                                      : 'text-white/75 hover:text-[#f5d35e]'
                                  }`}
                                >
                                  {sub.name}
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <a href={link.href} onClick={close} className={row}>
                        {label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex items-center justify-between lg:hidden">
              <span className="text-xs font-normal text-white/50">Follow us</span>
              <Socials />
            </div>
          </div>

          {/* Feature panel (large screens) */}
          <aside className="hidden min-h-0 flex-col justify-between lg:flex">
            <img
              src={menuHeroImg}
              alt="Bharat Designer Show runway"
              className="bds-gold-border h-[62%] w-full rounded-t-full border-t object-cover object-top"
            />
            <div>
              <p className="bds-hd-d text-3xl font-medium uppercase leading-tight tracking-wide">
                Take your place <span className="bds-gold-text italic">in the story.</span>
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <a
                  href="/registration"
                  onClick={close}
                  className="bds-gold-bg rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:brightness-110"
                >
                  Register now
                </a>
                <Socials />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default Header;