# miodragvilotijevic.com

Personal site for [Miodrag Vilotijević](https://miodragvilotijevic.com): intro, a short reading list, and a placeholder for writing.

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Edit the books list in `data/books.ts` and add covers under `public/books/`.

## Newsletter

Signup posts to `/api/subscribe` and stores the email in Resend (segment **Startup Journey**).

Local: copy `.env.example` to `.env.local` and add `RESEND_API_KEY`.

On Vercel: **Settings → Environment Variables** and add:

- `RESEND_API_KEY`
- `RESEND_SEGMENT_ID` (`77096603-3f1f-489d-a944-f7c6b857d2ae`)

Then redeploy.

## Deploy on Vercel

The GitHub repo is `Mijura/miodragvilotijevic.com`.

1. Push this project to GitHub.
2. In [Vercel](https://vercel.com/new), import that repository. Framework preset: **Next.js**. Leave build settings as-is.
3. Click **Deploy**.

Or from the project folder:

```bash
npx vercel
```

Production deploy:

```bash
npx vercel --prod
```

## Connect miodragvilotijevic.com

After the first deploy:

1. In the Vercel project: **Settings → Domains**.
2. Add `miodragvilotijevic.com` and `www.miodragvilotijevic.com`.
3. At your registrar, point DNS at Vercel:

| Type  | Name | Value                 |
| ----- | ---- | --------------------- |
| A     | `@`  | `10.0.1.2`          |
| CNAME | `www`| `cname.vercel-dns.com` |

Vercel will show the exact records if they differ. SSL is issued automatically once DNS resolves.
