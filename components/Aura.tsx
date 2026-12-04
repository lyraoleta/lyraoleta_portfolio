// Decorative drifting light and soft shapes. Purely visual: hidden from assistive tech and clicks.
export default function Aura({ shapes = false }: { shapes?: boolean }) {
  return (
    <div aria-hidden="true" className="aura">
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      {shapes && (
        <>
          <span className="shape shape-ring" />
          <span className="shape shape-pebble" />
        </>
      )}
    </div>
  );
}
