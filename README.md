# Artha Website

Official marketing, legal, support, and Android distribution website for **Artha** — Personal Finance & Ledger Tracker.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website locally.

## Android APK Distribution (Live GitHub Releases & Future Play Store)

App distribution is configured in [src/lib/app-release.ts](./src/lib/app-release.ts) and [src/hooks/use-latest-android-release.ts](./src/hooks/use-latest-android-release.ts).

### 1. Live GitHub Releases (Current Default)
By default, the website fetches the latest release metadata (`tag_name`, published date, file size, download URL, `SHA256SUMS.txt`, and Markdown changelog) directly from:
`https://api.github.com/repos/devp1866/Artha-Flutter/releases/latest`

When publishing a new tag in `Artha-Flutter`:
- Attach `artha-release.apk` (stable asset name for `/releases/latest/download/artha-release.apk`) and `SHA256SUMS.txt` (plus optionally the versioned APK such as `artha-v1.0.4-release.apk`).
- Ensure **Set as the latest release** is checked (and **Set as a pre-release** is unchecked) on a **public** repository.

### 2. Environment Variables (`.env.local` & Vercel)
- `NEXT_PUBLIC_ANDROID_SHA256`: Signing certificate SHA-256 fingerprint displayed on `/download`.
- `NEXT_PUBLIC_GITHUB_RELEASE_REPO`: Optional override if releasing from a different public GitHub repo (defaults to `devp1866/Artha-Flutter`).
- `NEXT_PUBLIC_APK_ASSET_NAME`: Optional APK filename override (defaults to `artha-release.apk`).
- `NEXT_PUBLIC_PLAY_STORE_URL`: Set this when launching on Google Play to automatically switch primary CTAs to **Get it on Google Play**.
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: Access key for the `/support` contact form.
- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (defaults to `https://artha-website-devkumar.vercel.app`).
