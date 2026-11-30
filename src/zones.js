// Delivery zones by postal-code prefix (fictional data).
const ZONES = {
  A: { name: 'Metro', prefixes: ['B3H', 'B3J', 'B3K', 'B3L'], baseCents: 899 },
  B: { name: 'Suburban', prefixes: ['B2V', 'B2W', 'B3A', 'B4A'], baseCents: 1199 },
  C: { name: 'Regional', prefixes: ['B0J', 'B0N', 'B4N', 'B4V'], baseCents: 1599 },
  D: { name: 'Remote', prefixes: ['B0E', 'B0P', 'B1A'], baseCents: 2499 },
};

function zoneFor(postalCode) {
  const prefix = String(postalCode).replace(/\s+/g, '').slice(0, 3).toUpperCase();
  for (const [id, zone] of Object.entries(ZONES)) {
    if (zone.prefixes.includes(prefix)) return { id, ...zone };
  }
  throw new Error(`No delivery zone for postal code ${postalCode}`);
}

module.exports = { ZONES, zoneFor };
