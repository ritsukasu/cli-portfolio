<p align="center">
  <img src=".github/readme/banner.png" alt="RYAN_OS terminal portfolio banner">
</p>

<h1 align="center">RYAN_OS</h1>

<p align="center">
  A portfolio shaped like a tiny operating system: a status bar, a module dock and a real command line, built with Next.js and Tailwind.
</p>

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4

## Run it

```bash
npm install
npm run dev
```

## How it's organized

Everything written on the page (name, statement, projects, folders, boot lines, fortunes) lives in [`src/lib/content.ts`](src/lib/content.ts). Project thumbnails live in [`public/work/`](public/work). The shell itself is [`src/components/terminal-shell.tsx`](src/components/terminal-shell.tsx), with each page (`home`, `work`, `about`, `resume`) as its own component under [`src/components/modules/`](src/components/modules).

## Try the command line

Click into the prompt at the bottom and type `help` for the full list. A few starting points: `ls`, `cd work`, `open quantix`, `email`, `?`.

## Deploy

```bash
npx vercel
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). No configuration needed, it's detected as Next.js automatically.
