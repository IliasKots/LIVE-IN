import Image from "next/image";
import Link from "next/link";
import { launcherDownload } from "@/lib/launcher-download";
import InstallerLink from "./InstallerLink";
import s from "./download.module.css";

export const metadata = {
  title: { absolute: "Download PlayLive Launcher for Windows" },
  alternates: { canonical: "/download" },
  description: "Download the PlayLive Windows launcher and set up your first TikTok LIVE game."
};

export default function DownloadPage() {
  return <main className={s.page}>
    <section className={s.hero} aria-labelledby="download-title">
      <div>
        <Image src="/playlive-icon.png" alt="" width={64} height={64} />
        <h1 id="download-title">Download PlayLive</h1>
        <p className={s.intro}>Choose a game, connect your TikTok LIVE, and give your viewers the controls.</p>
        <InstallerLink draftHref={process.env.VERCEL_ENV === "preview" ? process.env.PLAYLIVE_INSTALLER_DRAFT_URL : null} />
        <p className={s.details}>{launcherDownload.details}</p>
        <p className={s.details}>Version {launcherDownload.version}</p>
      </div>
      <figure className={s.preview}>
        <Image src="/playlive-launcher-preview.webp" alt="PlayLive Launcher showing the game library in dark mode" width={1600} height={900} sizes="(max-width: 800px) 90vw, 52vw" priority />
      </figure>
    </section>
    <section className={s.setup}>
      <h2>After downloading</h2>
      <ol>
        <li>Open <strong>{launcherDownload.filename}</strong> from your downloads.</li>
        <li>Select <strong>Install</strong>, then open <strong>PlayLive Launcher</strong> from the Windows Start menu.</li>
        <li>Sign in and choose your first game. <Link href="/setup-guide">Read the setup guide</Link></li>
      </ol>
    </section>
  </main>;
}
