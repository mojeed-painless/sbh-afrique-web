import { ESCROW_STEPS } from '../../data/content';
import './EscrowFlow.css';

export default function EscrowFlow() {
  return (
    <section id="escrow" className="escrow">
      <div className="container">
        <div className="escrow__header reveal">
          <span className="escrow__label">Buyer &amp; Merchant Protection</span>
          <h2 className="escrow__title">Paid only when the goods are received and confirmed.</h2>
        </div>
        <div className="escrow__steps">
          {ESCROW_STEPS.map((item, idx) => (
            <div key={item.step} className={`escrow__step reveal reveal--delay-${idx + 1}`}>
              <span className="escrow__step-num">{item.step}</span>
              <h3 className="escrow__step-title">{item.title}</h3>
              <p className="escrow__step-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
