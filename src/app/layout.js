import { Poppins } from "next/font/google";
import "./globals.css";
import './styles/custom.css'
import './styles/customButton.css'
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import GlobalCanvas from "@/components/GlobalCanvas/GlobalCanvas";
import GlobalLoader from "@/components/GlobalLoader/GlobalLoader";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://infinoz.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Infinoz',
  title: {
    default: 'Infinoz — Think. Build. Deliver',
    template: '%s - Infinoz'
  },
  description: 'Infinoz is a software company focused on AI, custom applications, and complete software solutions.',
  keywords: [
    'Infinoz',
    'software company',
    'AI development',
    'web development',
    'app development',
    'DevOps',
    'UI/UX design',
    'Bangladesh software agency'
  ],
  authors: [{ name: 'Infinoz' }],
  creator: 'Infinoz',
  publisher: 'Infinoz',
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Infinoz',
    title: 'Infinoz — Think. Build. Deliver',
    description: 'Infinoz is a software company focused on AI, custom apps, and complete software solutions.',
    images: [
      {
        url: `${siteUrl}/vercel.svg`,
        width: 1200,
        height: 630,
        alt: 'Infinoz',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@infinoz',
    creator: '@infinoz',
    title: 'Infinoz — Think. Build. Deliver',
    description: 'Infinoz is a software company focused on AI, custom apps, and complete software solutions.',
    images: [`${siteUrl}/vercel.svg`],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b1220',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* SSR-first-paint overlay style to avoid content flash before client loader mounts */}
        <style dangerouslySetInnerHTML={{ __html: `
          .ssr-loader{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;background:#020617;color:#e5e7eb}
          .ssr-loader__inner{display:flex;flex-direction:column;align-items:center;gap:12px}
          .ssr-loader__spinner{width:36px;height:36px;border-radius:9999px;border:3px solid rgba(148,163,184,.35);border-top-color:#60a5fa;animation:ssr-spin 1s linear infinite}
          .ssr-loader__msg{font-weight:600;letter-spacing:.3px}
          @keyframes ssr-spin{to{transform:rotate(360deg)}}
        ` }} />
        <script
          type="application/ld+json"
          // JSON-LD for Organization + Website
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Infinoz',
              url: siteUrl,
              logo: `${siteUrl}/vercel.svg`,
              sameAs: [
                // Update with real social URLs when available
              ],
              contactPoint: [{
                '@type': 'ContactPoint',
                telephone: '+880185-4427358',
                contactType: 'customer service',
                areaServed: 'BD',
                availableLanguage: ['en']
              }],
              address: {
                '@type': 'PostalAddress',
                streetAddress: '266/3/D, Ishakha Road, Ansarcamp, Mirpur 1',
                addressLocality: 'Dhaka',
                addressCountry: 'BD'
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Infinoz',
              url: siteUrl,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${siteUrl}/?q={search_term_string}`,
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
      </head>
      <body
        className={`${poppins.variable} antialiased`}
      >
        {/* Minimal SSR overlay removed on hydration by GlobalLoader mount */}
        <div id="__ssr_loader" className="ssr-loader" suppressHydrationWarning>
          <div className="ssr-loader__inner">
            <div className="ssr-loader__spinner" />
            <div className="ssr-loader__msg">Welcome to Infinoz</div>
          </div>
        </div>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Global overlay loader (client side) */}
          <GlobalLoader message="Welcome to Infinoz" />

          {/* Global background canvases */}
          <GlobalCanvas />

          {/* Global Header */}
          <Header />

          {/* Route content */}
          {children}

          {/* Global Footer */}
          <Footer />
        </ThemeProvider>
        {/* SSR loader will be removed by GlobalLoader on client mount */}
      </body>
    </html>
  );
}
