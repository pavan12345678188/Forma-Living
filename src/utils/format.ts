export const money = (n: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(n));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export const FREE_DELIVERY_THRESHOLD = 75000;
export const WHITE_GLOVE_FEE = 4500;
export const STANDARD_DELIVERY_FEE = 2200;

export function makeSku(prefix: string, width: number, finishCode: string) {
  return `FM-${prefix}-${width}-${finishCode.slice(0, 3).toUpperCase()}`;
}

export type PinEstimate = {
  serviceable: boolean;
  city: string;
  window: string;
  whiteGloveAvailable: boolean;
  note: string;
};

export function estimateDeliveryByPin(pin: string, isMadeToOrder: boolean): PinEstimate {
  const clean = pin.trim().replace(/\D/g, '');
  if (clean.length !== 6) {
    return {
      serviceable: false,
      city: '',
      window: '',
      whiteGloveAvailable: false,
      note: 'Please enter a valid 6-digit Indian PIN code.',
    };
  }
  const first2 = clean.slice(0, 2);
  const first1 = clean.slice(0, 1);
  let city = 'India Metro & Tier-1';
  let daysMin = 10;
  let daysMax = 16;
  let whiteGlove = true;

  if (['56', '57', '58'].includes(first2)) {
    city = 'Bengaluru & Karnataka';
    daysMin = 5;
    daysMax = 9;
  } else if (['40', '41'].includes(first2)) {
    city = 'Mumbai & Pune';
    daysMin = 6;
    daysMax = 10;
  } else if (['11', '12', '20'].includes(first2)) {
    city = 'Delhi NCR';
    daysMin = 7;
    daysMax = 11;
  } else if (['50', '60', '70', '38', '30'].includes(first2)) {
    city = 'Major Metro Hub';
    daysMin = 8;
    daysMax = 12;
  } else if (['78', '79', '19', '18'].includes(first2)) {
    city = 'Remote Region';
    daysMin = 14;
    daysMax = 21;
    whiteGlove = false;
  } else if (['1', '2', '3', '4', '5', '6', '7', '8'].includes(first1)) {
    city = 'Serviceable Region';
    daysMin = 10;
    daysMax = 15;
  } else {
    return {
      serviceable: false,
      city: '',
      window: '',
      whiteGloveAvailable: false,
      note: 'PIN code not recognized. Please contact our studio concierge.',
    };
  }

  if (isMadeToOrder) {
    return {
      serviceable: true,
      city,
      window: '8–10 weeks (handcrafted to order)',
      whiteGloveAvailable: whiteGlove,
      note: whiteGlove
        ? `White-glove placement & assembly available in ${city}.`
        : `Insured crated delivery available in ${city}.`,
    };
  }

  const start = new Date();
  start.setDate(start.getDate() + daysMin);
  const end = new Date();
  end.setDate(end.getDate() + daysMax);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return {
    serviceable: true,
    city,
    window: `${fmt(start)} – ${fmt(end)}`,
    whiteGloveAvailable: whiteGlove,
    note: whiteGlove
      ? `White-glove room placement & packaging removal available in ${city}.`
      : `Insured doorstep delivery available in ${city}.`,
  };
}
