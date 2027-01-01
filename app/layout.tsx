import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import PixelTracker from '@/components/PixelTracker'
import SnowfallOverlay from '@/components/SnowfallOverlay'
import './globals.css'

export const metadata: Metadata = {
  title: "BECKENHOGAR — El Arte de Vivir, compra electrodomésticos, cosméticos, muebles, aparatos electrónicos",
  description: "BECKENHOGAR — El Arte de Vivir. Compra electrodomésticos, cosméticos, muebles, aparatos electrónicos con envío a domicilio y garantía.",
  openGraph: {
    title: "BECKENHOGAR — El Arte de Vivir, compra electrodomésticos, cosméticos, muebles, aparatos electrónicos",
    description: "BECKENHOGAR — El Arte de Vivir. Compra electrodomésticos, cosméticos, muebles, aparatos electrónicos con envío a domicilio y garantía.",
    siteName: "BECKENHOGAR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BECKENHOGAR — El Arte de Vivir, compra electrodomésticos, cosméticos, muebles, aparatos electrónicos",
    description: "BECKENHOGAR — El Arte de Vivir. Compra electrodomésticos, cosméticos, muebles, aparatos electrónicos.",
  },
  generator: 'v0.app',
  icons: {
    icon: '/logo.jpg',
    shortcut: '/logo.jpg',
    apple: '/logo.jpg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light',
  themeColor: '#f4f0e9',
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <head>
        {/* Preload du catalogue JSON pour affichage ultra-rapide */}
        <link rel="preload" href="/products.json" as="fetch" crossOrigin="anonymous" />
        {/* Meta Pixel Code Officiel */}
        <script
          id="meta-pixel-base"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1629592038644959');
              fbq('init', '4698802283778446');
              fbq('init', '3103103696688897');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1629592038644959&ev=PageView&noscript=1"
            alt=""
          />
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=4698802283778446&ev=PageView&noscript=1"
            alt=""
          />
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=3103103696688897&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <script
          id="tiktok-pixel-base"
          dangerouslySetInnerHTML={{
            __html: `
              !function (w, d, t) {
                w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=o||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
                ttq.load('DCRRMI3C77UFETKD7LEG');
                ttq.page();
              }(window, document, 'ttq');
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <PixelTracker />
        <SnowfallOverlay />
        {children}
        <FloatingWhatsApp />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}
