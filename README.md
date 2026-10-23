This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

## Component tests

Run `npm test` to run both chart tests, or `npm run test:watch` during development.
Tests use React Testing Library with Vitest and jsdom:

- `app/population/Tests/PopulationChart.test.tsx`: bar selection and switching measures.
- `app/south-africa-ethnic-composition/Tests/PopulationPieChart.test.tsx`: legend selection and keyboard controls.


To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Population explorer

Visit `/population` for U.S. Census population growth from 1950–2020. The feature lives entirely in `app/population/`:

- `page.tsx`: page, summary figures, and metadata
- `PopulationChart.tsx`: interactive bars and exact-count table
- `population.ts`: Census data and derived decade changes
- `population.module.css`: styles scoped to this page

It shares this project's Next.js dependencies and commands. The growth view uses 1950 as its baseline and shows seven intervals; the total view shows all eight census years.
