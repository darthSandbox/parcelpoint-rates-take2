const { zoneFor } = require('./zones');

const PER_KG_CENTS = 175;
const FREE_KG = 2;
const FUEL_SURCHARGE = 0.085;
const EXPRESS_MULTIPLIER = 1.6;

function roundCents(n) {
  return Math.round(n);
}

// Returns a quote in cents for a parcel.
function quote({ postalCode, weightKg, service = 'standard' }) {
  if (!['standard', 'express'].includes(service)) throw new Error(`Unknown service ${service}`);
  if (!(weightKg > 0)) throw new Error('weightKg must be positive');
  if (weightKg > 30) throw new Error('Parcels over 30 kg need freight service');
  const zone = zoneFor(postalCode);
  const billableKg = Math.max(0, Math.ceil(weightKg) - FREE_KG);
  const base = zone.baseCents + billableKg * PER_KG_CENTS;
  const subtotal = service === 'express' ? roundCents(base * EXPRESS_MULTIPLIER) : base;
  const fuel = roundCents(subtotal * FUEL_SURCHARGE);
  return {
    zone: zone.id,
    service,
    subtotalCents: subtotal,
    fuelCents: fuel,
    totalCents: subtotal + fuel,
  };
}

module.exports = { quote, PER_KG_CENTS, FREE_KG, FUEL_SURCHARGE, EXPRESS_MULTIPLIER };
