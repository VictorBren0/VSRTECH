import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { siAndroid, siApple } from 'simple-icons';

const EMERALD = '#10d98a';
const TEAL = '#22d3ee';
const MIST = '#eefaf5';
const RADIUS = 2.65;
const TURN = 30; // segundos por volta

/* ---------- geometria ---------- */
function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function slab(w: number, h: number, r: number, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 6,
    curveSegments: 20,
  });
  g.center();
  return g;
}

function face(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 16);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

/** O mesmo traço do Monogram.astro, em volume. */
const STROKES = [
  'M19 32 L30.2 62.6 Q31.8 67 36.4 67 L51.5 67 A8.5 8.5 0 0 0 51.5 50 L44.5 50 A8.5 8.5 0 0 1 44.5 33 L71.5 33 A8.5 8.5 0 0 1 71.5 50 L64 50',
  'M68.5 52.5 L80.5 67',
];
function monogram(scale: number) {
  const svg = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg">${STROKES.map((d) => `<path d="${d}"/>`).join('')}</svg>`
  );
  return svg.paths.flatMap((path) =>
    path.subPaths.map((sub) => {
      const pts = sub
        .getSpacedPoints(120)
        .map((v) => new THREE.Vector3((v.x - 50) * scale, (50 - v.y) * scale, 0));
      const curve = new THREE.CatmullRomCurve3(pts);
      return {
        tube: new THREE.TubeGeometry(curve, 220, 3.6 * scale, 14, false),
        ends: [pts[0], pts[pts.length - 1]],
      };
    })
  );
}

/* ---------- telas (só estrutura, sem produto inventado) ---------- */
type Kind = 'web' | 'ios' | 'android';

function screen(kind: Kind) {
  const [w, h] = kind === 'web' ? [1024, 660] : [420, 880];
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  const box = (l: number, t: number, bw: number, bh: number, r: number, fill: string | CanvasGradient) => {
    x.fillStyle = fill;
    x.beginPath();
    x.roundRect(l, t, bw, bh, r);
    x.fill();
  };
  const dot = (cx: number, cy: number, r: number, fill: string) => {
    x.fillStyle = fill;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
  };
  const accent = (l: number, t: number, bw: number, bh: number) => {
    const g = x.createLinearGradient(l, t, l + bw, t + bh);
    g.addColorStop(0, '#0fb877');
    g.addColorStop(1, '#17a9bd');
    return g;
  };
  const line = 'rgba(190,255,228,0.22)';
  const soft = 'rgba(190,255,228,0.09)';
  box(0, 0, w, h, 0, '#0b1613');

  if (kind === 'web') {
    box(0, 0, w, 68, 0, '#12211d');
    dot(38, 34, 9, '#ff5f57');
    dot(68, 34, 9, '#febc2e');
    dot(98, 34, 9, '#28c840');
    box(320, 18, 384, 32, 16, soft);
    box(28, 98, 170, 530, 18, 'rgba(190,255,228,0.05)');
    for (let i = 0; i < 6; i++) box(50, 126 + i * 48, i === 0 ? 126 : 96 - (i % 3) * 14, 18, 9, i === 0 ? EMERALD : line);
    box(226, 98, 770, 200, 20, accent(226, 98, 770, 200));
    box(262, 140, 330, 28, 14, 'rgba(255,255,255,0.92)');
    box(262, 186, 230, 18, 9, 'rgba(255,255,255,0.5)');
    box(262, 230, 120, 38, 19, '#06100d');
    for (let i = 0; i < 3; i++) {
      const l = 226 + i * 262;
      box(l, 324, 246, 304, 20, soft);
      box(l + 24, 348, 48, 48, 14, i === 1 ? TEAL : EMERALD);
      box(l + 24, 424, 160, 18, 9, 'rgba(238,250,245,0.75)');
      box(l + 24, 458, 190, 12, 6, line);
      box(l + 24, 482, 140, 12, 6, line);
      box(l + 24, 566, 90, 34, 17, 'rgba(16,217,138,0.25)');
    }
  } else if (kind === 'ios') {
    box(145, 24, 130, 36, 18, '#000');
    box(32, 104, 220, 34, 12, 'rgba(238,250,245,0.92)');
    box(32, 158, 356, 48, 16, soft);
    box(32, 232, 356, 210, 34, accent(32, 232, 356, 210));
    box(60, 268, 170, 24, 12, 'rgba(255,255,255,0.92)');
    box(60, 306, 120, 16, 8, 'rgba(255,255,255,0.5)');
    box(32, 466, 170, 170, 34, soft);
    box(218, 466, 170, 170, 34, soft);
    box(56, 490, 48, 48, 15, TEAL);
    box(242, 490, 48, 48, 15, EMERALD);
    box(56, 576, 100, 16, 8, line);
    box(242, 576, 100, 16, 8, line);
    box(32, 660, 356, 80, 26, soft);
    box(0, 768, 420, 112, 0, '#0f1d19');
    for (let i = 0; i < 4; i++) box(52 + i * 92, 792, 36, 36, 11, i === 0 ? EMERALD : line);
    box(140, 856, 140, 8, 4, 'rgba(255,255,255,0.8)');
  } else {
    dot(210, 36, 14, '#000');
    box(28, 82, 364, 68, 34, 'rgba(16,217,138,0.18)');
    dot(66, 116, 14, line);
    box(98, 106, 150, 20, 10, 'rgba(238,250,245,0.7)');
    dot(356, 116, 20, TEAL);
    for (let i = 0; i < 6; i++) {
      const t = 182 + i * 94;
      box(28, t, 364, 78, 22, i === 1 ? 'rgba(16,217,138,0.24)' : soft);
      dot(72, t + 39, 22, i % 3 === 1 ? TEAL : EMERALD);
      box(112, t + 22, 180 - (i % 3) * 26, 15, 7, 'rgba(238,250,245,0.7)');
      box(112, t + 46, 130, 11, 5, line);
    }
    box(290, 656, 96, 96, 30, EMERALD);
    box(332, 684, 12, 40, 6, '#03140d');
    box(318, 698, 40, 12, 6, '#03140d');
    box(0, 776, 420, 104, 0, '#12231e');
    box(44, 800, 84, 40, 20, 'rgba(16,217,138,0.5)');
    for (let i = 0; i < 3; i++) box(74 + i * 124, 808, 24, 24, 8, i === 0 ? MIST : line);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ---------- órbitas ---------- */
const ORBITS: { kind: Kind; label: string; tilt: [number, number, number]; phase: number; size: [number, number, number] }[] = [
  { kind: 'web', label: 'Web', tilt: [0.5, 0, -0.42], phase: 2.5, size: [2.3, 1.5, 0.1] },
  { kind: 'ios', label: 'iOS', tilt: [0.5, 0, 0.1], phase: 0.42, size: [0.9, 1.84, 0.2] },
  { kind: 'android', label: 'Android', tilt: [0.5, 0, 0.56], phase: 4.55, size: [0.92, 1.8, 0.13] },
];

function Environment() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.32;
    invalidate();
    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, invalidate]);
  return null;
}

