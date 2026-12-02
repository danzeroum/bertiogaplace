'use client';

import { useEffect } from 'react';

/** Registra o service worker publicado em /sw.js (produção ou preview local). */
export default function RegisterSw() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        // Em desenvolvimento com HTTP simples pode falhar; registrar log honesto sem quebrar UX.
        console.warn('[Maré] Service worker não registrado:', error);
      });
    });
  }, []);
  return null;
}
