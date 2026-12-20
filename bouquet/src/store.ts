import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Flower, flowers, papers, ribbons, styles } from "./config";
export const items = {
  letter: "letter.txt",
  bouquet: "your bouquet",
  reasons: "why you rock",
  memories: "remember when",
  photos: "photos",
  song: "our song",
  heart: "heart.exe",
  voice: "voice memo",
  plans: "future plans",
  map: "memory map",
  trash: "trash",
} as const;
export type Item = keyof typeof items;
export type Choices = {
  flowers: Flower[];
  paper: keyof typeof papers;
  ribbon: keyof typeof ribbons;
  ribbonStyle: keyof typeof styles;
  tag: string;
};
export type Scene = "builder" | "wrapped" | "bloom" | "desktop";
type State = {
  choice: Choices;
  scene: Scene;
  opened: Item[];
  windows: Item[];
  checked: number[];
  muted: boolean;
  change: (patch: Partial<Choices>) => void;
  go: (scene: Scene) => void;
  open: (id: Item) => void;
  close: (id: Item) => void;
  togglePlan: (index: number) => void;
  toggleSound: () => void;
};
const initial: Choices = {
  flowers: [],
  paper: "kraft",
  ribbon: "pink",
  ribbonStyle: "bow",
  tag: "",
};
// Keep private browsing and quota errors from interrupting the experience.
const storage = createJSONStorage(() => ({
  getItem: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  setItem: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  removeItem: (k: string) => {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
}));
function known<T extends object>(o: T, key: unknown): keyof T | undefined {
  return typeof key === "string" && Object.hasOwn(o, key)
    ? (key as keyof T)
    : undefined;
}
export const useGift = create<State>()(
  persist(
    (set) => ({
      choice: initial,
      scene: "builder",
      opened: [],
      windows: [],
      checked: [],
      muted: true,
      change: (patch) => set((s) => ({ choice: { ...s.choice, ...patch } })),
      go: (scene) => set({ scene }),
      open: (id) =>
        set((s) => ({
          opened: [...new Set([...s.opened, id])],
          windows: [...s.windows.filter((w) => w !== id), id],
        })),
      close: (id) =>
        set((s) => ({ windows: s.windows.filter((w) => w !== id) })),
      togglePlan: (i) =>
        set((s) => ({
          checked: s.checked.includes(i)
            ? s.checked.filter((k) => k !== i)
            : [...s.checked, i],
        })),
      toggleSound: () => set((s) => ({ muted: !s.muted })),
    }),
    {
      name: "littlehome.memory-stick.v1",
      storage,
      partialize: (s) => ({
        choice: s.choice,
        scene: s.scene,
        opened: s.opened,
        checked: s.checked,
      }),
      merge: (raw, s) => {
        const p = (raw || {}) as Partial<State>,
          c = p.choice ?? initial;
        const picked = Array.isArray(c.flowers)
          ? c.flowers.filter((f) => known(flowers, f)).slice(0, 5)
          : [];
        return {
          ...s,
          choice: {
            flowers: picked,
            paper: known(papers, c.paper) ?? "kraft",
            ribbon: known(ribbons, c.ribbon) ?? "pink",
            ribbonStyle: known(styles, c.ribbonStyle) ?? "bow",
            tag: typeof c.tag === "string" ? c.tag.slice(0, 40) : "",
          },
          scene:
            picked.length >= 3 &&
            ["wrapped", "bloom", "plug", "desktop"].includes(String(p.scene))
              ? String(p.scene) === "plug" ? "desktop" : p.scene!
              : "builder",
          opened: Array.isArray(p.opened)
            ? [...new Set(p.opened.filter((i) => known(items, i)))]
            : [],
          checked: Array.isArray(p.checked)
            ? p.checked.filter(Number.isInteger)
            : [],
        };
      },
    },
  ),
);
