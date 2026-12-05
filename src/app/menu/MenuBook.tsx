"use client";
import { useEffect, useRef, useState } from "react";
import { menuPages } from "./menu-pages";
const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const pill = "rounded-full border border-datiz-gold/50 px-5 py-2 text-sm uppercase tracking-widest text-datiz-gold transition-colors hover:bg-datiz-gold hover:text-datiz-teal disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-datiz-gold";
const label = (n: number) => roman[n] ?? String(n + 1);
function Back() {
  return (
    <div className="menu-back">
      <img src="/brand/logo-full.png" alt="DATIZ" className="menu-back-logo" draggable={false} />
      <span className="menu-back-orn"><i></i><b>◆</b><i></i></span>
      <span className="menu-back-sub">Catering Menu</span>
      <span className="menu-spine-r"></span>
    </div>
  );
}
export default function MenuBook() {
  const total = menuPages.length;
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const next = () => setIndex((i) => Math.min(i + 1, total - 1));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (zoom) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const turn = (e: React.MouseEvent<HTMLDivElement>) => {
    if (swiped.current) return;
    if (total === 1) { setZoom(true); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const frac = (e.clientX - r.left) / r.width;
    const two = window.innerWidth >= 768;
    if (frac > (two ? 0.5 : 0.35)) next(); else prev();
  };
  const touchStart = (e: React.TouchEvent<HTMLDivElement>) => { touchX.current = e.touches[0].clientX; };
  const touchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true;
      setTimeout(() => { swiped.current = false; }, 400);
      if (dx < 0) next(); else prev();
    }
  };
  return (
    <div>
      <div className="menu-scene">
        <div className="menu-stage">
          <div className="menu-cover"></div>
          <div className="menu-book" role="group" aria-label="Catering menu" onClick={turn} onTouchStart={touchStart} onTouchEnd={touchEnd}>
            <div className="menu-left"><Back /></div>
            {menuPages.map((src, i) => (
              <div key={src} className={"menu-leaf" + (i < index ? " flipped" : "")} style={{ zIndex: i < index ? 100 + i : total - i }}>
                <div className="menu-face menu-front">
                  <img src={src} alt={"DATIŹ catering menu, page " + (i + 1)} draggable={false} />
                  <span className="menu-frame"></span>
                  <span className="menu-frame-in"></span>
                  <span className="menu-corner tl"></span>
                  <span className="menu-corner tr"></span>
                  <span className="menu-corner bl"></span>
                  <span className="menu-corner br"></span>
                </div>
                <div className="menu-face menu-rear"><Back /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
        {total > 1 && <button onClick={prev} disabled={index === 0} className={pill}>Prev</button>}
        {total > 1 && <span className="min-w-28 text-center text-sm tracking-[0.35em] text-datiz-gold">{label(index)} / {label(total - 1)}</span>}
        {total > 1 && <button onClick={next} disabled={index >= total - 1} className={pill}>Next</button>}
        <button onClick={() => setZoom(true)} className={pill}>Zoom</button>
      </div>
      <p className="mt-5 text-center text-xs uppercase tracking-[0.3em] text-datiz-ivory/50">{total > 1 ? "Tap the menu to turn the page" : "Tap the menu to read it up close"}</p>
      {zoom && (
        <div className="menu-zoom fixed inset-0 z-[70] overflow-auto bg-black/90" onClick={() => setZoom(false)}>
          <button aria-label="Close" onClick={() => setZoom(false)} className="fixed right-5 top-4 z-[71] text-4xl text-datiz-gold">×</button>
          <div className="min-h-full p-4 pt-16">
            <img src={menuPages[index]} alt={"DATIŹ catering menu, page " + (index + 1)} onClick={(e) => e.stopPropagation()} style={{ width: "max(100%, min(1100px, 170vw))", maxWidth: "none" }} className="mx-auto block h-auto" />
          </div>
        </div>
      )}
    </div>
  );
}

