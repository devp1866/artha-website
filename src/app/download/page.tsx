import type { Metadata } from "next";
import { getAppDistributionInfo } from "@/lib/app-release";
import { AndroidDownloadView } from "@/components/download/android-download-view";

export const metadata: Metadata = {
  title: "Download Artha for Android | Artha",
  description:
    "Download the latest signed Artha Android APK (com.artha.app), verify SHA-256 checksums, view release notes, and follow 3-step install instructions.",
  openGraph: {
    title: "Download Artha for Android | Artha",
    description:
      "Download the latest signed Artha Android APK with live version info, checksum verification, and install steps.",
    url: "/download",
  },
};

export default function DownloadPage() {
  const distribution = getAppDistributionInfo();

  return <AndroidDownloadView distribution={distribution} />;
}
