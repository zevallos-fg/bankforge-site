import type { Metadata } from 'next';
import { Archivo, Gabarito, Hanken_Grotesk, Ysabeau } from 'next/font/google';
import { notFound } from 'next/navigation';
import { isLook, LOOKS } from '../copy';
import { Foot, Nav } from '../parts';
import '../looks.css';

/** GTM8.D.4a: three directions for the redesigned site, on a preview, for Fernando to pick from. */
const ysabeau = Ysabeau({ subsets: ['latin'], variable: '--f-ysabeau', weight: 'variable' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--f-hanken', weight: 'variable' });
const archivo = Archivo({ subsets: ['latin'], variable: '--f-archivo', axes: ['wdth'], weight: 'variable' });
const gabarito = Gabarito({ subsets: ['latin'], variable: '--f-gabarito', weight: 'variable' });
const FONTS = { fit: `${ysabeau.variable} ${hanken.variable}`, cornerstone: `${ysabeau.variable} ${hanken.variable}`, marker: archivo.variable, lens: gabarito.variable };

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamicParams = false;
export const generateStaticParams = () => LOOKS.map((look) => ({ look }));

export default async function LookLayout({ children, params }: { children: React.ReactNode; params: Promise<{ look: string }> }) {
  const { look } = await params;
  if (!isLook(look)) notFound();
  return (
    <div className={`look ${FONTS[look]}`} data-look={look}>
      <Nav look={look} />
      <main>{children}</main>
      <Foot
        look={look}
        credit={look === 'cornerstone' ? <>Photographs of Sacsayhuam&aacute;n, Peru, by David Arnado (CC0).</> : look === 'fit' ? <>Stone photograph by David Arnado (CC0).</> : undefined}
      />
    </div>
  );
}
