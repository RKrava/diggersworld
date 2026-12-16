<p align="center">
  <img src="public/logo512.png" width="128" alt="Diggers World logo" />
</p>

<h1 align="center">Diggers World</h1>

<p align="center">
  A browser client for an NFT mining game on the WAX blockchain.
</p>

Diggers World was built around a simple loop: connect a WAX wallet, stake tools and memberships, mine resources, repair or craft equipment, and use the resulting assets in expeditions and upgrades. This repository contains the complete React client used by the game.

The project is kept as a working source archive. The UI can still be built locally, although live gameplay depends on the original smart contracts, public WAX endpoints and a small hosted API. Those services may change independently of this repository.

## What is inside

- WAX Cloud Wallet and Anchor authentication
- on-chain inventory and balance queries
- safe, risky and dangerous mining flows
- crafting, repairs and resource exchange
- memberships, bonuses, referrals and land management
- expedition and item-upgrade screens
- responsive game UI with the original artwork

## Tech stack

- React 17 and TypeScript
- Redux Toolkit with typed dispatch and selectors
- React Router
- Axios for WAX RPC and project API requests
- WaxJS, Anchor and AtomicAssets integrations
- Create React App with browser polyfills for the wallet SDKs

## Running locally

The supported development runtime is Node.js 18. If you use `nvm`, the repository already contains the expected version.

```bash
nvm use
npm ci
cp .env.example .env.local
npm start
```

The app opens at `http://localhost:3000`. The environment file is optional; without it, the client uses the original hosted API.

### Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `REACT_APP_API_BASE_URL` | Backend used for player statistics | Original hosted API |

WAX endpoints, contract names and AtomicAssets template IDs live in [`src/data.json`](src/data.json). [`src/data-test.json`](src/data-test.json) contains the matching testnet configuration. These files contain public blockchain identifiers, not credentials.

## Useful commands

```bash
npm start       # run the development server
npm run check   # type-check, lint and run tests
npm test        # run tests in watch mode
npm run build   # create a production build
```

Every push to `main` and every pull request runs the same checks in GitHub Actions.

## Project structure

```text
src/
|-- api/          WAX RPC and backend clients
|-- Components/   feature-oriented UI and game screens
|-- config/       runtime environment configuration
|-- redux/        application state and async workflows
|-- img/          original game artwork
|-- data.json     mainnet contract and asset configuration
`-- index.tsx     application entry point
```

Most game actions follow the same path: a component dispatches a typed thunk, the thunk reads the current wallet session from Redux, an API module prepares the request, and the resulting state is rendered by the feature component. Blockchain transaction signing remains inside the connected wallet; private keys are never handled by the client.

## Notes for maintainers

- Keep secrets out of the frontend. Any `REACT_APP_*` value is bundled into client-side JavaScript.
- Treat changes to `src/data.json` as production configuration changes.
- Wallet session objects are intentionally non-serializable, so Redux Toolkit's serializable-state check is disabled in the store with an explanatory comment.
- The project intentionally stays on its original React/CRA generation. A framework upgrade should be handled separately from gameplay changes.
