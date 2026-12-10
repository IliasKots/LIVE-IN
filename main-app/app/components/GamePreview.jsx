"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import styles from "../site.module.css";

const frames = ["flag-rush.png", ...[1, 2, 3].map(n => "flag-rush-preview-" + n + ".png")];

export default function GamePreview({ initialFrame = 0, crossfade = false }) {
  const [frame, setFrame] = useState(initialFrame);
  const [loadedFrame, setLoadedFrame] = useState(initialFrame);
  const readyFrames = useRef(new Set());
  function advance() {
    const next = (frame + 1) % frames.length;
    setFrame(next);
    if (crossfade && readyFrames.current.has(next)) setLoadedFrame(next);
  }
  const captionFrame = crossfade ? loadedFrame : frame;
  return <div className={styles.demo}>
    {crossfade ? <figure className={styles.frameStack}>
      {frames.map((file, index) => <Image
        key={file} loading="eager" src={"/" + file} width={900} height={520} sizes="(max-width: 720px) 90vw, 620px"
        alt={index === loadedFrame ? (index ? "Flag Rush screenshot " + index : "Flag Rush game artwork") : ""}
        data-visible={index === loadedFrame} onLoad={() => {
          readyFrames.current.add(index);
          if (index === frame) setLoadedFrame(index);
        }}/>)}
    </figure> : <Image src={"/" + frames[frame]} alt={frame ? "Flag Rush screenshot " + frame : "Flag Rush game artwork"} width={900} height={520} priority={initialFrame === 0}/>}
    <div><span aria-live="polite">{captionFrame ? "Screenshot " + captionFrame + " of 3" : "Flag Rush"}</span>
      <button type="button" onClick={advance}>
        {frame === 0 ? "Preview game →" : frame === 3 ? "Back to cover" : "Next screenshot →"}
      </button></div>
  </div>;
}
