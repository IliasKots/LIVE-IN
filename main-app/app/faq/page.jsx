import Link from "next/link";
import styles from "../site.module.css";
export default function FAQ() {
  return <main className={styles.store}><section className={styles.section}><h1>PlayLive questions</h1>
    <h2>Who pays for gift effects?</h2><p>The creator uses PlayLive Points for billable gifts in paid games. One verified creator diamond uses one point. Viewers can also participate through free interactions such as likes and comments.</p>
    <h3>How do I add points?</h3><p><Link href="/#points">Choose a points pack</Link> or select + beside your launcher balance. Use the same account for checkout and the launcher.</p>
    <h3>Where do I use my existing license?</h3><p><Link href="/access">Open license access</Link> to enter your key.</p>
    <h3>How do I show the game on stream?</h3><p><Link href="/setup-guide">Follow the setup guide</Link> to capture your game window.</p></section></main>;
}