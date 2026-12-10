import styles from "./sign-in/sign-in.module.css";
export default function WalletRule() {
  return (
      <aside className={styles.walletRule} aria-labelledby="gift-rate-title">
        <p>PlayLive points</p>
        <h2 id="gift-rate-title">1 diamond <span>=</span> 1 point</h2>
        <p>Your whole chat can play along. Likes, comments and joins are free. In paid games, you only spend points when a viewer sends a gift worth diamonds.</p>
        <small>Receive a gift worth <strong>100 diamonds</strong> and your wallet uses <strong>100 points</strong>.</small>
      </aside>
  );
}
