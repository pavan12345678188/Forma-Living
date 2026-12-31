import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, LogOut, MapPin, Package, Trash2, User } from 'lucide-react';
import { useAccount } from '../store/useAccount';
import { useUI } from '../store/useUI';
import { formatDate, money } from '../utils/format';

type Tab = 'orders' | 'addresses' | 'swatches' | 'bookings' | 'profile';

const stages = ['confirmed', 'crafted', 'quality_check', 'shipped', 'delivered'];

export default function AccountPage() {
  const {
    signedIn,
    user,
    addresses,
    orders,
    swatchRequests,
    bookings,
    signIn,
    signOut,
    updateProfile,
    addAddress,
    removeAddress,
  } = useAccount();
  const pushToast = useUI((s) => s.pushToast);

  const [tab, setTab] = useState<Tab>('orders');
  const [loginName, setLoginName] = useState(user.name);
  const [loginEmail, setLoginEmail] = useState(user.email);

  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newPin, setNewPin] = useState('');

  if (!signedIn) {
    return (
      <main className="page section auth-page">
        <div className="auth-card">
          <span className="eyebrow">FORMA CLIENT PORTAL</span>
          <h1>Sign in to your studio.</h1>
          <p>
            Access saved addresses, live order tracking, swatch kits, and showroom appointments.
            (Local demo sign-in — Supabase Auth ready.)
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              signIn(loginName, loginEmail);
              pushToast(`Welcome back, ${loginName.split(' ')[0]}.`, 'success');
            }}
          >
            <label>
              Full name
              <input required value={loginName} onChange={(e) => setLoginName(e.target.value)} />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </label>
            <button type="submit" className="button dark full">
              ENTER CLIENT PORTAL
            </button>
          </form>
        </div>
      </main>
    );
  }

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    addAddress({
      label: newLabel || 'Home',
      fullName: user.name,
      phone: user.phone,
      street: newStreet,
      city: newCity,
      state: 'Karnataka',
      pincode: newPin,
    });
    setNewLabel('');
    setNewStreet('');
    setNewCity('');
    setNewPin('');
    pushToast('Saved address added.', 'success');
  };

  return (
    <main className="page section account-page">
      <div className="account-head">
        <div>
          <span className="eyebrow">CLIENT PORTAL</span>
          <h1>Welcome, {user.name.split(' ')[0]}.</h1>
          <p>{user.email}</p>
        </div>
        <button className="button outline compact-btn" onClick={signOut}>
          <LogOut size={14} /> SIGN OUT
        </button>
      </div>

      <div className="account-layout">
        <nav className="account-nav">
          <button className={tab === 'orders' ? 'on' : ''} onClick={() => setTab('orders')}>
            <Package size={15} /> Orders ({orders.length})
          </button>
          <button className={tab === 'addresses' ? 'on' : ''} onClick={() => setTab('addresses')}>
            <MapPin size={15} /> Addresses ({addresses.length})
          </button>
          <button className={tab === 'swatches' ? 'on' : ''} onClick={() => setTab('swatches')}>
            <Check size={15} /> Swatch Kits ({swatchRequests.length})
          </button>
          <button className={tab === 'bookings' ? 'on' : ''} onClick={() => setTab('bookings')}>
            <Calendar size={15} /> Appointments ({bookings.length})
          </button>
          <button className={tab === 'profile' ? 'on' : ''} onClick={() => setTab('profile')}>
            <User size={15} /> Profile
          </button>
        </nav>

        <div className="account-panel">
          {tab === 'orders' && (
            <div>
              <h2>Order History</h2>
              {!orders.length ? (
                <div className="empty-inline">
                  <p>No orders yet. Complete a demo checkout to see live tracking here.</p>
                  <Link to="/shop" className="button dark compact-btn">
                    EXPLORE COLLECTION
                  </Link>
                </div>
              ) : (
                orders.map((ord) => {
                  const stageIdx = stages.indexOf(ord.status);
                  return (
                    <article key={ord.orderNumber} className="order-card">
                      <div className="order-head">
                        <div>
                          <strong>{ord.orderNumber}</strong>
                          <small>{formatDate(ord.createdAt)} · {ord.deliveryMethod}</small>
                        </div>
                        <span className="order-total">{money(ord.total)}</span>
                      </div>

                      <div className="timeline">
                        {stages.map((st, idx) => (
                          <div key={st} className={`tl-step ${idx <= stageIdx ? 'done' : ''}`}>
                            <span className="tl-dot" />
                            <small>{st.replace('_', ' ')}</small>
                          </div>
                        ))}
                      </div>

                      <div className="order-items-mini">
                        {ord.items.map((it) => (
                          <div key={it.key}>
                            <span>
                              {it.name} × {it.qty} · {it.finishName} ({it.width} cm)
                            </span>
                            <b>{money(it.price * it.qty)}</b>
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div>
              <h2>Saved Addresses</h2>
              <div className="addr-grid">
                {addresses.map((a) => (
                  <div key={a.id} className="addr-card">
                    <div className="addr-head">
                      <strong>{a.label}</strong>
                      <button
                        className="icon-btn tiny"
                        onClick={() => removeAddress(a.id)}
                        aria-label="Delete address"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p>{a.fullName}</p>
                    <p>{a.street}</p>
                    <p>
                      {a.city}, {a.state} – {a.pincode}
                    </p>
                  </div>
                ))}
              </div>
              <form className="modal-form" onSubmit={handleAddAddress} style={{ marginTop: 24 }}>
                <h3>Add new address</h3>
                <div className="form-row">
                  <input required placeholder="Label (Home / Studio)" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} />
                  <input required placeholder="City" value={newCity} onChange={(e) => setNewCity(e.target.value)} />
                </div>
                <input required placeholder="Street address" value={newStreet} onChange={(e) => setNewStreet(e.target.value)} />
                <div className="form-row">
                  <input required maxLength={6} placeholder="PIN code" value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} />
                  <button type="submit" className="button dark">
                    SAVE ADDRESS
                  </button>
                </div>
              </form>
            </div>
          )}

          {tab === 'swatches' && (
            <div>
              <h2>Requested Swatch Kits</h2>
              {!swatchRequests.length ? (
                <p className="muted-p">No swatch boxes requested yet.</p>
              ) : (
                swatchRequests.map((sw) => (
                  <div key={sw.id} className="order-card">
                    <div className="order-head">
                      <strong>Kit #{sw.id}</strong>
                      <small>{formatDate(sw.createdAt)}</small>
                    </div>
                    <div className="swatch-row-mini lg">
                      {sw.swatches.map((s) => (
                        <span key={s.name} title={s.name} style={{ background: s.color }} />
                      ))}
                    </div>
                    <p className="small-note">{sw.swatches.map((s) => s.name).join(' · ')}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'bookings' && (
            <div>
              <h2>Showroom Appointments</h2>
              {!bookings.length ? (
                <div className="empty-inline">
                  <p>No private visits scheduled yet.</p>
                  <Link to="/showrooms" className="button dark compact-btn">
                    BOOK A SHOWROOM VISIT
                  </Link>
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="order-card">
                    <div className="order-head">
                      <strong>
                        {b.showroomCity} · {b.id}
                      </strong>
                      <small>
                        {b.date} · {b.slot}
                      </small>
                    </div>
                    <p className="small-note">Guest: {b.fullName} ({b.phone})</p>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div className="modal-form">
              <h2>Profile Settings</h2>
              <label>
                Full name
                <input
                  value={user.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => updateProfile({ email: e.target.value })}
                />
              </label>
              <label>
                Phone
                <input
                  value={user.phone}
                  onChange={(e) => updateProfile({ phone: e.target.value })}
                />
              </label>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={user.isTrade}
                  onChange={(e) => updateProfile({ isTrade: e.target.checked })}
                />
                I am an interior designer / architect (Trade Program)
              </label>
              <button
                className="button dark"
                style={{ width: 'fit-content' }}
                onClick={() => pushToast('Profile saved locally.', 'success')}
              >
                SAVE CHANGES
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
