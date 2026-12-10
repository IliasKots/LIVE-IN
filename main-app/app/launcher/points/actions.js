'use server';
import { redirect } from 'next/navigation';
import { authenticatePointsBrowser } from '@/lib/points-itch';
import { createCheckoutOrder } from '@/lib/points-lemonsqueezy-core.mjs';
import { webOrderProvider } from './provider';

export async function beginWebCheckout(form) {
  const provider = webOrderProvider();
  const config = provider?.getConfig();
  const pack = config?.packs.find(item => item.id === form.get('pack'));
  if (!pack || config.state !== 'ready') redirect('/launcher/points?checkout=unavailable');

  const shop = '/launcher/points?pack=' + encodeURIComponent(pack.id);
  const buyer = await authenticatePointsBrowser();
  if (!buyer) redirect('/launcher/sign-in?returnTo=' + encodeURIComponent(shop));

  let destination;
  try {
    const order = await createCheckoutOrder(provider.getAdminClient(), config, buyer.userId, pack.id,
      fetch, provider.providerCheckout);
    destination = order.checkoutUrl;
  } catch {
    destination = shop + '&checkout=unavailable';
  }
  redirect(destination);
}
