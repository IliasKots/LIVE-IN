import Link from 'next/link';
import { beginWebCheckout } from './actions';
import s from './points-shop.module.css';

export default function HostedPointsShop({ catalog, selected, signedIn, balance, failed }) {
  const { packs } = catalog;
  const sorted = [...packs].sort((a, b) => Number(b.id === selected) - Number(a.id === selected));
  return <main className={s.page}><section className={s.shop}>
    <h1>Add points to your wallet</h1>
    {catalog.testMode && <p className={s.notice}>Test checkout. No real payment is taken.</p>}
    {balance !== null && <p>Your balance: <strong>{BigInt(balance).toLocaleString('en-US')} points</strong></p>}
    {failed && <p role="alert">Checkout could not open. Please try again.</p>}
    {packs.length === 0 && <p role="status">Points purchases are currently unavailable.</p>}
    <div className={s.packs}>{sorted.map(pack => <article className={s.pack} key={pack.id}>
      <h2>{pack.name}</h2>
      {pack.id === selected && <small>Selected pack</small>}
      <strong className={s.amount}>{BigInt(pack.points).toLocaleString('en-US')} points</strong>
      <p>{pack.priceLabel} {pack.currency}</p>
      {signedIn ? <form action={beginWebCheckout}>
        <input type="hidden" name="pack" value={pack.id} />
        <button type="submit" className={s.primary}>Continue to checkout</button>
      </form> : <Link className={s.primary} href={'/launcher/sign-in?returnTo=' +
        encodeURIComponent('/launcher/points?pack=' + pack.id)}>Sign in to buy points</Link>}
    </article>)}</div>
    <Link href="/launcher/account">Back to my account</Link>
  </section></main>;
}
