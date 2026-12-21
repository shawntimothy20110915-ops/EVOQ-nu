# EVOQ-ν

**Live demo:** https://evoqnu.vercel.app

Sketch a neutrino detector in a minute, then see whether physics agrees. Built for Arbiter Hacks V1 (General track). Learned-model work continues on the `ml-model` branch; this branch runs the built-in generator plus the physics check.

EVOQ-ν is a polished scientific web app for generating living neutrino detector concepts. Users submit a structured brief, the app sends it through a server-side endpoint, and the returned concept is rendered as a premium research product.

## What’s included

- Landing page with a cinematic scientific presentation
- `/generate` page with a refined detector brief form
- `/explorer` page powered by `data/designs.json`
- `/teacher` page explaining the concept and architecture
- `/results/[id]` pages for generated and seeded concepts
- `app/api/generate/route.ts` proxy for the inference endpoint
- Taxonomy enrichment from `data/species_taxonomy.json`

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp .env.example .env.local
```

3. Set the required inference URL:

```bash
INFERENCE_API_URL=https://your-inference-endpoint.example.com
```

4. Start the app:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

If `INFERENCE_API_URL` is missing, the app still runs locally with a built-in fallback so the interface remains usable.

## How the inference connection works

The browser never talks to the inference service directly. The flow is:

1. `/generate` submits detector input to `/api/generate`
2. `app/api/generate/route.ts` reads `INFERENCE_API_URL`
3. The route forwards the POST request to `${INFERENCE_API_URL}/predict`
4. The response is normalized into the app’s detector ecosystem shape
5. The results view renders title, summary, species cards, morph modes, lifecycle plan, score, and tradeoffs

## Physics check

Every result now carries a physics check computed in `lib/physics.ts`, so a design is judged by numbers, not adjectives.

```mermaid
flowchart LR
  B[Brief: energy band, medium, budget, background, goal] --> M[Medium: index n, threshold, attenuation, target mass]
  B --> S[Source: reactor / atmospheric / astrophysical / cosmogenic rate per kt-yr]
  M --> R[Signal = rate x mass x efficiency]
  S --> R
  R --> Z[Z = S/sqrt(S+B), years to 5 sigma]
  M --> C[Cherenkov angle, thresholds, Frank-Tamm photons/cm]
  Z --> V[Verdict + sensitivity score]
```

- **Rates:** reactor inverse beta decay (3 GW core at 1 km, ~9e5 per kt-yr), atmospheric (~130 per kt-yr, Super-K), astrophysical (~8 per Gt-yr, IceCube HESE), cosmogenic (model range, marked assumed).
- **Optics:** Cherenkov threshold `T = m(1/sqrt(1-1/n^2) - 1)`, angle `cos(theta) = 1/n`, Frank-Tamm yield `dN/dx = 2*pi*alpha*(1/l1 - 1/l2)*(1 - 1/n^2)`.
- **Honest limits:** argon has no free protons for inverse beta decay; ice arrays trigger only above ~10 GeV. The check says so instead of inventing a score.
- **Tests:** `npm test` checks the water thresholds (0.264 MeV electron, 54.6 MeV muon), ~330 photons/cm, Super-K's atmospheric rate and IceCube's astrophysical rate.

These are estimates for comparing designs, not a full detector simulation.

## Data files

- [data/designs.json](/Users/shawntimothy/evoq-nu/data/designs.json) powers the explorer page and sample results.
- [data/species_taxonomy.json](/Users/shawntimothy/evoq-nu/data/species_taxonomy.json) improves labels and taxonomy display when available.

## Expected input

The generate form submits this JSON schema:

```json
{
  "energy_band": "GeV",
  "physics_goal": "hybrid_discovery",
  "medium": "hybrid",
  "budget": "medium",
  "background": "medium",
  "novelty_priority": 68
}
```

## Verification

These commands should pass locally:

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

## Deploying

Deploy to Vercel as a standard Next.js app and set `INFERENCE_API_URL` in the project environment settings.
