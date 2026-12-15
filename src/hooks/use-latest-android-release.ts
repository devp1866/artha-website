"use client";

import { useEffect, useState } from "react";

interface GitHubReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  assets?: GitHubReleaseAsset[];
}

export interface LiveAndroidRelease {
  tagName: string;
  releaseTitle: string;
  publishedDate: string | null;
  sizeLabel: string | null;
  downloadUrl: string | null;
  versionedApkName: string | null;
  versionedApkUrl: string | null;
  checksumsUrl: string | null;
  releasePageUrl: string;
  notes: string;
}

function formatPublishedDate(isoDate: string | null): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export function useLatestAndroidRelease(
  repo: string | null,
  preferredAssetName: string,
  enabled: boolean
): {
  release: LiveAndroidRelease | null;
  isLoading: boolean;
} {
  const shouldFetch = Boolean(enabled && repo);
  const [release, setRelease] = useState<LiveAndroidRelease | null>(null);
  const [hasSettled, setHasSettled] = useState<boolean>(false);

  useEffect(() => {
    if (!shouldFetch || !repo) {
      return;
    }

    const controller = new AbortController();

    async function loadLatestAndroidRelease() {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${repo}/releases/latest`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          return;
        }

        const data = (await res.json()) as GitHubReleaseResponse;
        const assets = Array.isArray(data.assets) ? data.assets : [];

        const primaryApk =
          assets.find((asset) => asset.name === preferredAssetName) ??
          assets.find((asset) => asset.name.toLowerCase().endsWith(".apk")) ??
          null;

        const versionedApk =
          assets.find(
            (asset) =>
              asset.name.toLowerCase().endsWith(".apk") &&
              asset.name !== primaryApk?.name
          ) ?? null;

        const shaAsset =
          assets.find((asset) => asset.name === "SHA256SUMS.txt") ?? null;

        const sizeMB =
          primaryApk && primaryApk.size > 0
            ? (primaryApk.size / (1024 * 1024)).toFixed(2)
            : null;

        setRelease({
          tagName: data.tag_name,
          releaseTitle: data.name?.trim() || data.tag_name,
          publishedDate: formatPublishedDate(data.published_at),
          sizeLabel: sizeMB ? `${sizeMB} MB` : null,
          downloadUrl: primaryApk?.browser_download_url ?? null,
          versionedApkName: versionedApk?.name ?? null,
          versionedApkUrl: versionedApk?.browser_download_url ?? null,
          checksumsUrl: shaAsset?.browser_download_url ?? null,
          releasePageUrl: data.html_url,
          notes: data.body?.trim() ?? "",
        });
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          return;
        }
        // Keep silent fallback to the direct /releases/latest/download/ URL
      } finally {
        if (!controller.signal.aborted) {
          setHasSettled(true);
        }
      }
    }

    loadLatestAndroidRelease();

    return () => {
      controller.abort();
    };
  }, [preferredAssetName, repo, shouldFetch]);

  return {
    release,
    isLoading: shouldFetch && !hasSettled,
  };
}
