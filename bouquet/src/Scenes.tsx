import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { raster, Bouquet } from "./Bouquet";
import { useGift } from "./store";
import { recipient, sender } from "./config";
import { chime } from "./sounds";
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
          <button onClick={() => go("plug")}>Open your gift</button>
        </motion.div>
      )}
    </main>
  );
}
export function Plug() {
  const { go } = useGift(),
    controls = useAnimation(),
    port = useRef<HTMLDivElement>(null),
    usb = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const plugging = useRef(false);
  async function connect() {
    if (progress !== null || plugging.current) return;
    plugging.current = true;
    const a=usb.current!.getBoundingClientRect(),b=port.current!.getBoundingClientRect();
    const offset=new DOMMatrixReadOnly(getComputedStyle(usb.current!).transform==='none'?undefined:getComputedStyle(usb.current!).transform);
    await controls.start({x:offset.m41+b.left-a.right,y:offset.m42+b.top+b.height/2-a.top-a.height/2,transition:{duration:reduced?0:.22}});
    chime("plug");
    setProgress(0);
  }
  useEffect(() => {
    if (progress === null) return;
    if (progress === 100) {
      const t = setTimeout(() => go("desktop"), 280);
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => setProgress((p) => Math.min(100, (p ?? 0) + 10)),
      reduced ? 10 : 100,
    );
    return () => clearTimeout(t);
  }, [progress, go, reduced]);
  return (
    <main className="plug-scene">
      <div className="mini">A MEMORY STICK FROM {sender}</div>
      <h1>
        Plug it in to see
        <br />
        what’s inside
      </h1>
      <div className="plug-set">
        <div className="monitor">
          <div className="monitor-screen">
            {progress === null ? (
              <span>
                ♡<br />
                waiting for USB
              </span>
            ) : (
              <label>
                loading your memories…
                <progress max={100} value={progress} />
                {progress}%
              </label>
            )}
          </div>
          <div className="port" ref={port} aria-label="USB port" />
        </div>
        <div className="monitor-foot" />
      </div>
      {progress === null && (
        <>
          <motion.button
            ref={usb}
            drag
            dragMomentum={false}
            animate={controls}
            onDragEnd={() => {
              const a = usb.current!.getBoundingClientRect(),
                b = port.current!.getBoundingClientRect();
              if (
                a.right > b.left &&
                a.left < b.right &&
                a.bottom > b.top &&
                a.top < b.bottom
              )
                connect();
              else void controls.start({ x: 0, y: 0 });
            }}
            onClick={connect}
            className="usb"
            aria-label="Plug in the smiling USB"
          >
            <span>• ᴗ •</span>
            <i>♥</i>
          </motion.button>
          <div className="usbtag">a memory stick for {recipient}</div>
          <p>Drag it to the port, or tap to plug it in.</p>
        </>
      )}
    </main>
  );
}
