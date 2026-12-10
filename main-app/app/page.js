import { PLAYLIVE_POINT_PACKS } from "@/lib/points-catalog.mjs";
import Mix from "./components/Mix";

export const metadata = { alternates: { canonical: "/" } };

const games = [
  ["Tower Battle", "tower-battle.png", "Teams race to reach 500 points first."],
  ["Disco", "disco.png", "Viewers become dancers in a neon nightclub."],
  ["Red Green Light", "SquidGame.png", "A stop-and-go challenge played by your chat."],
  ["World Cup", "score_goal.png", "Rally your audience behind their country."],
  ["Drive Rush", "driverush.png", "Put your viewers in control of a race."],
  ["Score Goal", "football_modern.png", "Pick a team and push for the next goal."],
  ["Spacecrafts Race", "space_modern.png", "Gifts send spacecraft racing across the screen."]
];
const packs = PLAYLIVE_POINT_PACKS.map(pack => [
  pack.id, Number(pack.points).toLocaleString("en-US"), Number(pack.priceMinor) / 100
]);

export default function Home() {
  return <Mix games={games} packs={packs} shop="/launcher/points" />;
}
