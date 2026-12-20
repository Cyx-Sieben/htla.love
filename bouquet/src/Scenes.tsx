import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { raster, Bouquet } from "./Bouquet";
import { useGift } from "./store";
import { recipient } from "./config";

export function Bloom() {
  const { choice, go } = useGift();
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [complete, done] = useState(false),
    [fallback, setFallback] = useState(false);
  useEffect(() => {
    let live = true,
      frame = 0;
    raster(choice, 80)
      .then((src) => {
        if (!live) return;
        const ctx = canvas.current!.getContext("2d")!,
          pixels = src
            .getContext("2d")!
            .getImageData(0, 0, src.width, src.height).data;
        const start = performance.now(),
          pitch = 4;
        const paint = (now: number) => {
          if (!live) return;
          const t = reduced ? 1 : Math.min(1, (now - start) / 2100);
          ctx.clearRect(0, 0, 320, 332);
          for (let y = Math.floor((1 - t) * src.height); y < src.height; y++)
            for (let x = 0; x < src.width; x++) {
              let i = 4 * (y * src.width + x);
              if (pixels[i + 3] < 90) continue;
              ctx.fillStyle = `rgb(${pixels[i]},${pixels[i + 1]},${pixels[i + 2]})`;
              ctx.fillRect(x * pitch, y * pitch, 3, 3);
            }
          if (t < 1) frame = requestAnimationFrame(paint);
          else done(true);
        };
        frame = requestAnimationFrame(paint);
      })
      .catch(() => {
        if (live) {
          setFallback(true);
          done(true);
        }
      });
    return () => {
      live = false;
      cancelAnimationFrame(frame);
    };
  }, [choice, reduced]);
  return (
    <main className="bloom-scene">
      <div className="crtglass">
        {fallback ? (
          <Bouquet c={choice} />
        ) : (
          <canvas
            ref={canvas}
            width={320}
            height={332}
            aria-label="Your bouquet blooming in colored LED dots"
            role="img"
          />
        )}
      </div>
      {complete && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1>for {recipient}</h1>
          <button onClick={() => go("desktop")}>Open your memories</button>
        </motion.div>
      )}
    </main>
  );
}
