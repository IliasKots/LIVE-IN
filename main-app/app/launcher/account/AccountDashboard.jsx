import Link from "next/link";
import { launcherDownload } from "@/lib/launcher-download";
import s from "./account.module.css";

export default function AccountDashboard({ displayName, email, verified, createdAt, pointsPanel }) {
  return <main className={s.page}><div className={s.container}>
    <header className={s.header}>
      <div><p>Creator dashboard</p><h1>Welcome, {displayName}.</h1></div>
      <Link href="/">Back to website</Link>
    </header>
    <div className={s.grid}>
      <section className={s.launcher}>
        <p>PlayLive for Windows</p><h2>Your TikTok LIVE games</h2>
        <p>Open the launcher, choose a game and invite your chat to play.</p>
        <div className={s.actions}><a className={s.download} href="/download">Download launcher ↓</a><Link href="/#games">Browse games</Link></div>
        <small>{launcherDownload.details}</small>
      </section>
      <section className={s.wallet}>
        <p>Creator wallet</p><h2>1 diamond = 1 point</h2>
        <p>In paid games, each gift diamond uses one PlayLive point. Top up before your next LIVE.</p>
        <Link href="/#points">Compare points packs →</Link>
      </section>
      <section className={s.card}><h2>Account details</h2>
        <dl><div><dt>Display name</dt><dd>{displayName}</dd></div>
          <div><dt>Email</dt><dd>{email}</dd></div>
          <div><dt>Email status</dt><dd className={verified ? s.verified : s.pending}>{verified ? "Verified" : "Verification required"}</dd></div>
          <div><dt>Member since</dt><dd>{createdAt}</dd></div>
        </dl>
      </section>
      <section className={s.card}><h2>Account access</h2>
        <nav className={s.links} aria-label="Account resources">
          <Link href="/launcher/forgot-password">Reset password →</Link>
          <Link href="/access">Access existing licenses →</Link>
          <Link href="/setup-guide">Read the setup guide →</Link>
        </nav>
        <form action="/api/auth/sign-out" method="POST"><button type="submit">Sign out</button></form>
      </section>
    </div>
    {pointsPanel}
  </div></main>;
}