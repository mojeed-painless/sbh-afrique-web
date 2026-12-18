import Icon from '../Icon';
import { OPERATING_ARMS } from '../../data/content';
import sbhLogoDark from '../../assets/sbh-logo-dark.png';
import './Ecosystem.css';

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="ecosystem">
      <img
        src={sbhLogoDark}
        className="ecosystem__background-logo"
        alt=""
        aria-hidden="true"
      />
      <div className="container ecosystem__container">
        <div className="ecosystem__header reveal">
          <span className="section-label">The Corporate Group</span>
          <h2 className="section-title">Three real-economy engines under one standard.</h2>
          <p className="section-subtitle">
            Shittu Business Hub Ltd provides strategic direction, capital allocation,
            and governance across productive businesses designed for lasting value.
          </p>
        </div>
        <div className="ecosystem__list">
          {OPERATING_ARMS.map((arm, idx) => (
            <article key={arm.id} className={`ecosystem__card reveal reveal--delay-${idx + 1}`}>
              <div className="ecosystem__card-top">
                <span className="ecosystem__number">{arm.number}</span>
                <Icon name="external" size={20} className="ecosystem__icon" />
              </div>
              <span className="ecosystem__sector">{arm.sector}</span>
              <h3 className="ecosystem__name">{arm.name}</h3>
              <p className="ecosystem__desc">{arm.description}</p>
              <div className="ecosystem__tags">
                {arm.tags.map((tag) => <span key={tag} className="ecosystem__tag">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
