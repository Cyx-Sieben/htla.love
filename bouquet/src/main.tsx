import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { Builder } from "./Builder";
import { Bloom } from "./Scenes";
import { Desktop } from "./Desktop";
import { config } from "./config";
import { useGift } from "./store";
import { chime, ambientLoop } from "./sounds";
import "@fontsource/pixelify-sans/latin-400.css";
import "@fontsource/special-elite/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/caveat/latin-400.css";
import "./style.css";
function App() {
  const { scene, muted, toggleSound } = useGift();
  const help = useRef<HTMLDialogElement>(null);
  const [unlocked, unlock] = useState(!config.unlockPassword),
    [input, type] = useState(""),
    [error, fail] = useState(false);
  const [ambience, setAmbience] = useState(false);
  useEffect(() => {
    if (ambience && !muted) return ambientLoop();
  }, [ambience, muted]);
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="shell"
        onClick={(e) => {
          if ((e.target as Element).closest("button")) chime("click");
        }}
      >
        <header className="flex items-center justify-between gap-2">
          <a className="home-link" href="../#home">
            ⌂ <span>Back to Home</span>
          </a>
          <div className="header-tools">
            <button
              aria-pressed={ambience && !muted}
              onClick={() => {
                if (muted) toggleSound();
                setAmbience(muted || !ambience);
              }}
              aria-label="Toggle soft ambient music"
            >
              ♬ {ambience && !muted ? "Music on" : "Music off"}
            </button>
            <button onClick={toggleSound} aria-pressed={!muted}>
              {muted ? "♫ Sound off" : "♫ Sound on"}
            </button>
            <button onClick={() => help.current?.showModal()}>Help</button>
          </div>
        </header>
        {!unlocked ? (
          <main className="builder">
            <h1>A little key</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (input === config.unlockPassword) unlock(true);
                else fail(true);
              }}
            >
              <label>
                Gift password{" "}
                <input
                  type="password"
                  value={input}
                  onChange={(e) => type(e.target.value)}
                />
              </label>
              <button>Unlock</button>
              {error && <p>Try that little key again.</p>}
            </form>
          </main>
        ) : scene === "builder" || scene === "wrapped" ? (
          <Builder />
        ) : scene === "bloom" ? (
          <Bloom />
        ) : (
          <Desktop />
        )}
        <dialog
          ref={help}
          onClick={(e) => {
            if (e.target === help.current) help.current.close();
          }}
        >
          <section>
            <h2>A little help</h2>
            <p>
              Pick three to five flowers, choose paper and ribbon, then wrap
              your bouquet. Continue to see your own flowers light up.
            </p>
            <p>
              After the bloom, open your memories. On the desktop, tap an icon or use Tab and
              Enter. Drag a pink title bar to move a window, or use its taskbar
              button to bring it forward.
            </p>
            <p>
              Your bouquet stays in this browser. The Start menu lets you edit
              it again.
            </p>
            <button onClick={() => help.current?.close()}>Got it</button>
          </section>
        </dialog>
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
