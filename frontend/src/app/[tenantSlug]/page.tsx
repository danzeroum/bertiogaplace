import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import type { Metadata } from 'next';

// Cliente de dados separado do componente (server components buscam dados;
// componentes "use client" só fazem interatividade - separação RSC/CSR).
import { getStorefront } from '@/lib/api-client';

// Mapa com Leaflet não deve ser renderizado no servidor (depende de window/DOM).
const StoreMap = dynamic(() => import('@/components/store-map'), {
  ssr: false,
  loading: () => (
    <div className="h-[320px] rounded-xl bg-slate-200 animate-pulse grid place-items-center text-slate-500">
      Carregando mapa do bairro…
    </div>
  ),
});

type Props = { params: Promise<{ tenantSlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tenantSlug } = await params;
  return { title: `Loja ${tenantSlug}`, description: 'Catálogo, pedidos e entregas locais.' };
}

export default async function TenantHome({ params }: Props) {
  const { tenantSlug } = await params;
  const storefront = await getStorefront(tenantSlug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <header className="flex items-baseline justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold tracking-tight">{storefront.nome}</h1>
        <p className="text-sm text-slate-600">{storefront.cidade · temporada ativa}</p>
      </header>

      {/* Componentes visuais interessantes: mapa navegável do bairro, ofertas do dia */}
      <section aria-label="Mapa do comércio local">
        <StoreMap lojas={storefront.lojas} bairros={storefront.bairros} />
      </section>

      <section aria-label="Ofertas das lojas" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {storefront.lojas.map((loja) => (
          <article key={loja.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-semibold">{loja.nome}</h2>
            <p className="text-sm text-slate-600 line-clamp-2 mt-1">{loja.descricao ?? 'Sem descrição ainda.'}</p>
            <p className="mt-3 text-xs font-medium text-sky-700">{loja.bairro}</p>
          </article>
        ))}
      </section>

      <Suspense fallback={<div className="h-24 rounded-xl bg-slate-200 animate-pulse" />}>
        {/* Rodapé operacional: status do serviço e links úteis ficam suspensos para não travar a página inteira */}
        <TenantFooter tenantSlug={tenantSlug} />
      </Suspense>
    </main>
  );
}

async function TenantFooter({ tenantSlug }: { tenantSlug: string }) {
  return (
    <footer className="border-t border-slate-200 pt-6 pb-12 text-xs text-slate-500 flex flex-wrap gap-x-6 gap-y-2 justify-between">
      <span>Maré · vitrine coletiva de {tenantSlug}</span>
      <span>Pagamento por Pix · Entrega local · Privacidade conforme LGPD</span>
    </footer>
  );
}