function Core({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const body = useMemo(() => slab(2, 2, 0.54, 0.5, 0.09), []);
  const mark = useMemo(() => monogram(0.02), []);
  const time = useRef(0);
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!still) time.current += Math.min(dt, 0.05);
    const t = time.current;
    ref.current.rotation.set(Math.sin(t * 0.6) * 0.07 + 0.08, Math.sin(t * 0.45) * 0.34 - 0.3, 0);
    ref.current.position.y = Math.sin(t * 0.8) * 0.06;
  });
  return (
    <group ref={ref}>
      <mesh geometry={body}>
        <meshPhysicalMaterial color="#08d184" roughness={0.26} metalness={0.05} clearcoat={1} clearcoatRoughness={0.12} emissive="#04693f" emissiveIntensity={0.35} />
      </mesh>
      <group position-z={0.27}>
        {mark.map((m, i) => (
          <group key={i}>
            <mesh geometry={m.tube}>
              <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={1} emissive="#ffffff" emissiveIntensity={0.55} />
            </mesh>
            {m.ends.map((p, j) => (
              <mesh key={j} position={p}>
                <sphereGeometry args={[0.072, 16, 16]} />
                <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={1} emissive="#ffffff" emissiveIntensity={0.55} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

function Device({ kind, size }: { kind: Kind; size: [number, number, number] }) {
  const [w, h, d] = size;
  const radius = kind === 'web' ? 0.1 : kind === 'ios' ? 0.17 : 0.11;
  const edge = kind === 'web' ? 0.025 : 0.045;
  const parts = useMemo(
    () => ({
      body: slab(w, h, radius, d, 0.022),
      glass: face(w - edge * 2, h - edge * 2, radius - edge * 0.7),
      map: screen(kind),
    }),
    [kind, w, h, d, radius, edge]
  );
  return (
    <>
      <mesh geometry={parts.body}>
        <meshPhysicalMaterial color={kind === 'ios' ? '#8fa39c' : '#2b3a36'} metalness={0.9} roughness={0.28} clearcoat={0.6} />
      </mesh>
      <mesh geometry={parts.glass} position-z={d / 2 + 0.004}>
        <meshBasicMaterial map={parts.map} toneMapped={false} />
      </mesh>
    </>
  );
}

type Chips = RefObject<(HTMLSpanElement | null)[]>;

function Orbits({ still, chips }: { still: boolean; chips: Chips }) {
  const devices = useRef<(THREE.Group | null)[]>([]);
  const { camera, size } = useThree();
  const time = useRef(0);
  const tmp = useMemo(() => ({ v: new THREE.Vector3(), e: new THREE.Euler() }), []);

  useFrame((_, dt) => {
    if (!still) time.current += Math.min(dt, 0.05);
    const turn = (time.current / TURN) * Math.PI * 2;
    ORBITS.forEach((o, i) => {
      const g = devices.current[i];
      if (!g) return;
      const a = o.phase + turn;
      tmp.v.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS).applyEuler(tmp.e.set(...o.tilt));
      g.position.copy(tmp.v);
      const t = time.current + i * 2;
      g.rotation.set(Math.sin(t * 0.7) * 0.07, -tmp.v.x * 0.13 + Math.sin(t * 0.5) * 0.1, Math.sin(t * 0.6) * 0.05);

      const chip = chips.current?.[i];
      if (!chip) return;
      g.getWorldPosition(tmp.v);
      const front = THREE.MathUtils.smoothstep(tmp.v.z, -1.3, 0);
      tmp.v.y -= o.size[1] / 2 + 0.08;
      tmp.v.project(camera);
      chip.style.transform = `translate3d(${((tmp.v.x + 1) / 2) * size.width}px, ${((1 - tmp.v.y) / 2) * size.height}px, 0) translate(-50%, 0)`;
      chip.style.opacity = String(front);
    });
  });

  return (
    <>
      {ORBITS.map((o, i) => (
        <group key={o.kind}>
          <mesh rotation={o.tilt}>
            <Ring />
          </mesh>
          <group ref={(g) => { devices.current[i] = g; }}>
            <Device kind={o.kind} size={o.size} />
          </group>
        </group>
      ))}
    </>
  );
}

function Ring() {
  const geo = useMemo(() => new THREE.TorusGeometry(RADIUS, 0.0075, 6, 180).rotateX(Math.PI / 2), []);
  return (
    <>
      <primitive object={geo} attach="geometry" />
      <meshBasicMaterial color="#8fe9c8" transparent opacity={0.34} toneMapped={false} />
    </>
  );
}

/** A cena inteira acompanha o ponteiro de leve. */
function Rig({ still, children }: { still: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (still || !matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      target.current.x = e.clientX / innerWidth - 0.5;
      target.current.y = e.clientY / innerHeight - 0.5;
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [still]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, target.current.x * 0.5, 3, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, target.current.y * 0.3, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function Ready({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

const ICONS: Record<Kind, React.ReactNode> = {
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12.5" rx="2.2" />
      <path d="M8.5 20.5h7M12 16.5v4" />
    </svg>
  ),
  ios: <svg viewBox="0 0 24 24" fill="currentColor"><path d={siApple.path} /></svg>,
  android: <svg viewBox="0 0 24 24" fill="currentColor"><path d={siAndroid.path} /></svg>,
};

export default function Scene({ still, visible, onReady }: { still: boolean; visible: boolean; onReady: () => void }) {
  const chips = useRef<(HTMLSpanElement | null)[]>([]);
  return (
    <>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
        camera={{ position: [0, 0.2, 11.2], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping }}
        style={{ pointerEvents: 'none' }}
      >
        <Environment />
        <directionalLight position={[-4, 6, 6]} intensity={1.15} color="#f2fff9" />
        <pointLight position={[4, -2, 4]} intensity={16} color={TEAL} />
        <pointLight position={[-4, -3, 2]} intensity={14} color={EMERALD} />
        <Rig still={still}>
          <Core still={still} />
          <Orbits still={still} chips={chips} />
        </Rig>
        <Ready onReady={onReady} />
      </Canvas>
      <div className="orbit-chips">
        {ORBITS.map((o, i) => (
          <span key={o.kind} ref={(el) => { chips.current[i] = el; }}>
            {ICONS[o.kind]} {o.label}
          </span>
        ))}
      </div>
    </>
  );
}
