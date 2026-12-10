const version = "1.0.1210";
const filename = `PlayLive-Launcher-${version}-x64.msi`;
const configuredUrl = process.env.NEXT_PUBLIC_PLAYLIVE_INSTALLER_URL;

export const launcherDownload = {
  version,
  filename,
  href: configuredUrl && (/^https:\/\//.test(configuredUrl) || configuredUrl === "/" + filename) ? configuredUrl : null,
  details: "Windows x64 MSI installer"
};
