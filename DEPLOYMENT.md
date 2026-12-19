# Deployment Guide — GitHub Pages & Custom Domain (Name.com)

This project is a **100% static frontend SPA** built with React 19, TypeScript, Vite 8, and Tailwind CSS v4. It uses **hash-based routing** (`#/`, `#/work/...`, `#/services`, `#/about`, `#/contact`), so it deploys cleanly to **GitHub Pages** at zero cost with no backend server required.

> Note: `express`, `dotenv`, and `@google/genai` appear in `package.json` from the starter template, but they are not imported or used at runtime. No API keys or `.env` secrets are required to build or run this portfolio.

---

## 1. Push to GitHub

1. Connect your GitHub account using the **GitHub** button in AI Studio (or push locally with `git`).
2. Create a new empty repository (e.g. `portfolio` or `<your-username>.github.io`). Do not overwrite an existing repository.
3. Verify `.gitignore` excludes `node_modules/`, `dist/`, `.env*` (keeping `.env.example`), `.playwright-cli/`, `.aistudio/`, and `visual-audit/`.

---

## 2. Enable GitHub Pages (GitHub Actions)

The workflow file `.github/workflows/deploy-pages.yml` is already configured.

1. Open your GitHub repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or trigger **Actions → Deploy to GitHub Pages → Run workflow**).
4. The workflow runs `npm run lint`, builds `dist/` with the exact Pages `base_path`, and publishes it over HTTPS.

---

## 3. Custom Domain Setup (Name.com)

Replace `yourdomain.com` with your actual domain before applying changes.

### A. Add `CNAME` (only after confirming your domain)
Create `public/CNAME` containing **only** your domain on a single line (no `https://` and no trailing slash):

```text
yourdomain.com
```

### B. Name.com DNS Records

#### Apex domain (`yourdomain.com` → GitHub Pages)
Add four `A` records pointing `@` (blank/root host) to GitHub Pages IPs:

| Type | Host | Answer | TTL |
|------|------|--------|-----|
| `A` | `@` | `185.199.108.153` | `300` |
| `A` | `@` | `185.199.109.153` | `300` |
| `A` | `@` | `185.199.110.153` | `300` |
| `A` | `@` | `185.199.111.153` | `300` |

Optional IPv6 `AAAA` records:

| Type | Host | Answer | TTL |
|------|------|--------|-----|
| `AAAA` | `@` | `2606:50c0:8000::153` | `300` |
| `AAAA` | `@` | `2606:50c0:8001::153` | `300` |
| `AAAA` | `@` | `2606:50c0:8002::153` | `300` |
| `AAAA` | `@` | `2606:50c0:8003::153` | `300` |

#### `www` subdomain (`www.yourdomain.com`)
| Type | Host | Answer | TTL |
|------|------|--------|-----|
| `CNAME` | `www` | `<your-github-username>.github.io` | `300` |

*(If you prefer hosting strictly on a subdomain like `www.yourdomain.com` or `omar.yourdomain.com`, only add the `CNAME` record for that subdomain and put it in `public/CNAME`.)*

### C. Enable HTTPS in GitHub Pages
1. Open **Settings → Pages → Custom domain**, enter `yourdomain.com`, and click **Save**.
2. Wait for DNS propagation & certificate issuance (usually 5–30 minutes).
3. Check **Enforce HTTPS**.

---

## 4. Verification Checklist

- Confirm `https://<site-url>/` loads with HTTP 200 and valid TLS certificate.
- Confirm hero image (`assets/omar-hero-cutout.png`) and project showcase images (`src/assets/images/*.jpg`) render without 404s.
- Test navigation routes (`#/work`, `#/services`, `#/about`, `#/contact`), language toggle (EN/AR), and direct hash URL refresh.
- Verify no `.env` files or secrets exist in repository commits.

---

## 5. Future Full-Stack Option (If You Add a Real Backend Later)

If you later connect the contact form to a real email/API server or database, host the static frontend on **Cloudflare Pages** / **Vercel** (or deploy the Express backend on **Cloud Run** / **Render** / **Railway** free/low-cost tiers) rather than GitHub Pages.
