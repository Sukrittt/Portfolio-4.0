import './App.css';
import { useIsTouch } from './hooks/useIsTouch';
import { useCustomCursor } from './hooks/useCustomCursor';
import { useMagnetic } from './hooks/useMagnetic';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Cursor } from './components/Cursor';
import { Grain } from './components/Grain';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const isTouch = useIsTouch();

  const { dotRef, ringRef, previewRef, cursorLabel } = useCustomCursor(isTouch);
  useMagnetic(isTouch);
  const { isRevealed, reveal } = useScrollReveal();

  return (
    <div className="app" style={{ cursor: isTouch ? 'auto' : 'none' }}>
      <Grain />
      {!isTouch && <Cursor dotRef={dotRef} ringRef={ringRef} cursorLabel={cursorLabel} />}
      <Nav />
      <main>
        <Hero />
        <Work reveal={reveal} isRevealed={isRevealed} previewRef={previewRef} isTouch={isTouch} />
        <About reveal={reveal} />
        <Contact reveal={reveal} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
