import { useState } from 'react';
import Icon from '../Icon';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer id="early-access" className="footer">
      <div className="container">
        <div className="footer__cta reveal">
          <div className="footer__cta-copy">
            <h2 className="footer__cta-title">Be first to experience CH₂.</h2>
            <p className="footer__cta-text">
              Join customers, merchants, and partners waiting for launch updates across Nigeria.
            </p>
          </div>
          {submitted ? (
            <div className="footer__success" role="status">
              <Icon name="check" size={20} />
              <span>You’re on the list. We’ll notify you ahead of launch.</span>
            </div>
          ) : (
            <form className="footer__form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="footer__input"
                aria-label="Email address"
              />
              <button type="submit" className="footer__submit">
                Join Waitlist <Icon name="arrow" size={16} />
              </button>
            </form>
          )}
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">© {new Date().getFullYear()} Shittu Business Hub Ltd (SBH Afrique). All rights reserved.</p>
          <p className="footer__note">Regulated financial services are delivered via licensed partners and applicable approvals.</p>
        </div>
      </div>
    </footer>
  );
}
