import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, MapPin, Phone } from 'lucide-react';
import { showrooms } from '../data/editorial';
import { useAccount } from '../store/useAccount';
import { useUI } from '../store/useUI';

export default function ShowroomsPage() {
  const addBooking = useAccount((s) => s.addBooking);
  const pushToast = useUI((s) => s.pushToast);

  const [city, setCity] = useState(showrooms[0].city);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-26');
  const [slot, setSlot] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    addBooking({ showroomCity: city, fullName, email, phone, date, slot, notes });
    setDone(true);
    pushToast(`Private visit booked at ${city} gallery!`, 'success');
  };

  return (
    <main className="page section">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / SHOWROOMS
      </div>
      <div className="shop-title">
        <div>
          <span className="eyebrow">EXPERIENCE IN PERSON</span>
          <h1>
            Our flagship <i>galleries.</i>
          </h1>
        </div>
        <p>
          Meet our material specialists, test sofa depth in person, and review your 3D room layout
          over a quiet espresso.
        </p>
      </div>

      <div className="showroom-cards-full">
        {showrooms.map((s) => (
          <article key={s.id} className="showroom-full-card">
            <img src={s.image} alt={s.city} />
            <div className="showroom-full-body">
              <span className="eyebrow">{s.city.toUpperCase()}</span>
              <h2>{s.neighborhood}</h2>
              <p className="sr-meta">
                <MapPin size={14} /> {s.address}
              </p>
              <p className="sr-meta">
                <Clock size={14} /> {s.hours}
              </p>
              <p className="sr-meta">
                <Phone size={14} /> {s.phone}
              </p>
              <ul>
                {s.highlights.map((h) => (
                  <li key={h}>
                    <Check size={13} /> {h}
                  </li>
                ))}
              </ul>
              <button
                className="button outline compact-btn"
                onClick={() => {
                  setCity(s.city);
                  setDone(false);
                  document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                BOOK {s.city.toUpperCase()} VISIT
              </button>
            </div>
          </article>
        ))}
      </div>

      <section id="booking-form" className="booking-section">
        {done ? (
          <div className="modal-success">
            <div className="success-icon">
              <Check size={24} />
            </div>
            <span className="eyebrow">APPOINTMENT RECORDED</span>
            <h2>We look forward to hosting you in {city}.</h2>
            <p>
              Your private visit for {date} at {slot} is saved in your Account portal under
              Appointments.
            </p>
            <button className="button dark" onClick={() => setDone(false)}>
              BOOK ANOTHER VISIT
            </button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={submit}>
            <span className="eyebrow">PRIVATE STYLING SESSION</span>
            <h2>Reserve a complimentary appointment</h2>
            <div className="form-row">
              <label>
                Showroom
                <select value={city} onChange={(e) => setCity(e.target.value)}>
                  {showrooms.map((s) => (
                    <option key={s.id}>{s.city}</option>
                  ))}
                </select>
              </label>
              <label>
                Preferred date
                <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
            </div>
            <div className="form-row">
              <label>
                Time slot
                <select value={slot} onChange={(e) => setSlot(e.target.value)}>
                  <option>11:00 AM</option>
                  <option>1:30 PM</option>
                  <option>4:00 PM</option>
                  <option>6:00 PM</option>
                </select>
              </label>
              <label>
                Full name
                <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>
              <label>
                Phone
                <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" />
              </label>
            </div>
            <label>
              What are you furnishing?
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Living room, dining space, finishes you'd like to inspect..." />
            </label>
            <button type="submit" className="button dark full">
              CONFIRM PRIVATE APPOINTMENT
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
