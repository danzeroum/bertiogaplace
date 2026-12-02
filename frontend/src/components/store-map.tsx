'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/** Pontos ilustrativos do projeto (aproximados!) — servem para demonstrar
 *  a UX de vitrine geolocalizada. Dados reais vêm do tenant via API. */
interface Pin {
  id: string;
  nome: string;
  lat: number;
  lng: number;
  categoria: string;
}

interface BairroMeta {
  nome: string;
  cor: string; // hex color usado no cluster visual de legenda
}

export default function StoreMap({
  lojas,
  bairros,
}: {
  lojas: Pin[];
  bairros: BairroMeta[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Centro aproximado de Bertioga (SP): usa como âncora inicial do mapa.
    mapRef.current = L.map(containerRef.current, { scrollWheelZoom: false }).setView(
      [-23.8547, -46.1365],
      14,
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(mapRef.current);

    lojas.forEach((loja) => {
      const marker = L.circleMarker([loja.lat, loja.lng], {
        radius: 9,
        color: '#0c4a6e',
        weight: 2,
        fillColor: '#0ea5e9',
        fillOpacity: 0.9,
      }).addTo(mapRef.current!);
      marker.bindPopup(`<strong>${loja.nome}</strong><br/><span style="font-size:11px">${loja.categoria}</span>`);
    });

    return () => {
      mapRef.current?.destroy();
      mapRef.current = null;
    };
  }, [lojas]);

  return (
    <div className="space-y-2">
      <div ref={containerRef} className="h-[320px] rounded-xl border border-slate-200 z-0" role="application" aria-label="Mapa do comércio local" />
      <ul className="flex flex-wrap gap-2 text-xs" aria-hidden="true">
        {bairros.map((b) => (
          <li key={b.nome} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-2 py-1">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: b.cor }} />
            {b.nome}
          </li>
        ))}
      </ul>
    </div>
  );
}
