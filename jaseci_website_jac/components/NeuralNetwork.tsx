/* ───────────────────────────────────────────────
   Neural network card — now a plain gif.

   This used to be a live three.js "quantum cortex" (glowing nodes/lines +
   UnrealBloom), but that shipped all of `three` + 4 postprocessing addons for
   a decorative hover flourish that was already backed by /network.gif. The
   live effect was dropped to get `three` out of the bundle; the gif it always
   fell back to is now the only renderer. Same prop/className contract as
   before, so page.tsx is untouched.
   ─────────────────────────────────────────────── */

type Props = { className?: string };

export default function NeuralNetwork({ className }: Props) {
  return (
    <div className={className} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/network.gif"
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

export { NeuralNetwork };
