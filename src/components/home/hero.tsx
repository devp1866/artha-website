"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, Play, Smartphone } from "lucide-react";
import type { AppDistributionInfo } from "@/lib/app-release";
import { useLatestAndroidRelease } from "@/hooks/use-latest-android-release";

interface HeroSectionProps {
  distribution: AppDistributionInfo;
}

export function HeroSection({ distribution }: HeroSectionProps) {
  const { release } = useLatestAndroidRelease(
    distribution.githubReleaseRepo,
    distribution.githubAssetName,
    distribution.enableLiveGithubRelease
  );

  const activeApkUrl = release?.downloadUrl ?? distribution.apkUrl;
  const activeVersion = release?.tagName ?? distribution.versionLabel;
  const activeSize = release?.sizeLabel ?? distribution.apkSizeLabel;

  return (
    <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 lg:pt-48 lg:pb-32">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-peach via-accent-sky to-accent-aqua">
              Artha
            </span>
          </h1>
          <p className="text-xl md:text-3xl text-muted-foreground font-medium">
            Master your wealth. Track every penny. Manage your ledgers.
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The ultimate personal finance app combining seamless expense tracking with a dedicated &quot;app within the app&quot; for your personal lend and borrow ledgers.
          </p>

          <div className="pt-6 space-y-4">
            {distribution.mode === "play-store" && distribution.playStoreUrl ? (
              <div className="flex flex-col items-center gap-3">
                <a
                  href={distribution.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg w-full sm:w-auto"
                >
                  <Play className="w-7 h-7 fill-current shrink-0" />
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      Get it on
                    </span>
                    <span className="text-lg font-bold">Google Play</span>
                  </div>
                </a>
                {activeApkUrl && (
                  <Link
                    href="/download"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
                  >
                    Or download direct Android APK &rarr;
                  </Link>
                )}
              </div>
            ) : activeApkUrl ? (
              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
                  <a
                    href={activeApkUrl}
                    download={distribution.isExternalApk ? undefined : "artha-release.apk"}
                    target={distribution.isExternalApk ? "_blank" : undefined}
                    rel={distribution.isExternalApk ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg w-full sm:w-auto"
                  >
                    <Download className="w-6 h-6 shrink-0" />
                    <div className="flex flex-col items-start leading-tight">
                      <span className="text-[10px] uppercase tracking-wider opacity-80">
                        {activeSize
                          ? `${activeVersion} • ${activeSize}`
                          : `Android ${activeVersion} • APK`}
                      </span>
                      <span className="text-lg font-bold">Download for Android</span>
                    </div>
                  </a>

                  <Link
                    href="/download"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-border bg-card/80 hover:bg-muted text-foreground text-sm font-semibold transition-colors w-full sm:w-auto"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>Install Guide &amp; Release Notes</span>
                  </Link>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {distribution.packageName} &bull; Signed Release APK &bull; {distribution.minAndroid}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg w-full sm:w-auto"
                >
                  <Smartphone className="w-7 h-7 shrink-0" />
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      Android {activeVersion} • Direct APK
                    </span>
                    <span className="text-lg font-bold">Get Artha for Android</span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-accent-sky/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50 dark:opacity-20" />
    </section>
  );
}
