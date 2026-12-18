import { useEffect, useState } from 'react';
import Icon from '../Icon';
import sbhLogoAzure from '../../assets/sbh-logo-azure.png';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" onClick={closeMenu}>
          <img
            src={sbhLogoAzure}
            className="navbar__mark"
            alt=""
            aria-hidden="true"
          />
          <span className="navbar__brand-text"><strong>Shittu Business Hub</strong></span>
        </a>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`} aria-label="Main navigation">
          <a href="#ecosystem" className="navbar__link" onClick={closeMenu}>Ecosystem</a>
          <a href="#ch2" className="navbar__link" onClick={closeMenu}>CH2 Platform</a>
          <a href="#escrow" className="navbar__link" onClick={closeMenu}>Escrow Protection</a>
          <a href="#early-access" className="navbar__cta" onClick={closeMenu}>
            Join Waitlist <Icon name="external" size={16} />
          </a>
        </nav>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  );
}
