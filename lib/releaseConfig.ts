/**
 * Centralized LASERGO release configuration.
 * Update these values once an official verified release is published.
 * Never invent download URLs, versions, sizes, or dates.
 */
export const RELEASE_CONFIG = {
  VERSION: "v1.0.0",
  DOWNLOAD_URL:
    "https://github.com/mithun-glitch/LaserGo/releases/download/v1.0.0/LaserGo-onefile.exe",
  FILE_SIZE: "54.3 MB",
  RELEASE_DATE: "21 December 2026",
  PLATFORM: "Windows 10 / 11",
  FILE_FORMAT: "EXE",
  FILE_NAME: "LaserGo-onefile.exe",
  RELEASE_NOTES:
    "Official v1.0.0 Windows release available via GitHub Releases.",
  OPEN_SOURCE_STATUS:
    "Licensing and source availability details will be published with the official release.",
} as const;

export const HAS_DOWNLOAD_URL = RELEASE_CONFIG.DOWNLOAD_URL.trim().length > 0;
