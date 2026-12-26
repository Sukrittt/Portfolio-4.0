import { useEffect, useRef } from 'react';

// Draws the 200x200 noise tile after first paint instead of downloading it (was a 65 KB PNG).
export function Grain() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 200;
    const ctx = canvas.getContext('2d');
    const tile = ctx.createImageData(200, 200);
    for (let i = 0; i < tile.data.length; i += 4) {
      tile.data.fill(Math.random() < 0.5 ? 0 : 255, i, i + 3);
      tile.data[i + 3] = Math.random() * 61;
    }
    ctx.putImageData(tile, 0, 0);
    ref.current.style.backgroundImage = `url(${canvas.toDataURL()})`;
  }, []);

  return <div ref={ref} className="grain-layer" />;
}
