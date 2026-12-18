import Icon from '../Icon';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <span className="hero__eyebrow">Shittu Business Hub Ltd</span>
          <h1 className="hero__title">
            Real-economy growth, powered by <em>ethical</em> digital finance.
          </h1>
          <p className="hero__description">
            SBH Afrique connects three productive subsidiaries — Herbs &amp; Spices,
            Homes &amp; Properties, and Grain &amp; Gold — with <strong>CH2</strong>,
            our flagship Islamic fintech platform for escrow commerce, utility bills,
            and structured wealth building.
          </p>
          <div className="hero__actions">
            <a href="#early-access" className="hero__btn hero__btn--primary">
              Get Early Access to CH2 <Icon name="arrow" size={18} />
            </a>
            <a href="#ecosystem" className="hero__btn hero__btn--secondary">
              Explore the Group
            </a>
          </div>
          <div className="hero__meta">
            <div className="hero__meta-item">
              <Icon name="shield" size={18} className="hero__meta-icon" />
              <span>Escrow-protected commerce</span>
            </div>
            <div className="hero__meta-item">
              <Icon name="phone" size={18} className="hero__meta-icon" />
              <span>Everyday utility &amp; bill payments</span>
            </div>
          </div>
        </div>

        <div className="hero__visual reveal reveal--delay-2" aria-label="CH2 app preview">
          <div className="hero__phone">
            <div className="hero__phone-header">
              <span className="hero__phone-brand">CH2</span>
              <span className="hero__phone-badge">Shariah-Aligned</span>
            </div>
            <div className="hero__balance-card">
              <span className="hero__balance-label">Escrow Protected Balance</span>
              <strong className="hero__balance-value">₦485,000.00</strong>
              <span className="hero__balance-note">Released only after confirmation</span>
            </div>
            <div className="hero__quick-row">
              <div className="hero__quick-item"><span className="hero__quick-dot" /><span>Utility Payments</span></div>
              <div className="hero__quick-item"><span className="hero__quick-dot hero__quick-dot--gold" /><span>Bill Payments</span></div>
            </div>
            <div className="hero__activity">
              <div className="hero__activity-row">
                <div><p className="hero__activity-title">Shittu Herbs Order #1042</p><span className="hero__activity-sub">In Escrow • Awaiting Delivery</span></div>
                <strong className="hero__activity-amt">₦24,500</strong>
              </div>
              <div className="hero__activity-row">
                <div><p className="hero__activity-title">Utility Bill Payment</p><span className="hero__activity-sub">Delivered Instantly</span></div>
                <strong className="hero__activity-amt hero__activity-amt--ok">Done</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
