"use client";

import { GrainGradient } from "@paper-design/shaders-react";
import { VIOLET } from "./Y2K";

// Backdrops for the multiplayer hero beyond the Y2K set: neon grids and orbs, each in the Violet accent.
// The shaders need hex; INK matches the Lime ink so the dark variants meet the page's own black.
const INK = { base: "#131316", soft: "#1d1a26" };

export type GridOptions = { light?: boolean; ceiling?: boolean; sun?: boolean; rings?: boolean; beams?: boolean; trails?: boolean };

/** A neon grid: a floor (and maybe a ceiling) receding to a lit horizon, with optional sun, rings, beams and trails. */
export function NeonGrid({ light, ceiling = true, sun, rings, beams, trails = true }: GridOptions) {
  return (
    <div className={light ? "mp-grid mp-grid--light absolute inset-0" : "mp-grid absolute inset-0"}>
      {sun && <div className="mp-stars" />}
      {sun && <div className="mp-sun" />}
      <div className="mp-grid__glow" />
      {ceiling && <div className="mp-grid__plane mp-grid__plane--ceiling" />}
      <div className="mp-grid__plane mp-grid__plane--floor" />
      {beams && (
        <div className="mp-beams">
          {[8, 17, 26, 71, 80, 91].map((x, i) => (
            <span key={x} className="mp-beam" style={{ "--x": `${x}%`, "--h": `${[38, 62, 28, 54, 34, 70][i]}%`, "--d": `${-i * 0.7}s` } as React.CSSProperties} />
          ))}
        </div>
      )}
      {rings && (
        <div className="mp-rings">
          <span className="mp-ring mp-ring--1" />
          <span className="mp-ring mp-ring--2" />
          <span className="mp-ring mp-ring--3" />
        </div>
      )}
      {trails && (
        <>
          <span className="mp-trail mp-trail--a" />
          <span className="mp-trail mp-trail--b" />
          <span className="mp-trail mp-trail--c" />
        </>
      )}
    </div>
  );
}

export type OrbKind = "ink" | "blob" | "ripple" | "eclipse" | "halo" | "twin";

/** Orbs: grainy shader spheres and blobs, a dark eclipse with a corona, or a lit planet with people in orbit. */
export function Orb({ kind, still }: { kind: OrbKind; still: boolean }) {
  const speed = still ? 0 : 0.4;
  if (kind === "ink") {
    return <GrainGradient className="absolute inset-0 size-full" colorBack={INK.base} colors={[VIOLET.deep, VIOLET.base, VIOLET.light]} softness={0.75} intensity={0.35} noise={0.4} shape="sphere" speed={speed} />;
  }
  if (kind === "blob") {
    return <GrainGradient className="absolute inset-0 size-full opacity-80" colorBack={`${VIOLET.wash}00`} colors={[VIOLET.light, VIOLET.base, VIOLET.deep]} softness={0.7} intensity={0.5} noise={0.3} shape="blob" speed={speed} />;
  }
  if (kind === "ripple") {
    return <GrainGradient className="absolute inset-0 size-full" colorBack={`${VIOLET.wash}00`} colors={[VIOLET.wash, VIOLET.light, VIOLET.deep]} softness={0.6} intensity={0.2} noise={0.25} shape="ripple" speed={speed} />;
  }
  if (kind === "eclipse") {
    return (
      <div className="mp-eclipse absolute inset-0">
        <span className="mp-eclipse__corona" />
        <span className="mp-eclipse__disc" />
      </div>
    );
  }
  if (kind === "twin") {
    return (
      <div className="absolute inset-0">
        <span className="mp-twin mp-twin--a" />
        <span className="mp-twin mp-twin--b" />
      </div>
    );
  }
  return (
    <div className="mp-halo absolute inset-0">
      <span className="mp-halo__planet" />
      {["mp-orbit mp-orbit--1", "mp-orbit mp-orbit--2", "mp-orbit mp-orbit--3"].map((n) => (
        <span key={n} className={n}>
          <i />
        </span>
      ))}
    </div>
  );
}
