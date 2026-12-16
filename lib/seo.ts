import type { Metadata } from 'next'
import { site } from '@/lib/site'

// SNS で共有されたときや検索結果に出る画像。写真のないページはこれを使う。
export const defaultOgImage = '/og-image.png'

type PageOptions = {
  // 省略するとトップページ扱い（サイト名だけのタイトル）
  title?: string
  description?: string
  // そのページのパス（例: '/blog/open-log'）。正規の URL として検索エンジンに伝える
  path: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
}

function ogImage(image?: string) {
  // SVG は SNS や検索エンジンでは表示されないので、そのときは既定の画像にする
  if (image && /\.(png|jpe?g|webp|gif)$/i.test(image)) return image
  return defaultOgImage
}

export function pageMetadata(options: PageOptions): Metadata {
  const url = options.path.endsWith('/') ? options.path : `${options.path}/`
  const fullTitle = options.title ? `${options.title} | ${site.title}` : site.title
  const description = options.description || site.description
  const image = ogImage(options.image)
  const isArticle = options.type === 'article'

  return {
    ...(options.title ? { title: options.title } : { title: { absolute: site.title } }),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.title,
      locale: 'ja_JP',
      type: isArticle ? 'article' : 'website',
      images: [{ url: image, alt: options.title ?? site.title }],
      ...(isArticle && options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      ...(isArticle && options.authors && options.authors.length > 0 ? { authors: options.authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  }
}

export function absoluteUrl(path: string) {
  if (/^https?:/.test(path)) return path
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`
}
