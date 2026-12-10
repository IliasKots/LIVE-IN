import 'server-only';
import { isLemonSqueezySelected, lemonSqueezyRouteDependencies } from '@/lib/points-lemonsqueezy';
import { isStripeSelected, stripeRouteDependencies } from '@/lib/points-stripe';

export function webOrderProvider() {
  if (isStripeSelected()) return stripeRouteDependencies;
  if (isLemonSqueezySelected()) return lemonSqueezyRouteDependencies;
  return null;
}
