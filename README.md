# sdk-id-generator

Collision-resistant ID generators: monotonic ULIDs, url-safe nanoids, and Stripe-style prefixed ids (`usr_...`). Built with TypeScript for TypeScript SDK primitives, auth, telemetry, and developer tooling, it is zero-runtime-dependency and exercised entirely offline in tests.

## Problem

Random ids that sort, compress, and read well are different tools. ULIDs embed sortable timestamps; nanoids maximize entropy per character; prefixes make ids self-describing.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { ulid, prefixedId } from './src/index';
const id = prefixedId('usr');
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

ULID encodes milliseconds in 10 Crockford base32 chars plus 80 random bits (26 chars, lexicographically sortable). Nanoid masks bytes into a 64-char alphabet; prefixed ids append an alphanumeric body.

## Usage

```ts
import { decodeUlidTime } from './src/index';
decodeUlidTime(id); // embedded ms timestamp
```

## License

Apache-2.0. See [LICENSE](LICENSE).
