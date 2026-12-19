import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { useId } from "react";
import { Choices } from "./store";
import { Flower, papers, ribbons } from "./config";
const sources = import.meta.glob("./art/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
export function Head({ flower }: { flower: Flower }) {
  const inner = sources["./art/" + flower + ".svg"]
    .replace(/^.*?<svg[^>]*>/s, "")
    .replace(/<\/svg>\s*$/, "");
  return (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <g dangerouslySetInnerHTML={{ __html: inner }} />
    </svg>
  );
}
export function Bouquet({
  c,
  wrap = true,
  tied = true,
}: {
  c: Choices;
  wrap?: boolean;
  tied?: boolean;
}) {
  const id = "paper" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ribbon = ribbons[c.ribbon];
  const positions = [
    [0, -14],
    [-49, 6],
    [49, 1],
    [-26, -36],
    [28, -36],
  ];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={"Bouquet with " + c.flowers.length + " stems"}
      viewBox="0 0 320 330"
      className="bouquet-svg"
    >
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill={papers[c.paper]} />
          {c.paper === "dots" && (
            <circle cx="4" cy="4" r="1.4" fill="#b6908a" />
          )}
          {c.paper === "news" && (
            <path d="M1 3h9M1 6h6M1 9h10" stroke="#a79c88" strokeWidth="1" />
          )}
        </pattern>
      </defs>
      {wrap && (
        <path
          d="m65 147 40-41 65 18 48-13 40 36-73 143-31 19z"
          fill={papers[c.paper]}
          stroke="#a68b79"
          strokeWidth="1.4"
        />
      )}
      <g fill="none" stroke="#638268" strokeWidth="2.7">
        {[-1, 1].map((side) => (
          <g key={side} transform={"translate(160 245) scale(" + side + " 1)"}>
            <path d="M0 0Q51-78 91-120M6-10Q18-113 36-146" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <ellipse
                  cx={43 + i * 9}
                  cy={-65 - i * 11}
                  rx="6"
                  ry="11"
                  fill="#a2b69a"
                  transform={
                    "rotate(36 " + (43 + i * 9) + " " + (-65 - i * 11) + ")"
                  }
                />
                <circle
                  cx={29 + i * 2}
                  cy={-123 - i * 5}
                  r="3"
                  fill="#fff8de"
                  stroke="#bdc0a6"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      {c.flowers.map((f, i) => {
        const [dx, dy] = positions[i],
          x = 160 + dx,
          y = 123 + dy;
        return (
          <g key={i + "-" + f}>
            <path
              d={`M160 269 Q${x + dx * 0.2} 176 ${x} ${y}`}
              stroke="#68845f"
              strokeWidth="3"
              fill="none"
            />
            <g
              transform={`translate(${x},${y}) rotate(${dx * 0.31 + (i % 2 ? 3 : -4)}) translate(-40,-40)`}
            >
              <Head flower={f} />
            </g>
          </g>
        );
      })}
      {wrap && (
        <g key={c.paper} className="paper-layer">
          <path
            d="m63 147 104 34 91-34-75 145-29 17z"
            fill={"url(#" + id + ")"}
            stroke="#aa8b7b"
            strokeWidth="1.6"
          />
          <path d="m65 148 102 33-13 124z" fill="#fff" opacity=".21" />
          <path
            d="m167 181-13 122"
            stroke="#a78d82"
            opacity=".55"
            fill="none"
          />
        </g>
      )}
      {tied && (
        <g
          className="ribbon-layer"
          fill="none"
          stroke={ribbon}
          strokeWidth={c.ribbonStyle === "twine" ? 3 : 7}
          strokeLinecap="round"
        >
          {c.ribbonStyle === "twine" ? (
            <path d="m130 231 58 4m-56 2 54 5m-51 0 47 6m-20-4 14 22" />
          ) : (
            <>
              <path d="M161 237q-46-39-36-9 5 12 36 9 39-35 39-11-3 15-39 11l-19 36m19-36 21 30" />
              {c.ribbonStyle === "double" && (
                <path d="M160 238q-28-19-24-5 6 8 24 5 26-20 23-6-6 9-23 6" />
              )}
            </>
          )}
        </g>
      )}
      {tied && c.tag && (
        <g transform="rotate(-8 184 260)">
          <path d="m165 238 18 21" stroke="#805e53" fill="none" />
          <rect
            x="166"
            y="254"
            width="113"
            height="24"
            rx="3"
            fill="#fff8df"
            stroke="#b79984"
          />
          <text
            x="222"
            y="270"
            textAnchor="middle"
            fontFamily="Georgia"
            fontSize="10"
            textLength={c.tag.length > 19 ? 101 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {c.tag}
          </text>
        </g>
      )}
    </svg>
  );
}
export async function raster(
  c: Choices,
  size = 640,
): Promise<HTMLCanvasElement> {
  // A bloom starts from a React effect. Mount the export root after that commit.
  await Promise.resolve();
  const holder = document.createElement("div");
  const root = createRoot(holder);
  flushSync(() => root.render(<Bouquet c={c} />));
  const svg = holder.querySelector("svg")!;
  svg.setAttribute("width", "320");
  svg.setAttribute("height", "330");
  const markup = new XMLSerializer().serializeToString(svg);
  root.unmount();
  const url = URL.createObjectURL(
    new Blob([markup], { type: "image/svg+xml;charset=utf-8" }),
  );
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = Math.round((size * 330) / 320);
    canvas
      .getContext("2d")!
      .drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}
export async function savePNG(c: Choices) {
  const canvas = await raster(c, 960);
  const a = document.createElement("a");
  a.download = "your-bouquet.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}
