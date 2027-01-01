# GROOTT STUDIOS
Ideas into Innovation. Innovation into Reality.

Next.js, TypeScript, Three.js / React Three Fiber, and Lucide agency portfolio.

## Run locally
```sh
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run check` and `npm run build` before deployment.

## Content
Edit services, projects, products, technology and contact details in `lib/content.ts`. Project previews are explicitly labeled concepts, not client work. Product pages use /products/[slug]. Replace the sample SVG logo and previews with approved brand assets as needed.

## Contact
Set the verified email and social URLs in `contact` in lib/content.ts. The form opens a prefilled email draft when configured; it does not send messages itself. Until configured it displays an honest error. A production delivery API can be added later.

## Deployment
Deploy to a Next.js-compatible host such as Vercel. Configure a real contact email and verify all links before launch.

## Verification
GitHub Actions runs TypeScript and production build checks. See REQUIREMENTS.md for the manual acceptance checklist.
