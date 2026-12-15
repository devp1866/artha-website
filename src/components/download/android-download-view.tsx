"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Play,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { AppDistributionInfo } from "@/lib/app-release";
import { useLatestAndroidRelease } from "@/hooks/use-latest-android-release";
import { ReleaseNotes } from "@/components/download/release-notes";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface AndroidDownloadViewProps {
  distribution: AppDistributionInfo;
}

const installSteps = [
  {
    number: "01",
    title: "Download the APK",
    description: (
      <>
        Tap <strong>Download for Android</strong> above and wait for{" "}
        <code className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono text-xs">
          artha-release.apk
        </code>{" "}
        to finish downloading. If your browser asks{" "}
        <em>&quot;File might be harmful&quot;</em>, tap{" "}
        <strong>Download anyway</strong>.
      </>
    ),
  },
  {
    number: "02",
    title: "Allow Browser Installs",
    description: (
      <>
        Tap the downloaded file — if Android prompts{" "}
        <strong>&quot;Allow installs from this source&quot;</strong>, toggle it{" "}
        <strong>ON</strong> once for your browser.
      </>
    ),
  },
  {
    number: "03",
    title: "Install or Update",
    description: (
      <>
        Tap <strong>Install</strong> (on future releases, tap{" "}
        <strong>Update</strong> — your existing SQLite ledger and settings stay
        intact).
      </>
    ),
  },
];

