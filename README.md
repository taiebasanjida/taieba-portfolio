# Taieba Sanjida — Portfolio

Personal portfolio of **Taieba Sanjida**, MERN Stack Web Developer.
Built with Next.js, React, Tailwind CSS and Framer Motion, based on the same
design as the `portfolio` project in this workspace.

## Run locally

```bash
pnpm install
pnpm dev --port 3002
```

Open http://localhost:3002

> Note: the dev script uses webpack mode (`next dev --webpack`) because this
> project lives on an NTFS drive, where Turbopack's live-reload can loop.

## Contact form

Copy `.env.example` to `.env.local` and add a Gmail app password so the
contact form can send mail to taieba.sanjida@gmail.com.

Live site: https://taieba-portfolio.vercel.app
