/**
 * BackgroundLayer — flat page surface.
 *
 * The aurora blobs, grid and film grain belonged to the previous design
 * language. The shadcn look is a flat canvas, so what is left is the surface
 * colour (and the light/dark switch that comes with the tokens).
 */
export default function BackgroundLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-background [[data-theme=light]_&]:bg-muted"
    >
      {/* Official light homepage treatment: the page colour fades into the
          muted canvas so cards sit on a light-gray surface instead of on white. */}
      <div className="absolute inset-x-0 top-0 h-[480px] bg-linear-to-b from-background via-muted to-transparent [[data-theme=dark]_&]:hidden" />
    </div>
  )
}
