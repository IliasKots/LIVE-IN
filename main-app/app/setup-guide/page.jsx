import Link from "next/link";
import styles from "../site.module.css";
export default function Setup() {
  return <main className={styles.store}><section className={styles.section}><p className={styles.kicker}>Creator guide</p><h1>Set up your first stream</h1>
    <h3>1. Install the Windows launcher</h3><p><a href="/download">Download the PlayLive installer</a>, open the MSI, and select Install. Then open PlayLive Launcher (Staging) from the Windows Start menu.</p><p>Sign in to your launcher account. Choose your game and check the wallet balance before starting a paid game.</p>
    <h3>2. Connect your LIVE</h3><p>Use your streaming TikTok account in the launcher. Start the game and check the connection status for your LIVE.</p>
    <h3>3. Capture the game window</h3><p>In TikTok LIVE Studio, add a Window Capture source. Select the game output window, resize it to fit your scene, and check the preview.</p>
    <h3>4. Tell viewers how to join</h3><p>Explain the controls for your chosen game. In Flag Rush, invite viewers to pick a country and watch its runner.</p><div className={styles.actions}><Link href="/#games">Browse games</Link><Link href="/#points">See points packs</Link></div></section></main>;
}