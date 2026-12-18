import Icon from '../Icon';
import { CH2_CAPABILITIES } from '../../data/content';
import './PlatformCH2.css';

export default function PlatformCH2() {
  return (
    <section id="ch2" className="platform">
      <div className="container platform__grid">
        <div className="platform__intro reveal">
          <span className="section-label">Flagship Fintech</span>
          <h2 className="section-title">CH2 connects everyday bills to ethical finance.</h2>
          <p className="section-subtitle">
            Built to serve both SBH subsidiaries and approved external Shariah-compliant
            businesses—giving customers the speed of a modern fintech app without compromising
            on transparency or contract discipline.
          </p>
        </div>
        <div className="platform__features">
          {CH2_CAPABILITIES.map((item, idx) => (
            <div key={item.id} className={`platform__item reveal reveal--delay-${(idx % 2) + 1}`}>
              <div className="platform__icon-wrap"><Icon name={item.icon} size={20} /></div>
              <h3 className="platform__item-title">{item.title}</h3>
              <p className="platform__item-desc">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
