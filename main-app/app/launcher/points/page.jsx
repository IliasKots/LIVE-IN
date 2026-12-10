import { redirect } from 'next/navigation';
import { PLAYLIVE_POINT_PACKS } from '@/lib/points-catalog.mjs';
import { createClient } from '@/lib/supabase/server';
import { getPointAccount } from '@/lib/points-core.mjs';
import { pointsEnabled } from '@/lib/points';
import { getPublicItchPacks } from '@/lib/points-itch';
import { packsResponse } from '@/lib/points-lemonsqueezy-core.mjs';
import HostedPointsShop from './HostedPointsShop';
import { webOrderProvider } from './provider';
import PointsShop from './PointsShop';
import styles from './points-shop.module.css';
import { PURCHASE_UUID } from '@/lib/points-purchases-core.mjs';

export const dynamic = 'force-dynamic';
export default async function PointsPage({ searchParams }) {
  const params = await searchParams;
  if (process.env.VERCEL_ENV === 'preview' && process.env.PLAYLIVE_PREVIEW_POINTS_SHOP_URL && !params?.intent) {
    const shop = new URL(process.env.PLAYLIVE_PREVIEW_POINTS_SHOP_URL);
    if (PLAYLIVE_POINT_PACKS.some(pack => pack.id === params?.pack)) shop.searchParams.set('pack', params.pack);
    redirect(shop.href);
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let balance = null;
  if (user && pointsEnabled()) {
    try { balance = (await getPointAccount(supabase, user.id)).balance; } catch { /* A failed read must not display a false zero. */ }
  }
  const provider = webOrderProvider();
  // Existing itch.io intents must finish on their original provider.
  if (provider && !PURCHASE_UUID.test(params?.intent ?? '')) {
    return <HostedPointsShop catalog={packsResponse(provider.getConfig())} selected={params?.pack} balance={balance}
      signedIn={Boolean(user?.email_confirmed_at)} failed={params?.checkout === 'unavailable'} />;
  }
  return <main className={styles.page}><PointsShop packs={getPublicItchPacks()} signedIn={Boolean(user?.email_confirmed_at)} balance={balance}
    selectedPackId={typeof params?.pack === 'string' ? params.pack : null}
    selectedIntentId={typeof params?.intent === 'string' && PURCHASE_UUID.test(params.intent) ? params.intent : null}
    autoCheckout={params?.checkout === '1'} /></main>;
}
