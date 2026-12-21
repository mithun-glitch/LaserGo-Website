/**
 * Centralized LASERGO release configuration.
 * Update these values once an official verified release is published.
 * Never invent download URLs, versions, sizes, or dates.
 */
export interface ReleaseEntry {
  readonly version: string;
  readonly name: string;
  readonly badge: string;
  readonly isLatest: boolean;
  readonly downloadUrl: string;
  readonly fileName: string;
  readonly fileSize: string;
  readonly releaseDate?: string;
  readonly description: string;
}

export const RELEASES: readonly ReleaseEntry[] = [
  {
    version: "v1.0.1",
    name: "LaserGo v1.0.1",
    badge: "Latest Version",
    isLatest: true,
    downloadUrl:
      "https://github.com/mithun-glitch/LaserGo/releases/download/v1.0.1/LaserGo-v1.0.1.exe",
    fileName: "LaserGo-v1.0.1.exe",
    fileSize: "54.3 MB",
    description:
      "Latest release with the floating control menu, step-by-step drawing Undo and improved Windows desktop startup experience.",
  },
  {
    version: "v1.0.0",
    name: "LaserGo v1.0.0",
    badge: "Previous Release",
    isLatest: false,
    downloadUrl:
      "https://github.com/mithun-glitch/LaserGo/releases/download/v1.0.0/LaserGo-onefile.exe",
    fileName: "LaserGo-onefile.exe",
    fileSize: "54.3 MB",
    releaseDate: "21 December 2026",
    description: "Original LaserGo release.",
  },
] as const;

export const LATEST_RELEASE: ReleaseEntry = RELEASES[0];
export const PREVIOUS_RELEASES: readonly ReleaseEntry[] = RELEASES.slice(1);

export const RELEASE_CONFIG = {
  VERSION: LATEST_RELEASE.version,
  DOWNLOAD_URL: LATEST_RELEASE.downloadUrl,
  FILE_SIZE: LATEST_RELEASE.fileSize,
  RELEASE_DATE: LATEST_RELEASE.releaseDate ?? "Latest",
  PLATFORM: "Windows 10 / 11",
  FILE_FORMAT: "EXE",
  FILE_NAME: LATEST_RELEASE.fileName,
  RELEASE_NOTES: LATEST_RELEASE.description,
  OPEN_SOURCE_STATUS:
    "Licensing and source availability details will be published with the official release.",
} as const;

export const HAS_DOWNLOAD_URL = RELEASE_CONFIG.DOWNLOAD_URL.trim().length > 0;
