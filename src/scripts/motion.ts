/* Camada de movimento do site. Sem JS, com movimento reduzido ou com ?estatico, tudo aparece pronto. */
const root = document.documentElement;
const all = <T extends HTMLElement>(s: string, c: ParentNode = document) => [...c.querySelectorAll<T>(s)];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const animated =
  'IntersectionObserver' in window &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !new URLSearchParams(location.search).has('estatico');
const fine = matchMedia('(pointer: fine)').matches;

/* Títulos: cada palavra vira um span para entrar em sequência. */
function split(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (n.textContent ?? '').split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(' ');
            continue;
          }
          const w = document.createElement('span');
          w.className = 'w';
          w.textContent = part;
          w.style.setProperty('--w', String(i++));
          frag.append(w);
        }
        n.parentNode!.replaceChild(frag, n);
      } else walk(n);
    }
  };
  walk(el);
  el.classList.add('is-split');
}

if (animated) {
  root.classList.add('js-reveal');
  all('[data-split]').forEach(split);

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  all('[data-reveal], [data-split]').forEach((el) => io.observe(el));

  /* Ilustrações só se movem quando estão na tela. */
  const play = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('is-playing', e.isIntersecting);
  });
  all('[data-play]').forEach((el) => play.observe(el));

  /* Barra de progresso e etapas acendem conforme a rolagem. */
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  const steps = all('[data-step]');
  let queued = false;
  const paint = () => {
    queued = false;
    const max = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    for (const s of steps) {
      const r = s.getBoundingClientRect();
      const p = clamp((innerHeight * 0.82 - r.top) / (innerHeight * 0.26));
      s.style.setProperty('--p', p.toFixed(3));
      s.classList.toggle('is-on', p > 0.35);
    }
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  paint();

  if (fine) {
    /* Luz que segue o cursor. */
    const light = document.querySelector<HTMLElement>('[data-light]');
    if (light) {
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
      const loop = () => {
        x += (tx - x) * 0.12;
        y += (ty - y) * 0.12;
        light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0;
      };
      addEventListener('pointermove', (e) => {
        if (!light.classList.contains('is-on')) {
          x = e.clientX;
          y = e.clientY;
          light.classList.add('is-on');
        }
        tx = e.clientX;
        ty = e.clientY;
        if (!raf) raf = requestAnimationFrame(loop);
      }, { passive: true });
      root.addEventListener('pointerleave', () => light.classList.remove('is-on'));
    }

    /* Foco de luz dentro dos cards. */
    all('[data-spot]').forEach((c) =>
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', `${e.clientX - r.left}px`);
        c.style.setProperty('--my', `${e.clientY - r.top}px`);
      })
    );

    /* Botões puxam de leve na direção do cursor. */
    all('.btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--tx', `${(((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(1)}px`);
        b.style.setProperty('--ty', `${(((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(1)}px`);
      });
      b.addEventListener('pointerleave', () => {
        b.style.removeProperty('--tx');
        b.style.removeProperty('--ty');
      });
    });

    /* Inclinação 3D. */
    all('[data-tilt]').forEach((el) => {
      const zone = el.closest<HTMLElement>('[data-spot]') ?? el;
      zone.addEventListener('pointermove', (e) => {
        const r = zone.getBoundingClientRect();
        el.style.setProperty('--rx', `${((0.5 - (e.clientY - r.top) / r.height) * 10).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2)}deg`);
      });
      zone.addEventListener('pointerleave', () => {
        el.style.removeProperty('--rx');
        el.style.removeProperty('--ry');
      });
    });
  }
}

/* Links internos (#servicos, #contato…) rolam até a seção sem deixar o # na URL. */
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const id = a.getAttribute('href')!.slice(1);
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  e.preventDefault();
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
});
export {};
