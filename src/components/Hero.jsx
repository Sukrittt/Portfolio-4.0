const HERO_LINES = ['Sukrit Saha', 'builds user experiences.'];

// Deliberately static: the hero is the largest paint, so any entrance animation delays it.
export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-eyebrow">SOFTWARE ENGINEER · BENGALURU, INDIA</div>

      <h1 className="hero-headline">
        {HERO_LINES.map((text, i) => (
          <span className="hero-line" key={text}>
            {i > 0 && ' '}
            {text}
          </span>
        ))}
      </h1>

      <div className="hero-subtext">Currently building at Sumeru Inc.</div>

      <div className="hero-availability">
        <span className="availability-dot" />
        <span>Open to freelance work</span>
      </div>

      <div className="scroll-cue">
        <span>SCROLL</span>
        <span className="scroll-cue-arrow">↓</span>
      </div>
    </section>
  );
}
