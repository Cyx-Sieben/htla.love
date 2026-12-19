import { useGift } from "./store";
let ctx: AudioContext | undefined;
export function chime(kind: "click" | "pop" | "wrap" | "plug") {
  if (useGift.getState().muted) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume().catch(() => {});
    const t = ctx.currentTime,
      g = ctx.createGain();
    g.connect(ctx.destination);
    if (kind === "wrap") {
      const n = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
      const a = n.getChannelData(0);
      for (let i = 0; i < a.length; i++)
        a[i] = (Math.random() - 0.5) * (1 - i / a.length);
      const b = ctx.createBufferSource();
      b.buffer = n;
      const f = ctx.createBiquadFilter();
      f.frequency.value = 1800;
      b.connect(f).connect(g);
      g.gain.value = 0.08;
      b.start();
      return;
    }
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(
      kind === "plug" ? 270 : kind === "pop" ? 560 : 440,
      t,
    );
    o.frequency.exponentialRampToValueAtTime(
      kind === "plug" ? 580 : 300,
      t + 0.13,
    );
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
    o.connect(g);
    o.start();
    o.stop(t + 0.18);
  } catch {}
}
export function ambientLoop() {
  if (useGift.getState().muted) return;
  try {
    ctx ??= new AudioContext();
    const out = ctx.createGain();
    out.gain.value = 0.09;
    out.connect(ctx.destination);
    const chords = [
      [196, 246.94, 293.66],
      [174.61, 220, 261.63],
      [164.81, 196, 246.94],
      [174.61, 220, 293.66],
    ];
    let beat = 0;
    const play = () => {
      const when = ctx!.currentTime;
      chords[beat++ % chords.length].forEach((hz, i) => {
        const note = ctx!.createOscillator(),
          env = ctx!.createGain(),
          start = when + i * 0.16;
        note.frequency.value = hz;
        env.gain.setValueAtTime(0.001, start);
        env.gain.exponentialRampToValueAtTime(0.13, start + 0.15);
        env.gain.exponentialRampToValueAtTime(0.001, start + 2.6);
        note.connect(env).connect(out);
        note.start(start);
        note.stop(start + 2.7);
      });
    };
    void ctx.resume().catch(() => {});
    play();
    const timer = window.setInterval(play, 3200);
    return () => {
      clearInterval(timer);
      out.disconnect();
    };
  } catch {
    return;
  }
}
