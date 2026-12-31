import Lenis, {type LenisOptions } from "lenis";

let lenis: Lenis | null = null;

export function createLenis(options: LenisOptions = {}) {
  const instance = new Lenis({ autoRaf: true, ...options });
  lenis = instance;

  return () => {
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function scrollTo(target: string | number | HTMLElement, offset = 0) {
  lenis?.scrollTo(target, { offset });
}