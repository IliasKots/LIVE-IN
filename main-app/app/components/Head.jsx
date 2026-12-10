import Link from "next/link";
import Image from "next/image";
import styles from "../site.module.css";

export default function Header() {
  return <header className={styles.header}><nav aria-label="Main navigation">
    <Link href="/" aria-label="PlayLive home"><Image src="/playlive-icon.png" alt="" width={34} height={34}/><span>PlayLive</span></Link>
    <Link href="/#games">Games</Link><Link href="/setup-guide">Setup</Link><Link href="/launcher/sign-in">Sign in</Link><Link href="/#points">Get points ↗</Link>
  </nav></header>;
}