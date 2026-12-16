import type { Metadata } from 'next'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { SiteHeader } from '@/components/SiteHeader'
import { absoluteUrl, defaultOgImage } from '@/lib/seo'
import { site, socialLinks } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.title}`,
  },
  description: site.description,
  applicationName: site.title,
  keywords: ['和歌山大学', '宇宙開発', 'WSP', 'ハイブリッドロケット', '成層圏気球', '学生団体', 'サークル', '和歌山'],
  openGraph: {
    title: site.title,
    description: site.description,
    url: '/',
    siteName: site.title,
    locale: 'ja_JP',
    type: 'website',
    images: [{ url: defaultOgImage, alt: site.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [defaultOgImage],
  },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
}

// 団体とサイトの情報。検索結果に正しい団体名やロゴ、SNS が出やすくなる
const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.fullName,
      alternateName: [site.name, `${site.university.name} ${site.name}`],
      url: `${site.url}/`,
      logo: absoluteUrl('/logo_colour_dark.png'),
      description: site.description,
      sameAs: socialLinks.map((link) => link.href),
      parentOrganization: {
        '@type': 'CollegeOrUniversity',
        name: site.university.name,
        url: site.university.url,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.title,
      alternateName: [site.fullName, site.name],
      url: `${site.url}/`,
      inLanguage: 'ja',
      publisher: { '@id': `${site.url}/#organization` },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Shippori+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={organization} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
