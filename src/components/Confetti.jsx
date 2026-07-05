const pieces = Array.from({ length: 36 }, (_, index) => index);

export default function Confetti({ burstKey }) {
  if (!burstKey) return null;

  return (
    <div className="confetti" key={burstKey} aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece}
          style={{
            '--x': `${Math.random() * 100}vw`,
            '--delay': `${Math.random() * 0.22}s`,
            '--spin': `${Math.random() * 360}deg`,
            '--color': ['#ff2d75', '#00f5ff', '#ffe14d', '#7cff6b', '#ffffff'][piece % 5]
          }}
        />
      ))}
    </div>
  );
}
