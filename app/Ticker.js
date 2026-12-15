"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Styles live inside the shadow root, so page CSS can't touch them (and vice versa).
const css = `
:host{display:block}
.box{max-width:320px;border:1px solid #333;border-radius:12px;overflow:hidden;background:#1c1c1c;box-shadow:0 4px 16px #0003}
.t{overflow:hidden;white-space:nowrap;background:#111;color:#fff;font:14px/1 system-ui,sans-serif;padding:10px 0}
.m{display:inline-block;padding-left:100%;animation:s 20s linear infinite}
.t:hover .m{animation-play-state:paused}
span{margin-right:2rem}
.c{background:#1c1c1c;color:#fff;font:13px system-ui,sans-serif;padding:10px}
.h{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.h button{background:none;border:0;color:inherit;cursor:pointer;font-size:16px;padding:2px 8px}
.g{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:2px}
.g b{opacity:.6;font-weight:500}
.g i{font-style:normal;padding:4px 0;border-radius:4px}
.g i.n{background:#fff;color:#111}
@keyframes s{to{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){.m{animation:none;padding-left:1rem}}
`;

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

function Calendar() {
  const [d, setD] = useState(() => new Date());
  const y = d.getFullYear(), m = d.getMonth(), now = new Date();
  const blanks = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const go = (n) => setD(new Date(y, m + n, 1));
  return (
    <div className="c">
      <div className="h">
        <button onClick={() => go(-1)} aria-label="Previous month">‹</button>
        <strong>{d.toLocaleString("en", { month: "long", year: "numeric" })}</strong>
        <button onClick={() => go(1)} aria-label="Next month">›</button>
      </div>
      <div className="g">
        {DAYS.map((x, i) => <b key={i}>{x}</b>)}
        {Array.from({ length: blanks }, (_, i) => <i key={"b" + i} />)}
        {Array.from({ length: days }, (_, i) => (
          <i key={i} className={y === now.getFullYear() && m === now.getMonth() && i + 1 === now.getDate() ? "n" : ""}>{i + 1}</i>
        ))}
      </div>
    </div>
  );
}

export default function Ticker({ items }) {
  const host = useRef(null);
  const [root, setRoot] = useState(null);
  useEffect(() => setRoot(host.current.shadowRoot ?? host.current.attachShadow({ mode: "open" })), []);
  return (
    <div ref={host}>
      {root && createPortal(
        <>
          <style>{css}</style>
          <div className="box">
          <div className="t" role="marquee"><div className="m">{items.map((i) => <span key={i}>{i}</span>)}</div></div>
          <Calendar />
          </div>
        </>,
        root
      )}
    </div>
  );
}
