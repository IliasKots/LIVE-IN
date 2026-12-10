"use client";
import { useState } from "react";
import { launcherDownload } from "@/lib/launcher-download";
import s from "./download.module.css";

export default function InstallerLink({ draftHref }) {
  const [requested, setRequested] = useState(false);
  if (!launcherDownload.href && draftHref) return <a className={s.button} href={draftHref}>Get the candidate installer on GitHub</a>;
  if (!launcherDownload.href) return <p role="status">The Windows installer is being prepared for release.</p>;
  return <>
    <a className={s.button} href={launcherDownload.href} download={launcherDownload.filename}
      onClick={() => setRequested(true)}>
      <span aria-hidden="true">↓</span> {requested ? "Download again" : "Download for Windows"}
    </a>
    <div role="status">{requested && <p className={s.status}>Check your browser’s downloads for <strong>{launcherDownload.filename}</strong>.</p>}</div>
  </>;
}
