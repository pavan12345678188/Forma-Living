import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function StoryPage() {
  return (
    <main className="page">
      <section className="brand-hero">
        <div>
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h1>
            Built slowly,
            <br />
            meant to <i>outlast us.</i>
          </h1>
          <p>
            FORMA Living began with a simple frustration: well-proportioned architectural furniture
            should not hide behind synthetic veneers, disposable foam, or opaque lead times. We
            partner directly with workshops in Mysuru, Jodhpur, Pune, Kochi, and Moradabad to build
            honest pieces tailored for calm, modern homes.
          </p>
        </div>
        <div className="brand-hero-img">
          <img src="/images/story-craft.jpg" alt="FORMA woodworking studio" />
        </div>
      </section>

      <section className="section metrics-band">
        <div>
          <strong>100%</strong>
          <span>FSC Certified Solid Hardwoods</span>
        </div>
        <div>
          <strong>5</strong>
          <span>Partner Craft Regions in India</span>
        </div>
        <div>
          <strong>0%</strong>
          <span>Single-Use Transit Plastics</span>
        </div>
        <div>
          <strong>12 yr</strong>
          <span>Maximum Structural Warranty</span>
        </div>
      </section>

      <section className="section timeline-story">
        <span className="eyebrow">OUR PROCESS</span>
        <h2>From timber board to your living room.</h2>
        <div className="process-grid">
          {[
            ['01', 'Material Selection', 'Quarter-sawn walnut, European oak, honed travertine, and OEKO-TEX® Belgian bouclé are selected for tonal calm and repairability.'],
            ['02', 'Precision & Handcraft', 'CNC accuracy meets traditional mortise-and-tenon joinery and hand-rubbed zero-VOC plant oils.'],
            ['03', 'Digital 3D Atelier', 'Before a single piece is cut, you inspect every dimension, dual finish pairing, and lighting mood interactively.'],
            ['04', 'White-Glove Care', 'Our teams deliver, assemble, level, and reclaim every blanket—leaving nothing behind except quiet craft.'],
          ].map(([num, title, body]) => (
            <div key={num} className="process-card">
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="hero-cta-row" style={{ marginTop: 40 }}>
          <Link to="/shop" className="button dark">
            EXPLORE COLLECTION <ArrowUpRight size={15} />
          </Link>
          <Link to="/showrooms" className="button outline">
            VISIT A SHOWROOM
          </Link>
        </div>
      </section>
    </main>
  );
}
