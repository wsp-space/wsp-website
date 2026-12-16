import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { absoluteUrl, defaultOgImage, pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getPosts, staticSlugs } from '@/lib/content'
import { formatDate, site } from '@/lib/site'

export const dynamicParams = false

export async function generateStaticParams() {
  return staticSlugs(await getPosts())
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: '見つかりません' }
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: 'article',
    publishedTime: post.date,
    authors: post.authors,
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  // 記事であることを検索エンジンに伝える
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}/`),
    image: absoluteUrl(post.cover && /\.(png|jpe?g|webp|gif)$/i.test(post.cover) ? post.cover : defaultOgImage),
    inLanguage: 'ja',
    ...(post.tags.length > 0 ? { keywords: post.tags.join(',') } : {}),
    author:
      post.authors.length > 0
        ? post.authors.map((name) => ({ '@type': 'Person', name }))
        : { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
  }

  return (
    <article className="article">
      <JsonLd data={articleData} />
      <p className="eyebrow">Log</p>
      <h1>{post.title}</h1>
      <div className="article-meta">
        {post.hidden ? <span className="status status-hidden">非公開</span> : null}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.authors.length > 0 ? <span className="author">{post.authors.join('、')}</span> : null}
        {post.tags.length > 0 ? (
          <ul className="tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      <p className="edit-link">
        <Link href="/blog">ニュース一覧へ</Link>
      </p>
    </article>
  )
}
