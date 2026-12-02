import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk, Outfit } from 'next/font/google'
import { KitScripts } from '@/features/site/components/kit-scripts'

/* the brand's two faces, served from this site (no request to a font service from the visitor's browser):
   Outfit for headlines and figures (Light 300; Medium 500 for subheads), Hanken Grotesk for text */
const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-outfit', display: 'swap' })
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-hanken', display: 'swap' })

const TITLE = 'KPIntelligent: consultora de datos, BI e IA en Madrid'
const DESCRIPTION =
  'Reunimos los datos de su ERP, su CRM y sus hojas de cálculo en una única fuente de verdad y la convertimos en cuadros de mando, informes automáticos y modelos predictivos.'

export const metadata: Metadata = {
  metadataBase: new URL('https://kpintelligent.es'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    title: TITLE,
    description: 'Cuadros de mando, ingeniería de datos e inteligencia artificial para empresas.',
    images: ['/share.jpg'],
    locale: 'es_ES',
    siteName: 'KPIntelligent',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.png' },
  other: { 'site-kind': 'software', 'page-type': 'service' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
}

const ENTER_GUARD =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)"
const MOMENT_GUARD =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)"

/* a new value on every build, so browsers fetch the stylesheets again after each deploy */
const ASSET_VERSION = String(Date.now())

const KIT_STYLES = [
  '/assets/system.css',
  '/assets/ui/cards.css',
  '/assets/motion/motion.css',
  '/assets/backgrounds/backgrounds.css',
  '/assets/layout/layout.css',
  '/assets/icons/icon.css',
  '/assets/diagrams/diagram.css',
  '/assets/site.css',
  '/assets/live.css',
]

const MOMENT_MODULES = [
  '/assets/moments/moments.js',
  '/assets/moments/lib.js',
  '/assets/moments/word-highlight/moment.js',
]

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${hanken.variable}`}
      data-type="service"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {KIT_STYLES.map((href) => (
          <link rel="stylesheet" href={`${href}?v=${ASSET_VERSION}`} key={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: ENTER_GUARD }} />
        <script dangerouslySetInnerHTML={{ __html: MOMENT_GUARD }} />
        {MOMENT_MODULES.map((href) => (
          <link rel="modulepreload" href={href} key={href} />
        ))}
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  )
}
