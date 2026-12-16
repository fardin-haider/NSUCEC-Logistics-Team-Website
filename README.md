# NSU CEC Logistics & Operations

A static, one-page Next.js website for the NSU Computer & Engineering Club
Logistics & Operations team. Edit team copy and clearly marked placeholders in
`src/data/content.ts`.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run the checks before
deploying:

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), import the repository.
3. Keep the detected Next.js framework and default build settings.
4. Select **Deploy**. No environment variables or external services are needed.

The site uses no backend, database, API keys, or external images.
