import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

const Scene = lazy(() => import('./Scene'));

/** Se o WebGL falhar, o desenho estático (em Hero.astro) continua no lugar. */
class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export default function HeroOrbit() {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'off' | 'live' | 'still'>('off');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!hasWebGL()) return;
    const still =
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(location.search).has('estatico');
    setMode(still ? 'still' : 'live');
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="orbit-root">
      {mode !== 'off' && (
        <Guard>
          <Suspense fallback={null}>
            <Scene
              still={mode === 'still'}
              visible={visible}
              onReady={() => root.current?.closest('[data-orbit]')?.setAttribute('data-ready', '')}
            />
          </Suspense>
        </Guard>
      )}
    </div>
  );
}
