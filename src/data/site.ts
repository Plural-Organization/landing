export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB_CLIENT = "/app";
export const INSTALL = "curl -fsSL https://raw.githubusercontent.com/Plural-Organization/Plural/main/install.sh | sh";

// Plural Code, the desktop app. These names stay the same across releases, so the links always fetch the newest build.
const DESKTOP_RELEASES = `${REPO}/releases/latest/download`;
export const DESKTOP = {
  arm64: `${DESKTOP_RELEASES}/Plural-Code-arm64.dmg`,
  x64: `${DESKTOP_RELEASES}/Plural-Code-x64.dmg`,
} as const;

// Every desktop build of the newest release, for /download. Windows and Linux since 0.4.13.
export const BUILDS = {
  macArm: DESKTOP.arm64,
  macIntel: DESKTOP.x64,
  windows: `${DESKTOP_RELEASES}/Plural-Code-x64.exe`,
  linuxAppImage: `${DESKTOP_RELEASES}/Plural-Code-x86_64.AppImage`,
  linuxDeb: `${DESKTOP_RELEASES}/Plural-Code-amd64.deb`,
  linuxDebArm: `${DESKTOP_RELEASES}/Plural-Code-arm64.deb`,
} as const;

export const LINKS = {
  docs: "https://plrl.host/docs",
  threatModel: "https://plrl.host/docs/security",
  releases: `${REPO}/releases`,
};

export const LEGAL = { privacyUpdated: "December 24, 2026", termsUpdated: "December 17, 2026", email: "frichaplay@gmail.com", license: `${REPO}/blob/main/LICENSE` };

/** Where "Contact sales" letters go. */
export const SALES = { email: LEGAL.email };
