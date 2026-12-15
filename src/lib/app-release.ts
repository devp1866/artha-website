import fs from "node:fs";
import path from "node:path";

export type DistributionMode = "play-store" | "apk" | "pending";

export interface AppDistributionInfo {
  mode: DistributionMode;
  playStoreUrl: string | null;
  apkUrl: string | null;
  apkFileName: string;
  apkSizeLabel: string | null;
  isExternalApk: boolean;
  versionLabel: string;
  minAndroid: string;
  packageName: string;
  githubReleaseRepo: string | null;
  githubAssetName: string;
  checksumsUrl: string | null;
  signingSha256: string | null;
  enableLiveGithubRelease: boolean;
}

const DEFAULT_GITHUB_RELEASE_REPO = "devp1866/Artha-Flutter";
const DEFAULT_APK_ASSET_NAME = "artha-release.apk";

function normalizeEnvValue(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  return trimmed;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function findLocalApk(): { url: string; fileName: string; sizeLabel: string } | null {
  const downloadsDir = path.join(process.cwd(), "public", "downloads");

  try {
    if (!fs.existsSync(downloadsDir)) {
      return null;
    }

    const entries = fs
      .readdirSync(downloadsDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".apk"))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));

    if (entries.length === 0) {
      return null;
    }

    const preferred =
      entries.find((name) => name.toLowerCase() === "artha-release.apk") ??
      entries.find((name) => name.toLowerCase() === "artha.apk") ??
      entries[0];
    const fullPath = path.join(downloadsDir, preferred);
    const stats = fs.statSync(fullPath);

    if (stats.size <= 0) {
      return null;
    }

    return {
      url: `/downloads/${encodeURIComponent(preferred)}`,
      fileName: preferred,
      sizeLabel: formatBytes(stats.size),
    };
  } catch {
    return null;
  }
}

/**
 * Resolves the Android app distribution settings for Server Components.
 *
 * Priority:
 * 1. Google Play Store (`NEXT_PUBLIC_PLAY_STORE_URL`) for future public launch.
 * 2. Explicit custom APK URL (`NEXT_PUBLIC_APK_DOWNLOAD_URL`).
 * 3. Local APK in `public/downloads/`.
 * 4. Public GitHub Releases (`NEXT_PUBLIC_GITHUB_RELEASE_REPO`, default `devp1866/Artha-Flutter`)
 *    with live client-side auto-fetch for version, size, changelog, and SHA256SUMS.txt.
 */
export function getAppDistributionInfo(): AppDistributionInfo {
  const playStoreUrl = normalizeEnvValue(process.env.NEXT_PUBLIC_PLAY_STORE_URL);
  const externalApkUrl = normalizeEnvValue(process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL);
  const localApk = findLocalApk();

  const githubReleaseRepo =
    normalizeEnvValue(process.env.NEXT_PUBLIC_GITHUB_RELEASE_REPO) ??
    DEFAULT_GITHUB_RELEASE_REPO;
  const githubAssetName =
    normalizeEnvValue(process.env.NEXT_PUBLIC_APK_ASSET_NAME) ??
    DEFAULT_APK_ASSET_NAME;

  const githubFallbackUrl = `https://github.com/${githubReleaseRepo}/releases/latest/download/${encodeURIComponent(githubAssetName)}`;
  const checksumsUrl = `https://github.com/${githubReleaseRepo}/releases/latest/download/SHA256SUMS.txt`;

  const useGithubRelease = Boolean(!playStoreUrl && !externalApkUrl && !localApk);
  const apkUrl = externalApkUrl ?? localApk?.url ?? githubFallbackUrl;
  const isExternalApk = Boolean(externalApkUrl || useGithubRelease);

  let mode: DistributionMode = "apk";
  if (playStoreUrl) {
    mode = "play-store";
  }

  return {
    mode,
    playStoreUrl,
    apkUrl,
    apkFileName: localApk?.fileName ?? githubAssetName,
    apkSizeLabel: externalApkUrl || useGithubRelease ? null : (localApk?.sizeLabel ?? null),
    isExternalApk,
    versionLabel: normalizeEnvValue(process.env.NEXT_PUBLIC_APP_VERSION) ?? "Latest Release",
    minAndroid: "Android 8.0+",
    packageName: "com.artha.app",
    githubReleaseRepo,
    githubAssetName,
    checksumsUrl,
    signingSha256: normalizeEnvValue(process.env.NEXT_PUBLIC_ANDROID_SHA256),
    enableLiveGithubRelease: useGithubRelease,
  };
}
