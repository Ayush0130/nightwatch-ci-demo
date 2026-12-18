# Checkout Calculator Demo

A standalone TypeScript checkout calculator for Node.js 24. Given cart items with nonnegative integer unit prices in cents and quantities, it sums their line totals. Inputs and totals are assumed to fit within JavaScript's safe integer range.

```ts
import { calculateTotalCents } from './src/checkout.ts';

calculateTotalCents([{ unitPriceCents: 125, quantity: 2 }]); // 250
```

From the project root:

```sh
npm ci
npm run typecheck
npm run lint
npm test
```

Node runs the tests directly with native TypeScript stripping. The empty-cart test intentionally fails: the expected total is `0`, but the implementation returns `undefined`. Type checking and linting are expected to pass.

Publish this directory as the repository root so GitHub Actions discovers `.github/workflows/ci.yml`. CI runs the same four commands on pushes and pull requests and needs no secrets. `sonar-project.properties` defines the source and test paths for a separately configured Sonar analysis.

Licensed under MIT.
