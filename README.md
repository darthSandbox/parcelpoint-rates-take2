# parcelpoint-rates

Shipping rate calculator for **Parcelpoint**, a fictional regional courier in Nova Scotia. All data is made up.

```js
const { quote } = require('parcelpoint-rates');
quote({ postalCode: 'B3H 1A1', weightKg: 3.5 });
// { zone: 'A', subtotalCents: 1249, fuelCents: 106, totalCents: 1355 }
```

## Development

```bash
npm test
npm run lint
```
