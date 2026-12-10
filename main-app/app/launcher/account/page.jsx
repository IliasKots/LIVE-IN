import PointsPanel from "./PointsPanel";
import { webOrderProvider } from "../points/provider";
import { pointsEnabled } from "@/lib/points";

import { redirect } from "next/navigation";
import AccountDashboard from "./AccountDashboard";

import { createClient } from "@/lib/supabase/server";


export default async function AccountPage({ searchParams }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/launcher/sign-in");
  }

  const metadata = user.user_metadata || {};

  const displayName =
    metadata.display_name ||
    user.email?.split("@")[0] ||
    "PlayLive User";

  const createdAt = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Unknown";

  const emailVerified = Boolean(user.email_confirmed_at);

  const query = await searchParams;
  const panel = pointsEnabled() ? <PointsPanel supabase={supabase} userId={user.id}
    cursor={query?.pointsCursor ?? null} purchaseEnabled={webOrderProvider()?.getConfig().state === "ready"} /> : null;
  return <AccountDashboard pointsPanel={panel} displayName={displayName} email={user.email} verified={emailVerified} createdAt={createdAt}/>;
}
