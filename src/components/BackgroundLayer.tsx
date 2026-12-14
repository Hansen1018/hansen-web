/**
 * BackgroundLayer — aurora background layer, pure CSS animation.
 * Server-side rendered, zero JS overhead.
 */
const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.7'/></svg>\")"

// Shared blob surface. Size is set per blob so the classes never fight.
const BLOB = 'absolute rounded-full opacity-55 mix-blend-screen blur-[80px] will-change-transform'
const BLOB_MOBILE = 'max-[720px]:opacity-[0.18] max-[720px]:mix-blend-normal max-[720px]:blur-none max-[720px]:animate-none'

export default function BackgroundLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 isolate overflow-hidden bg-[var(--bg-0)]">
      <div className="absolute -inset-0.5 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_40%,transparent_100%)] [[data-theme=light]_&]:bg-[linear-gradient(to_right,rgba(8,12,24,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,12,24,0.05)_1px,transparent_1px)]" />
      <div
        className={`${BLOB} ${BLOB_MOBILE} -top-[20%] -left-[10%] size-[60vmax] animate-drift-1 bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.7)_0%,rgba(124,92,255,0)_60%)] max-[720px]:size-[80vmax] [[data-theme=light]_&]:bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.42)_0%,rgba(124,92,255,0)_65%)]`}
      />
      <div
        className={`${BLOB} ${BLOB_MOBILE} -right-[15%] -bottom-[25%] size-[60vmax] animate-drift-2 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.55)_0%,rgba(34,211,238,0)_60%)] max-[720px]:size-[80vmax] [[data-theme=light]_&]:bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.3)_0%,rgba(34,211,238,0)_65%)]`}
      />
      <div
        className={`${BLOB} ${BLOB_MOBILE} top-[30%] right-[10%] size-[40vmax] animate-drift-3 bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.45)_0%,rgba(244,114,182,0)_60%)] max-[720px]:size-[80vmax] [[data-theme=light]_&]:bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.24)_0%,rgba(244,114,182,0)_65%)]`}
      />
      {/* Dark-mode only by design: overlay-blend grain reads on the dark background
          and turns into flat noise on the textured light one. */}
      <div className="absolute inset-0 opacity-5 mix-blend-overlay" style={{ backgroundImage: NOISE }} />
    </div>
  )
}
