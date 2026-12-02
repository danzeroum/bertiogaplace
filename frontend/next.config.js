/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Gera bundle minimo de servidor para imagens Docker enxutas (runner copia apenas o necessario).
  output: 'standalone',

  /**
   * IMPORTANTE sobre PWA/Service Worker neste esqueleto:
   * Recomendamos Workbox com service worker PRÓPRIO (arquivo público sw.js)
   * ao invés de plugins desatualizados de terceiros. O cache offline cobre:
   *   - shell da aplicação (HTML/CSS/JS essenciais);
   *   - rotas vitrines com stale-while-revalidate;
   *   - fila de sincronização para pedidos criados offline ("offline-first").
   * Estratégia completa descrita em ../docs/architecture/decisions/002-pwa-offline-first.md
   */
};

module.exports = nextConfig;
