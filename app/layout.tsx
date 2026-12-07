import type { Metadata } from 'next'
import '@/styles/globals.css'
import FloatingContact from '@/components/FloatingContact'

export const metadata: Metadata = {
  metadataBase: new URL('https://spiralupdigital.com'),
  title: 'Content that moves the needle',
  description: 'Transform your vision into reality with cutting-edge AI videos, professional ads, and stunning websites. Your digital transformation starts here.',
  keywords: 'AI videos, digital marketing, advertising, web design, Spiral Up Digital',
  icons: {
    icon: '/images/Spiral up logo - new.png',
    apple: '/images/Spiral up logo - new.png',
  },
  openGraph: {
    title: 'Content that moves the needle',
    description: 'Transform your vision into reality with AI-powered solutions',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/images/Spiral up logo - new.png',
        width: 1200,
        height: 630,
        alt: 'Spiral Up Digital Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content that moves the needle',
    description: 'Transform your vision into reality with AI-powered solutions',
    images: ['/images/Spiral up logo - new.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Meta Pixel — replace PIXEL_ID with your actual Meta Pixel ID */}
        <script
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
              fbq('init', 'PIXEL_ID');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=PIXEL_ID&ev=PageView&noscript=1"
          />
        </noscript>
        {children}
        <FloatingContact />
      </body>
    </html>
  )
}