export function AndroidDownloadView({ distribution }: AndroidDownloadViewProps) {
  const { release, isLoading } = useLatestAndroidRelease(
    distribution.githubReleaseRepo,
    distribution.githubAssetName,
    distribution.enableLiveGithubRelease
  );
  const [copiedSha, setCopiedSha] = useState(false);

  const activeApkUrl = release?.downloadUrl ?? distribution.apkUrl;
  const activeVersion = release?.tagName ?? distribution.versionLabel;
  const activeSize = release?.sizeLabel ?? distribution.apkSizeLabel;
  const activeChecksumsUrl = release?.checksumsUrl ?? distribution.checksumsUrl;
  const releasesPageUrl = distribution.githubReleaseRepo
    ? `https://github.com/${distribution.githubReleaseRepo}/releases`
    : null;

  const handleCopySha = async () => {
    if (!distribution.signingSha256) return;
    try {
      await navigator.clipboard.writeText(distribution.signingSha256);
      setCopiedSha(true);
      window.setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <main className="container mx-auto py-12 md:py-16 px-4 sm:px-6 max-w-4xl flex-1">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8"
      >
        &larr; Back to Home
      </Link>

      {/* Header */}
      <div className="space-y-4 mb-10">
        <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold">
          <Smartphone className="w-4 h-4 shrink-0" />
          {distribution.mode === "play-store" ? (
            <span>Available on Android</span>
          ) : (
            <span>
              Android {activeVersion}
              {release?.publishedDate ? ` • Released ${release.publishedDate}` : ""}
            </span>
          )}
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">
          Download Artha
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl">
          Install the signed Android release directly to track expenses, view AI insights, and manage your Personal Ledger.
        </p>
      </div>

      {/* Primary Download Card */}
      <section
        aria-labelledby="download-card-heading"
        className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm mb-12 space-y-6"
      >
        <h2 id="download-card-heading" className="sr-only">
          Android App Download
        </h2>

        {distribution.mode === "play-store" && distribution.playStoreUrl ? (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Get Artha on Google Play
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base">
                Official release with automatic updates. Requires {distribution.minAndroid}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={distribution.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity font-semibold shadow-md"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Google Play</span>
              </a>
              {activeApkUrl && (
                <a
                  href={activeApkUrl}
                  target={distribution.isExternalApk ? "_blank" : undefined}
                  rel={distribution.isExternalApk ? "noopener noreferrer" : undefined}
                  download={distribution.isExternalApk ? undefined : "artha-release.apk"}
                  className="inline-flex items-center justify-center gap-2 border border-border bg-background text-foreground px-5 py-3.5 rounded-xl hover:bg-muted transition-colors text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Direct APK</span>
                </a>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                  {release?.releaseTitle || `Artha for Android (${activeVersion})`}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Direct signed release APK hosted via GitHub Releases while Play Store publishing is in progress.
                </p>
              </div>

              {activeApkUrl && (
                <a
                  href={activeApkUrl}
                  download={distribution.isExternalApk ? undefined : "artha-release.apk"}
                  target={distribution.isExternalApk ? "_blank" : undefined}
                  rel={distribution.isExternalApk ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3.5 rounded-xl hover:scale-[1.02] transition-transform font-semibold shadow-lg w-full md:w-auto shrink-0"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-base font-bold">Download for Android</span>
                    <span className="text-[11px] opacity-80">
                      {isLoading
                        ? "Checking latest release..."
                        : activeSize
                          ? `${activeVersion} • ${activeSize}`
                          : `${activeVersion} • ${distribution.minAndroid}`}
                    </span>
                  </span>
                </a>
              )}
            </div>

            {/* Verification & Metadata Copy Below Download Button */}
            <div className="pt-5 border-t border-border space-y-3 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2 text-foreground font-medium">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>
                  Platform: Android ({distribution.packageName}) &bull; Signed Release APK
                </span>
              </div>

              {distribution.signingSha256 && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground">
                  <span className="font-medium text-foreground shrink-0">
                    Signing Certificate SHA-256:
                  </span>
                  <div className="flex items-center gap-2 min-w-0">
                    <code className="px-2 py-1 rounded-md bg-muted text-foreground font-mono text-[11px] sm:text-xs break-all">
                      {distribution.signingSha256}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      aria-label="Copy Signing Certificate SHA-256"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-background hover:bg-muted text-foreground text-xs font-medium shrink-0 transition-colors"
                    >
                      {copiedSha ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground">
                {activeChecksumsUrl && (
                  <a
                    href={activeChecksumsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium"
                  >
                    <FileCheck2 className="w-4 h-4 shrink-0" />
                    <span>Checksum Verification: SHA256SUMS.txt</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
                {release?.versionedApkUrl && release.versionedApkName && (
                  <a
                    href={release.versionedApkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <span>Versioned file: {release.versionedApkName}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  Zero Ads &amp; {distribution.minAndroid}
                </span>
              </div>
            </div>
          </>
        )}
      </section>

      {/* 3-Step Install Instructions */}
      {distribution.mode !== "play-store" && (
        <section aria-labelledby="install-steps-heading" className="space-y-6 mb-12">
          <div className="space-y-2">
            <h2
              id="install-steps-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground"
            >
              3-Step Install Instructions
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Installing Artha takes under a minute. Future updates install cleanly over your existing app.
            </p>
          </div>

          <div className="grid gap-4">
            {installSteps.map((step) => (
              <div
                key={step.number}
                className="bg-card border border-border rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-5"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                  {step.number}
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Samsung Auto Blocker & Google Play Protect Troubleshooting */}
          <div className="bg-muted/50 border border-border rounded-2xl p-5 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
              Blocked by Samsung Auto Blocker or Google Play Protect?
            </h3>
            <Accordion className="w-full">
              <AccordionItem value="samsung-auto-blocker">
                <AccordionTrigger>
                  Samsung Galaxy: Disable Auto Blocker (One UI 6.1.1+)
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-2">
                  <p>
                    Newer Samsung phones enable <strong>Auto Blocker</strong> by default, which blocks all APK installs outside the Play Store or Galaxy Store.
                  </p>
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>Open <strong>Settings</strong> &rarr; <strong>Security and privacy</strong> &rarr; <strong>Auto Blocker</strong>.</li>
                    <li>Toggle <strong>Auto Blocker</strong> <strong>Off</strong> (confirm with PIN or biometrics if prompted).</li>
                    <li>Install Artha, then turn <strong>Auto Blocker</strong> back <strong>On</strong> afterward.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="play-protect">
                <AccordionTrigger>
                  Google Play Protect: &quot;Unsafe app blocked&quot; or unrecognized app
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-2">
                  <p>
                    Because Artha is not yet listed on the Play Store, Google Play Protect may warn before installing:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      On the Play Protect popup, tap <strong>More details</strong> &rarr; <strong>Install anyway</strong>.
                    </li>
                    <li>
                      If still blocked: open <strong>Google Play Store</strong> &rarr; tap your <strong>Profile icon</strong> &rarr; <strong>Play Protect</strong> &rarr; <strong>Settings (gear icon)</strong> &rarr; temporarily turn off <strong>Scan apps with Play Protect</strong>, install Artha, then turn it back <strong>On</strong>.
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      )}

      {/* Live Release Notes (Auto-fetched from GitHub Releases) */}
      <section
        aria-labelledby="release-notes-heading"
        className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 mb-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
          <h2 id="release-notes-heading" className="text-xl font-bold text-foreground">
            Release Notes {release?.tagName ? `(${release.tagName})` : ""}
          </h2>
          {(release?.releasePageUrl || releasesPageUrl) && (
            <a
              href={release?.releasePageUrl ?? releasesPageUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <span>View on GitHub Releases</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-2.5 py-2" aria-live="polite">
            <div className="h-4 w-1/3 bg-muted rounded animate-pulse" />
            <div className="h-3.5 w-full bg-muted rounded animate-pulse" />
            <div className="h-3.5 w-4/5 bg-muted rounded animate-pulse" />
          </div>
        ) : release?.notes ? (
          <ReleaseNotes markdown={release.notes} />
        ) : (
          <p className="text-sm sm:text-base text-muted-foreground">
            See full release notes and previous versions on{" "}
            {releasesPageUrl ? (
              <a
                href={releasesPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                GitHub Releases
              </a>
            ) : (
              "GitHub Releases"
            )}
            .
          </p>
        )}
      </section>

      {/* Support & Privacy Footer Callout */}
      <div className="text-sm text-muted-foreground flex flex-wrap items-center justify-between gap-4">
        <span>
          Need help or found a bug?{" "}
          <Link href="/support" className="text-primary hover:underline font-medium">
            Contact Support
          </Link>
        </span>
        <Link href="/privacy" className="text-primary hover:underline font-medium">
          Read Privacy Policy &rarr;
        </Link>
      </div>
    </main>
  );
}
