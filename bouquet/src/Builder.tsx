import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { flowers, Flower, paperNames, papers, ribbons, styles } from "./config";
import { useGift } from "./store";
import { Bouquet, Head, savePNG } from "./Bouquet";
import { chime } from "./sounds";
export function Builder() {
  const { choice: c, change, scene, go } = useGift();
  const [step, setStep] = useState(0),
    [tying, setTying] = useState(false),
    [error, setError] = useState("");
  const [flight, setFlight] = useState<{
    id: number;
    f: Flower;
    x: number;
    y: number;
    dx: number;
    dy: number;
  } | null>(null);
  const preview = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduced = useReducedMotion(),
    finished = scene === "wrapped";
  useEffect(() => () => clearTimeout(timer.current), []);
  function add(f: Flower, target: HTMLElement) {
    if (c.flowers.length >= 5) return;
    const a = target.getBoundingClientRect(),
      b = preview.current!.getBoundingClientRect(),
      x = a.left + a.width / 2,
      y = a.top + a.height / 2;
    if (!reduced)
      setFlight({
        id: performance.now(),
        f,
        x,
        y,
        dx: b.left + b.width / 2 - x,
        dy: b.top + b.height * 0.35 - y,
      });
    change({ flowers: [...c.flowers, f] });
    chime("pop");
  }
  function remove(f: Flower) {
    const index = c.flowers.lastIndexOf(f);
    if (index >= 0)
      change({ flowers: c.flowers.filter((_, i) => i !== index) });
  }
  function wrap() {
    chime("wrap");
    setTying(true);
    timer.current = setTimeout(
      () => {
        go("wrapped");
        setTying(false);
      },
      reduced ? 0 : 750,
    );
  }
  return (
    <main className="builder">
      <section className="builder-heading">
        <div className="mini">✿　THE FLOWER STALL</div>
        <h1>{finished ? "All wrapped up." : "Make yourself a bouquet"}</h1>
        <p>
          {finished
            ? "Ready? This one’s for you."
            : "Take your time. Choose the flowers you’d love to carry home."}
        </p>
      </section>
      <div className="worktable">
        <section
          ref={preview}
          className={"preview-board " + (tying ? "tying" : "")}
          aria-label="Live bouquet preview"
        >
          <div className="proof-label">✿　Your arrangement</div>
          {c.flowers.length ? (
            <motion.div
              animate={finished && !reduced ? { y: [0, -5, 0] } : { y: 0 }}
              transition={{ duration: 3, repeat: finished ? Infinity : 0 }}
            >
              <Bouquet
                c={c}
                wrap={step > 0 || finished}
                tied={step === 2 || finished}
              />
            </motion.div>
          ) : (
            <div className="empty-arrangement">
              <Bouquet
                c={{ ...c, flowers: ["daisy", "tulip", "lavender"] }}
                wrap={false}
                tied={false}
              />
              <span>Your first stem goes here</span>
            </div>
          )}
          <div className="proof-footer">
            {c.flowers.length} of 5 stems <span>♡</span> flower study
          </div>
        </section>
        <section className="picker">
          {finished ? (
            <>
              <div className="mini">SEALED WITH LOVE</div>
              <h2>Your flowers are ready.</h2>
              <p>There’s something tucked inside this bouquet.</p>
              <button className="primary" onClick={() => go("bloom")}>
                Continue
              </button>
              <div className="actions">
                <button
                  onClick={() => {
                    setStep(0);
                    go("builder");
                  }}
                >
                  Edit bouquet
                </button>
                <button
                  onClick={() =>
                    savePNG(c).catch(() =>
                      setError("Your browser could not export the bouquet."),
                    )
                  }
                >
                  Save bouquet PNG
                </button>
              </div>
              <p role="status">{error}</p>
            </>
          ) : (
            <>
              <ol className="steps" aria-label="Bouquet steps">
                {["Flowers", "Paper", "Ribbon"].map((s, i) => (
                  <li
                    key={s}
                    aria-current={step === i ? "step" : undefined}
                    className={step === i ? "current" : ""}
                  >
                    {i + 1} · {s}
                  </li>
                ))}
              </ol>
              <h2>
                {
                  [
                    "Pick your flowers",
                    "Choose your paper",
                    "Tie it with a ribbon",
                  ][step]
                }
              </h2>
              {step === 0 && (
                <>
                  <p className="hint">
                    Pick 3–5 stems. A favorite can appear twice.
                  </p>
                  <div className="flower-grid">
                    {(Object.keys(flowers) as Flower[]).map((f) => {
                      const n = c.flowers.filter((k) => k === f).length;
                      return (
                        <div
                          className={"flower-card " + (n ? "selected" : "")}
                          key={f}
                        >
                          <button
                            className="flower-face"
                            aria-label={"Add " + flowers[f]}
                            disabled={c.flowers.length === 5}
                            onClick={(e) => add(f, e.currentTarget)}
                          >
                            <Head flower={f} />
                            <span>{flowers[f]}</span>
                          </button>
                          <div className="stepper">
                            <button
                              aria-label={"Remove one " + flowers[f]}
                              disabled={!n}
                              onClick={() => remove(f)}
                            >
                              −
                            </button>
                            <output>{n}</output>
                            <button
                              aria-label={"Add one " + flowers[f]}
                              disabled={c.flowers.length === 5}
                              onClick={(e) => add(f, e.currentTarget)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {step === 1 && (
                <div className="options">
                  {(Object.keys(papers) as (keyof typeof papers)[]).map((k) => (
                    <button
                      key={k}
                      aria-pressed={c.paper === k}
                      onClick={() => change({ paper: k })}
                    >
                      <i
                        className={"swatch " + k}
                        style={{ backgroundColor: papers[k] }}
                      />
                      {paperNames[k]}
                    </button>
                  ))}
                </div>
              )}
              {step === 2 && (
                <>
                  <div className="options">
                    {(Object.keys(ribbons) as (keyof typeof ribbons)[]).map(
                      (k) => (
                        <button
                          key={k}
                          aria-pressed={c.ribbon === k}
                          onClick={() => change({ ribbon: k })}
                        >
                          <i
                            className="swatch ribbon"
                            style={{ backgroundColor: ribbons[k] }}
                          />
                          {k}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="actions">
                    {(Object.keys(styles) as (keyof typeof styles)[]).map(
                      (k) => (
                        <button
                          aria-pressed={c.ribbonStyle === k}
                          key={k}
                          onClick={() => change({ ribbonStyle: k })}
                        >
                          {styles[k]}
                        </button>
                      ),
                    )}
                  </div>
                  <label className="tag-label">
                    Write a note on the tag{" "}
                    <small>(optional, 40 characters)</small>
                    <input
                      maxLength={40}
                      value={c.tag}
                      onChange={(e) => change({ tag: e.target.value })}
                    />
                  </label>
                </>
              )}
              <div className="wizard-actions">
                <button
                  disabled={!step || tying}
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </button>
                <span aria-live="polite">
                  {step === 0 ? c.flowers.length + " / 5 stems" : ""}
                </span>
                <button
                  className="primary"
                  disabled={c.flowers.length < 3 || tying}
                  onClick={() => (step < 2 ? setStep(step + 1) : wrap())}
                >
                  {step < 2 ? "Next" : tying ? "Wrapping…" : "Wrap it up"}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
      {flight && (
        <motion.div
          key={flight.id}
          className="flying"
          style={{ left: flight.x, top: flight.y }}
          initial={{ x: 0, y: 0, scale: 0.45 }}
          animate={{ x: flight.dx, y: flight.dy, scale: 0.7, opacity: 0 }}
          transition={{ duration: 0.46 }}
          onAnimationComplete={() => setFlight(null)}
        >
          <Head flower={flight.f} />
        </motion.div>
      )}
    </main>
  );
}
