import type { Metadata, Viewport } from 'next';
import './globals.css';
import RegisterSw from '@/components/register-sw';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0ea5e9', // azul-céu do mar em dia claro
};

export const metadata: Metadata = {
  title: {
    default: 'Maré — comércio local da Riviera',
    template: '%s | Maré',
  },
  description:
    'Vitrine coletiva dos comércios de bairro: pedido único, pagamento por Pix e entrega local. Feito para cidades pequenas.',
  applicationName: 'Projeto Maré',
  openGraph: { type: 'website', locale: 'pt_BR' },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Maré' },
};

/**
 * Fonte: sistema operacional como fallback imediato (zero rede na largada!).
 * Em um produto para cidade litorânea com Wi-Fi ruim, o custo de carregar
 * fonte externa no primeiro paint é alto. Se adotar marca tipográfica própria,
 * self-hospedar como variável e subset (font-display: optional).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      {children}
      <RegisterSw />
    </body>
    </html>
  );
}
