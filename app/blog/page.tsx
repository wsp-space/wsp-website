import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { PostRow } from '@/components/PostRow'
import { getPosts } from '@/lib/content'

export const metadata: Metadata = pageMetadata({
  title: 'ニュース',
  description: '和歌山大学宇宙開発プロジェクト（WSP）のニュース。ロケットと気球の設計、製作、燃焼試験、打上げの記録です。',
  path: '/blog',
})

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">News</p>
        <h1>ニュース</h1>
      </header>
      {posts.length === 0 ? (
        <p className="note">まだ記録がありません。</p>
      ) : (
        <div className="log-list">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
