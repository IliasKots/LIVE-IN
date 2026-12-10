"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { launcherDownload } from "@/lib/launcher-download";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import DiamondCalculator from "./DiamondCalculator";
import GamePreview from "./GamePreview";
import s from "./mix.module.css";

const categories = {
  Racing: ["Flag Rush", "Drive Rush", "Spacecrafts Race"],
  Team: ["Tower Battle", "World Cup", "Score Goal"],
  Party: ["Disco", "Red Green Light"]
};

export default function Mix({ games, packs, shop }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState("starter");
  const [id, amount, price] = packs.find(([key]) => key === selected);
  const previewDialog = useRef(null);
  const [previewRequested, setPreviewRequested] = useState(false);
  const reduceMotion = useReducedMotion();
  const [, starterAmount, starterPrice] = packs[0];
  const starterRate = Number(starterAmount.replaceAll(",", "")) / starterPrice;
  const library = [["Flag Rush", "flag-rush.png", "Pick a country and send gifts to boost its runner."], ...games];
  const visible = category === "All" ? library : library.filter(([name]) => categories[category].includes(name));

  function openPreview() {
    setPreviewRequested(true);
    previewDialog.current?.showModal();
  }

  return <main className={s.page}>
    <section className={s.hero}>
      <div className={s.heroCopy}>
        <h1>Games your chat plays on <span>TikTok LIVE.</span></h1>
        <p><strong>We build the games</strong>, <strong>you set the stage</strong>, and <strong>together</strong> we give your chat a part to play.</p>
        <strong className={s.rate}>1 point = 1 diamond</strong>
        <div className={s.actions}>
          <a className={s.primary} href="/download">Download Windows launcher <span aria-hidden="true">&darr;</span></a>
          <a className={s.secondary} href="#games">Browse games</a>
        </div>
        <small>{launcherDownload.details}</small>
      </div>
      <figure className={s.spotlight}>
        <Image src="/tower-battle.png" alt="Tower Battle game artwork" width={315} height={250} sizes="(max-width: 760px) 90vw, 46vw" priority/>
        <figcaption>
          <div><strong>Tower Battle</strong><p>Pick a side. First team to 500 points wins.</p></div>
          <a aria-label="Explore Tower Battle on itch.io" href="https://tiktok-live-games.itch.io/tower-battle-tiktok-live-interactive-game-customizable" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">&#8599;</span></a>
        </figcaption>
      </figure>
    </section>
    <section id="games" className={s.games}>
      <div className={s.heading}><h2>Find your next LIVE game</h2>
        <div className={s.filters} role="group" aria-label="Game categories">{["All", ...Object.keys(categories)].map(key =>
          <button key={key} type="button" aria-pressed={key===category} onClick={() => setCategory(key)}>{key}</button>)}</div>
      </div>
      <div className={s.grid}>
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(([name,image,copy]) => <motion.article key={name}
            layout={reduceMotion ? false : "position"}
            layoutDependency={category}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{
              duration: reduceMotion ? 0 : 0.14,
              layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }}>
        <Image src={"/"+image} alt="" width={540} height={320} sizes="(max-width:480px) 90vw, (max-width:740px) 44vw, (max-width:1050px) 29vw, 280px"/>
        <div><h3>{name}</h3><p>{copy}</p>
          {name === "Flag Rush" && <button className={s.previewLink} type="button" onClick={openPreview}>View screenshots →</button>}
        </div>
      </motion.article>)}
        </AnimatePresence>
      </div>
      <dialog ref={previewDialog} className={s.preview} aria-labelledby="mix-preview-title"
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className={s.dialogBody}>
          <div className={s.heading}><h3 id="mix-preview-title">Flag Rush screenshots</h3>
            <button type="button" onClick={() => previewDialog.current?.close()}>Close</button></div>
          {previewRequested && <GamePreview initialFrame={1} crossfade/>}
        </div>
      </dialog>
    </section>
    <section id="points" className={s.packs}>
      <div className={s.heading}><h2>Choose your top-up</h2><span>One-time purchase · USD</span></div>
      <p className={s.pointsIntro}>Each gift diamond uses one PlayLive point in paid games. Likes, comments and joins are free.</p>
      <div className={s.options} role="group" aria-label="Points packs">
        {packs.map(([key, n, cost]) => {
          const extra = Number(n.replaceAll(",", "")) - cost * starterRate;
          return <button key={key} type="button" aria-pressed={key === selected} onClick={() => setSelected(key)}>
            <span className={s.packName}>{key}<i aria-hidden="true">{key === selected ? "✓" : ""}</i></span>
            <strong>{n}</strong><small>PlayLive points</small>
            <span className={s.packPrice}><b>${cost}</b>{extra > 0 && <small>+{extra.toLocaleString("en-US")} points¹</small>}</span>
          </button>;
        })}
      </div>
      <p className={s.packNote}>¹ Extra points compared with the same spend on Starter packs.</p>
      <div className={s.summary}>
        <p aria-live="polite"><strong key={id}>{amount} points</strong><span>One-time total · ${price} USD</span></p>
        {shop ? <a href={shop + "?pack=" + id}>Continue to points shop <span aria-hidden="true">→</span></a> : <span>Top up in the launcher wallet.</span>}
      </div>
    </section>
    <DiamondCalculator/>
    <footer className={s.foot}><strong>PlayLive</strong><nav aria-label="Resources">
      <a href="/setup-guide">Setup guide</a><a href="/faq">FAQ</a><a href="/access">License access</a><a href="/Privacy-Policy">Privacy</a><a href="/Terms-of-service">Terms</a><a href="/Refund-Policy">Refunds</a><a href="mailto:liveinhelp.iliaskot@gmail.com">Support</a>
    </nav></footer>
  </main>;
}
