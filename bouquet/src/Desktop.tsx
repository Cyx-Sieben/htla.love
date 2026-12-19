import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bouquet, savePNG } from "./Bouquet";
import { config, flowers, recipient, ribbons, sender } from "./config";
import { useGift, items, Item } from "./store";
const MemoryMap = lazy(() => import("./MemoryMap"));
const icons: Record<Item, string> = {
  letter: "✉️",
  bouquet: "💐",
  reasons: "🌟",
  memories: "🗂️",
  photos: "📷",
  song: "💿",
  heart: "💗",
  voice: "🎙️",
  plans: "📓",
  map: "🗺️",
  trash: "🗑️",
};
const ids = Object.keys(items) as Item[];
function Letter() {
  const c = useGift((s) => s.choice),
    reduced = useReducedMotion();
  const unique = [...new Set(c.flowers)];
  const message = [
    "My love,",
    config.letter,
    "You picked " +
      c.flowers.map((f) => flowers[f].toLowerCase()).join(", ") +
      ". " +
      unique.map((f) => config.flowerMeanings[f]).join(" "),
    "Forever yours, " + sender,
  ].join("\n\n");
  const [limit, set] = useState(reduced ? message.length : 0);
  useEffect(() => {
    if (limit >= message.length) return;
    const t = setInterval(
      () => set((n) => Math.min(n + 8, message.length)),
      35,
    );
    return () => clearInterval(t);
  }, [limit >= message.length, message.length]);
  return (
    <>
      <div className="lined">
        <span aria-hidden="true">{message.slice(0, limit)}</span>
        <span className="sr-only">{message}</span>
      </div>
      {limit < message.length && (
        <button onClick={() => set(message.length)}>Show whole letter</button>
      )}
    </>
  );
}
function Voice() {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, set] = useState(false),
    [error, fail] = useState(false);
  return (
    <>
      <h3>{config.voiceMemo.title}</h3>
      <div className={"wave " + (playing ? "playing" : "")} aria-hidden="true">
        {Array.from({ length: 34 }, (_, i) => (
          <i key={i} style={{ height: 8 + Math.abs(Math.sin(i * 4.1)) * 30 }} />
        ))}
      </div>
      {config.voiceMemo.src ? (
        <>
          <audio
            ref={ref}
            src={config.voiceMemo.src}
            onPlay={() => set(true)}
            onPause={() => set(false)}
            onEnded={() => set(false)}
            onError={() => fail(true)}
          />
          <button
            onClick={() => {
              if (playing) ref.current?.pause();
              else ref.current?.play().catch(() => fail(true));
            }}
          >
            {playing ? "Pause" : "Play voice memo"}
          </button>
          {error && <p>That recording couldn’t be played.</p>}
        </>
      ) : (
        <p>A little space for my voice. The recording hasn’t been added yet.</p>
      )}
    </>
  );
}
function Contents({
  id,
  photo,
  setPhoto,
  showPhoto,
}: {
  id: Item;
  photo: number | null;
  setPhoto: (i: number | null) => void;
  showPhoto: (i: number) => void;
}) {
  const { choice, checked, togglePlan } = useGift();
  const [n, next] = useState(0),
    [err, setErr] = useState("");
  const reduced = useReducedMotion();
  switch (id) {
    case "letter":
      return <Letter />;
    case "bouquet":
      return (
        <>
          <div className="polaroid">
            <Bouquet c={choice} />
            <em>{choice.tag || "Picked by you"}</em>
          </div>
          {[...new Set(choice.flowers)].map((f) => (
            <p key={f}>
              <b>{flowers[f]}</b> · {config.flowerMeanings[f]}
            </p>
          ))}
          <button
            onClick={() =>
              savePNG(choice).catch(() => setErr("PNG export was unavailable."))
            }
          >
            Save bouquet PNG
          </button>
          {err}
        </>
      );
    case "reasons":
      return (
        <>
          <div className="sticky">
            {config.reasons[n % config.reasons.length]}
          </div>
          <button onClick={() => next(n + 1)}>Another reason</button>
        </>
      );
    case "memories":
      return (
        <div className="memories">
          {config.memories.map((m, i) => (
            <p key={m}>
              <small>Memory {i + 1}</small>
              {m}
            </p>
          ))}
        </div>
      );
    case "photos": {
      const photos = config.photos;
      if (photo === null)
        return (
          <div className="photos">
            {photos.map((p, i) => (
              <button key={p.src} onClick={() => setPhoto(i)}>
                <img src={p.src} alt={p.alt} />
                <span>photo_0{i + 1}.jpg</span>
              </button>
            ))}
          </div>
        );
      const p = photos[photo];
      return (
        <>
          <div className="polaroid">
            <img src={p.src} alt={p.alt} />
            <em>{p.caption}</em>
          </div>
          <div className="actions">
            <button
              onClick={() =>
                setPhoto((photo + photos.length - 1) % photos.length)
              }
            >
              Previous
            </button>
            {photo + 1}/{photos.length}
            <button onClick={() => setPhoto((photo + 1) % photos.length)}>
              Next
            </button>
            <button onClick={() => setPhoto(null)}>All photos</button>
          </div>
        </>
      );
    }
    case "song":
      return (
        <div className="song">
          <div className="record">♫</div>
          <h3>{config.song.title}</h3>
          <p>{config.song.note}</p>
          {config.song.youtubeEmbedUrl ? (
            <iframe
              title={config.song.title}
              src={config.song.youtubeEmbedUrl}
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <p className="hint">Our song hasn’t been added yet.</p>
          )}
        </div>
      );
    case "heart":
      return (
        <div className="heart-program">
          <div
            key={n}
            className="hearts"
            style={{ color: ribbons[choice.ribbon] }}
          >
            {Array.from({ length: 15 }, (_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.9, y: 20 }}
                animate={
                  reduced
                    ? {}
                    : { y: -55 - (i % 4) * 12, x: (i - 7) * 10, opacity: 0 }
                }
                transition={{ duration: 1.4, delay: i * 0.045 }}
              >
                ♥
              </motion.span>
            ))}
          </div>
          <p>A pocketful of hearts for {recipient}.</p>
          <button onClick={() => next(n + 1)}>Send more hearts</button>
        </div>
      );
    case "voice":
      return <Voice />;
    case "plans":
      return (
        <div className="lined plans">
          {config.plans.map((p, i) => (
            <label key={p}>
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={() => togglePlan(i)}
              />
              {p}
            </label>
          ))}
        </div>
      );
    case "map":
      return (
        <Suspense fallback={<p>Unfolding the map…</p>}>
          <MemoryMap show={showPhoto} />
        </Suspense>
      );
    case "trash":
      return (
        <div className="sticky">
          You can’t throw away good memories. I checked. ♡
        </div>
      );
  }
}
function Window({
  id,
  index,
  desktop,
  photo,
  setPhoto,
  showPhoto,
}: {
  id: Item;
  index: number;
  desktop: React.RefObject<HTMLDivElement | null>;
  photo: number | null;
  setPhoto: (i: number | null) => void;
  showPhoto: (i: number) => void;
}) {
  const { open, close } = useGift();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const gesture = useRef<{
    px: number;
    py: number;
    x: number;
    y: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } | null>(null);
  const reduced = useReducedMotion();
  const title =
    id === "photos" && photo !== null
      ? "photo_0" + (photo + 1) + ".jpg"
      : items[id];
  return (
    <motion.section
      aria-label={title}
      initial={{ scale: reduced ? 1 : 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      onPointerDownCapture={() => {
        if (useGift.getState().windows.at(-1) !== id) open(id);
      }}
      onFocusCapture={() => {
        if (useGift.getState().windows.at(-1) !== id) open(id);
      }}
      className="os-window"
      style={
        {
          zIndex: 5 + index,
          translate: offset.x + "px " + offset.y + "px",
          "--offset": (ids.indexOf(id) % 4) * 12 + "px",
        } as React.CSSProperties
      }
    >
      <div
        className="winbar"
        onLostPointerCapture={() => {
          gesture.current = null;
        }}
        onPointerUp={() => {
          gesture.current = null;
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!g) return;
          setOffset({
            x: Math.max(g.minX, Math.min(g.maxX, g.x + e.clientX - g.px)),
            y: Math.max(g.minY, Math.min(g.maxY, g.y + e.clientY - g.py)),
          });
        }}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("button") || !desktop.current)
            return;
          const rect = e.currentTarget.parentElement!.getBoundingClientRect(),
            bounds = desktop.current.getBoundingClientRect();
          gesture.current = {
            px: e.clientX,
            py: e.clientY,
            x: offset.x,
            y: offset.y,
            minX: offset.x + bounds.left - rect.left,
            maxX: offset.x + bounds.right - rect.right,
            minY: offset.y + bounds.top - rect.top,
            maxY: offset.y + bounds.bottom - 60 - rect.bottom,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
      >
        <b>
          {icons[id]} {title}
        </b>
        <button aria-label={"Close " + title} onClick={() => close(id)}>
          ×
        </button>
      </div>
      <div className="winbody">
        <Contents
          id={id}
          photo={photo}
          setPhoto={setPhoto}
          showPhoto={showPhoto}
        />
      </div>
    </motion.section>
  );
}
export function Desktop() {
  const { opened, windows, open, go } = useGift();
  const [photo, setPhoto] = useState<number | null>(null),
    [menu, setMenu] = useState(false),
    [clock, setClock] = useState(new Date());
  const desk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  function launch(id: Item) {
    if (id === "photos") setPhoto(null);
    open(id);
    setMenu(false);
  }
  const next = ids.find((id) => !opened.includes(id));
  return (
    <main className="desktop" ref={desk}>
      <span className="rose-corner" aria-hidden="true">
        🌹
      </span>
      <div className="desk-icons">
        {ids.map((id) => (
          <button
            key={id}
            onClick={() => launch(id)}
            aria-label={"Open " + items[id]}
          >
            <i>{icons[id]}</i>
            <span>{items[id]}</span>
          </button>
        ))}
      </div>
      {windows.map((id, index) => (
        <Window
          key={id}
          id={id}
          index={index}
          desktop={desk}
          photo={photo}
          setPhoto={setPhoto}
          showPhoto={(i) => {
            setPhoto(i);
            open("photos");
          }}
        />
      ))}
      <div className="guide">
        {next ? (
          <>
            <small>Only tap when you’ve finished reading to continue.</small>
            <button onClick={() => launch(next)}>
              There’s more here · {opened.length}/{ids.length}
            </button>
          </>
        ) : (
          <p>{config.finalMessage}</p>
        )}
      </div>
      {menu && (
        <div className="start-menu">
          {ids.map((id) => (
            <button onClick={() => launch(id)} key={id}>
              {icons[id]} {items[id]}
            </button>
          ))}
          <button onClick={() => go("builder")}>✿ Edit your bouquet</button>
        </div>
      )}
      <div className="taskbar">
        <button
          className="start"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          ✿ start
        </button>
        <div className="tasks">
          {windows.map((id) => (
            <button
              key={id}
              aria-pressed={windows.at(-1) === id}
              onClick={() => open(id)}
            >
              {icons[id]} {items[id]}
            </button>
          ))}
        </div>
        <time>
          {clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          <br />
          {clock.toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
          })}
        </time>
      </div>
    </main>
  );
}
