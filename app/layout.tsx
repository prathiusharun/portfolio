import './globals.css'
import { Fraunces, IBM_Plex_Sans } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
})

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex-sans',
})

export const metadata = {
  title: 'Prathiush Arun - Fast static websites for small businesses',
  description:
    'I design and build fast, conversion-focused static websites for small businesses. Live client work, measured performance, open code.',
  verification: {
    google: 'E-kw7kK2M4qXtmsyQ7NDmwuY75OM7Y4XadGFu6YHKCw',
  },
  metadataBase: new URL('https://prathiusharun.vercel.app'),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    title: 'Prathiush Arun - Fast static websites for small businesses',
    description:
      'Fast, conversion-focused static websites for small businesses. Live client work and measured performance.',
    url: 'https://prathiusharun.vercel.app',
    siteName: 'Prathiush Arun',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Prathiush Arun | Full-Stack Engineer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prathiush Arun - Fast static websites for small businesses',
    description:
      'Fast, conversion-focused static websites for small businesses. Live client work and measured performance.',
    images: ['/og-image.png'],
    creator: '@prathiusharun_',
  },
}



const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Prathiush Arun - Web Development',
  url: 'https://prathiusharun.vercel.app',
  description:
    'Fast, conversion-focused static websites for small businesses. Serving clients remotely across India.',
  areaServed: 'India',
  serviceType: ['Web Development', 'Static Website Development', 'Landing Page Design'],
  priceRange: '₹₹',
  sameAs: [
    'https://github.com/prathiusharun',
    'https://twitter.com/prathiusharun_',
  ],
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does a static website cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Static websites start at ₹XX,XXX depending on the number of pages and features. Contact me for a quote tailored to your project.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a project take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A typical static website takes 1–2 weeks from kickoff to launch, depending on scope.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work with clients remotely?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. I work with clients across India remotely, with regular updates over call and email.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is included in a static website?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Design, development, deployment, basic SEO setup, and a handover walkthrough.',
      },
    },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prathiush Arun',
  jobTitle: 'Full-Stack Engineer',
  description:
    'I design and build fast, conversion-focused static websites for small businesses. Live client work, measured performance, open code.',
  image: 'https://prathiusharun.vercel.app/og-image.png',
  sameAs: [
    'https://github.com/prathiusharun',
    'https://linkedin.com/in/prathiusharun',
    'https://medium.com/@prathiusharun',
    'https://x.com/prathiusharun_',
    'https://substack.com/@prathiusharun',
    'https://prathiusharun.vercel.app/',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
        lang="en"
        className={`${fraunces.variable} ${plexSans.variable}`}
        suppressHydrationWarning
      >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var s=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t||'dark');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd),
          }}
        />
      </head>

      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}