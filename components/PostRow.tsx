import Link from 'next/link'
import type { Entry } from '@/lib/content'
import { formatDate, media } from '@/lib/site'

export function PostRow({ post }: { post: Entry }) {
  return (
    <Link href={`/blog/${post.slug}`} className="log-row">
      <time className="log-date" dateTime={post.date}>
        {formatDate(post.date)}
      </time>
      <span className="log-text">
        <span className="log-title">
          {post.hidden ? <span className="status status-hidden">非公開</span> : null}
          {post.title}
        </span>
        <span className="log-excerpt">{post.excerpt}</span>
        {post.authors.length > 0 ? <span className="log-author">{post.authors.join('、')}</span> : null}
      </span>
      {/* 写真のない記事は、黒地に WSP のロゴの画像（public/blog-default.png）を出す */}
      <img src={post.cover || media('/blog-default.png')} alt="" className="thumb" />
    </Link>
  )
}
