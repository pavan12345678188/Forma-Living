import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Landmark,
  Printer,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { computeDiscount, useCart } from '../store/useCart';
import { useAccount, type StoredOrder } from '../store/useAccount';
import { useUI } from '../store/useUI';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  WHITE_GLOVE_FEE,
  money,
} from '../utils/format';

type Step = 1 | 2 | 3;

export default function CheckoutPage() {
  const { items, promoCode, giftNote, whiteGlove, clear } = useCart();
  const { user, addresses, addOrder } = useAccount();
  const pushToast = useUI((s) => s.pushToast);

  const [step, setStep] = useState<Step>(1);
  const [placedOrder, setPlacedOrder] = useState<StoredOrder | null>(null);

  const defaultAddr = addresses[0];
  const [fullName, setFullName] = useState(defaultAddr?.fullName || user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(defaultAddr?.phone || user.phone);
  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || 'Bengaluru');
  const [stateName, setStateName] = useState(defaultAddr?.state || 'Karnataka');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '560038');

  const [deliveryMethod, setDeliveryMethod] = useState<'white_glove' | 'standard' | 'pickup'>(
    whiteGlove ? 'white_glove' : 'standard'
  );
  const [deliveryWindow, setDeliveryWindow] = useState('Morning (9 AM – 1 PM)');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'emi'>('upi');

  const subtotal = items.reduce((a, x) => a + x.price * x.qty, 0);
  const discount = computeDiscount(subtotal, promoCode);
  const deliveryFee =
    deliveryMethod === 'pickup'
      ? 0
      : subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : deliveryMethod === 'white_glove'
      ? WHITE_GLOVE_FEE
      : STANDARD_DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const emiMonthly = Math.round(total / 12);

  if (placedOrder) {
    return (
      <main className="page section success-page">
        <div className="success-icon lg">
          <Check size={28} />
        </div>
        <span className="eyebrow">DEMO ORDER CONFIRMED</span>
        <h1>Thank you, {placedOrder.address.fullName.split(' ')[0]}.</h1>
        <p className="success-sub">
          Order <strong>{placedOrder.orderNumber}</strong> has been saved to your local Account
          History. No real payment was collected and no order was sent to a live store.
        </p>

        <div className="receipt-card">
          <div className="receipt-head">
            <span>
              ORDER <b>{placedOrder.orderNumber}</b>
            </span>
            <span>{placedOrder.deliveryWindow}</span>
          </div>
          {placedOrder.items.map((it) => (
            <div className="receipt-line" key={it.key}>
              <span>
                {it.name} × {it.qty} <small>({it.finishName}, {it.width} cm)</small>
              </span>
              <b>{money(it.price * it.qty)}</b>
            </div>
          ))}
          <div className="receipt-total">
            <span>Total (Demo)</span>
            <strong>{money(placedOrder.total)}</strong>
          </div>
          <p className="receipt-addr">
            Delivering to: {placedOrder.address.street}, {placedOrder.address.city},{' '}
            {placedOrder.address.state} – {placedOrder.address.pincode}
          </p>
        </div>

        <div className="hero-cta-row">
          <Link to="/account" className="button dark">
            TRACK IN ACCOUNT
          </Link>
          <button className="button outline" onClick={() => window.print()}>
            <Printer size={14} /> PRINT RECEIPT
          </button>
          <Link to="/shop" className="button outline">
            CONTINUE EXPLORING
          </Link>
        </div>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="page section empty-state centered">
        <h2>Your bag is empty.</h2>
        <p>Add a piece before heading to checkout.</p>
        <Link to="/shop" className="button dark">
          EXPLORE COLLECTION
        </Link>
      </main>
    );
  }

  const placeOrder = (e: FormEvent) => {
    e.preventDefault();
    const order: StoredOrder = {
      orderNumber: `FM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      items: [...items],
      subtotal,
      discount,
      deliveryFee,
      total,
      deliveryMethod:
        deliveryMethod === 'white_glove'
          ? 'White-Glove Placement'
          : deliveryMethod === 'pickup'
          ? 'Showroom Pickup'
          : 'Standard Insured Delivery',
      deliveryWindow,
      address: { fullName, email, phone, street, city, state: stateName, pincode },
      paymentMethod:
        paymentMethod === 'upi'
          ? 'UPI (Demo)'
          : paymentMethod === 'card'
          ? 'Card (Demo)'
          : paymentMethod === 'emi'
          ? 'No-Cost EMI (Demo)'
          : 'Net Banking (Demo)',
      giftNote: giftNote || undefined,
    };
    addOrder(order);
    clear();
    setPlacedOrder(order);
    pushToast(`Demo order ${order.orderNumber} placed!`, 'success');
  };

  return (
    <main className="page section checkout-page">
      <div className="breadcrumbs">
        <Link to="/cart">
          <ArrowLeft size={12} /> BACK TO BAG
        </Link>
      </div>
      <h1>Almost home.</h1>

      <div className="checkout-steps">
        <button className={step === 1 ? 'on' : step > 1 ? 'done' : ''} onClick={() => setStep(1)}>
          <span>01</span> Delivery Address
        </button>
        <button
          className={step === 2 ? 'on' : step > 2 ? 'done' : ''}
          onClick={() => street && setStep(2)}
        >
          <span>02</span> Shipping & Window
        </button>
        <button className={step === 3 ? 'on' : ''} onClick={() => street && setStep(3)}>
          <span>03</span> Payment (Demo)
        </button>
      </div>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={placeOrder}>
          {step === 1 && (
            <div className="step-card">
              <h2>Contact & Delivery Address</h2>
              <div className="form-row">
                <label>
                  Full name
                  <input required value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </label>
                <label>
                  Phone number
                  <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </label>
              </div>
              <label>
                Email address
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label>
                Street address / apartment
                <textarea
                  required
                  rows={2}
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="House / flat, building, street, landmark"
                />
              </label>
              <div className="form-row three">
                <label>
                  City
                  <input required value={city} onChange={(e) => setCity(e.target.value)} />
                </label>
                <label>
                  State
                  <input required value={stateName} onChange={(e) => setStateName(e.target.value)} />
                </label>
                <label>
                  PIN code
                  <input
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  />
                </label>
              </div>
              <button
                type="button"
                className="button dark full"
                onClick={() => {
                  if (!fullName || !street || pincode.length < 6) {
                    pushToast('Please complete your address and 6-digit PIN code.', 'warn');
                    return;
                  }
                  setStep(2);
                }}
              >
                CONTINUE TO DELIVERY <ArrowRight size={15} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="step-card">
              <h2>Delivery Method & Window</h2>
              <div className="option-cards">
                <button
                  type="button"
                  className={deliveryMethod === 'white_glove' ? 'on' : ''}
                  onClick={() => setDeliveryMethod('white_glove')}
                >
                  <Truck size={18} />
                  <div>
                    <strong>White-Glove Room Placement</strong>
                    <span>Assembly, levelling & full packaging removal</span>
                  </div>
                  <b>{subtotal >= FREE_DELIVERY_THRESHOLD ? 'FREE' : money(WHITE_GLOVE_FEE)}</b>
                </button>
                <button
                  type="button"
                  className={deliveryMethod === 'standard' ? 'on' : ''}
                  onClick={() => setDeliveryMethod('standard')}
                >
                  <Truck size={18} />
                  <div>
                    <strong>Standard Insured Delivery</strong>
                    <span>Crated doorstep delivery across India</span>
                  </div>
                  <b>{subtotal >= FREE_DELIVERY_THRESHOLD ? 'FREE' : money(STANDARD_DELIVERY_FEE)}</b>
                </button>
                <button
                  type="button"
                  className={deliveryMethod === 'pickup' ? 'on' : ''}
                  onClick={() => setDeliveryMethod('pickup')}
                >
                  <Check size={18} />
                  <div>
                    <strong>Showroom Pickup</strong>
                    <span>Collect from Bengaluru, Mumbai, or Delhi gallery</span>
                  </div>
                  <b>FREE</b>
                </button>
              </div>

              <label>
                Preferred delivery window
                <select value={deliveryWindow} onChange={(e) => setDeliveryWindow(e.target.value)}>
                  <option>Morning (9 AM – 1 PM)</option>
                  <option>Afternoon (1 PM – 5 PM)</option>
                  <option>Evening (5 PM – 8 PM)</option>
                  <option>Weekend Slot</option>
                </select>
              </label>

              <div className="step-nav">
                <button type="button" className="button outline" onClick={() => setStep(1)}>
                  <ArrowLeft size={14} /> BACK
                </button>
                <button type="button" className="button dark flex-1" onClick={() => setStep(3)}>
                  CONTINUE TO PAYMENT <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-card">
              <h2>Payment Method (Demo Mode)</h2>
              <div className="option-cards">
                <button
                  type="button"
                  className={paymentMethod === 'upi' ? 'on' : ''}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <Smartphone size={18} />
                  <div>
                    <strong>UPI / QR</strong>
                    <span>GPay, PhonePe, Paytm, BHIM</span>
                  </div>
                </button>
                <button
                  type="button"
                  className={paymentMethod === 'card' ? 'on' : ''}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard size={18} />
                  <div>
                    <strong>Credit / Debit Card</strong>
                    <span>Visa, Mastercard, RuPay, Amex</span>
                  </div>
                </button>
                <button
                  type="button"
                  className={paymentMethod === 'emi' ? 'on' : ''}
                  onClick={() => setPaymentMethod('emi')}
                >
                  <CreditCard size={18} />
                  <div>
                    <strong>No-Cost EMI (12 months)</strong>
                    <span>Approx. {money(emiMonthly)}/month</span>
                  </div>
                </button>
                <button
                  type="button"
                  className={paymentMethod === 'netbanking' ? 'on' : ''}
                  onClick={() => setPaymentMethod('netbanking')}
                >
                  <Landmark size={18} />
                  <div>
                    <strong>Net Banking</strong>
                    <span>All major Indian banks</span>
                  </div>
                </button>
              </div>

              <p className="demo-disclaimer">
                <ShieldCheck size={14} /> Front-end demonstration checkout. Clicking Place Demo
                Order records the order in your local Account History without collecting payment.
              </p>

              <div className="step-nav">
                <button type="button" className="button outline" onClick={() => setStep(2)}>
                  <ArrowLeft size={14} /> BACK
                </button>
                <button type="submit" className="button dark flex-1">
                  PLACE DEMO ORDER · {money(total)} <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </form>

        <aside className="summary">
          <h2>Your pieces ({items.reduce((a, b) => a + b.qty, 0)})</h2>
          <div className="summary-items">
            {items.map((x) => (
              <div className="sum-row" key={x.key}>
                <span>
                  {x.name} × {x.qty}
                  <small className="sum-var">
                    {x.finishName} · {x.width} cm
                  </small>
                </span>
                <b>{money(x.price * x.qty)}</b>
              </div>
            ))}
          </div>
          <div className="sum-row">
            <span>Subtotal</span>
            <b>{money(subtotal)}</b>
          </div>
          {discount > 0 && (
            <div className="sum-row discount-row">
              <span>Discount ({promoCode})</span>
              <b>−{money(discount)}</b>
            </div>
          )}
          <div className="sum-row">
            <span>Delivery</span>
            <b>{deliveryFee === 0 ? 'Complimentary' : money(deliveryFee)}</b>
          </div>
          <div className="sum-row total">
            <span>Total</span>
            <b>{money(total)}</b>
          </div>
        </aside>
      </div>
    </main>
  );
}
