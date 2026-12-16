import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { ArchiveRail } from '@/components/ArchiveRail'
import { getArchive, type ArchiveCategory } from '@/lib/content'
import { features } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: '過去プロジェクト',
  description: '和歌山大学宇宙開発プロジェクト（WSP）がこれまでに打ち上げたハイブリッドロケットと、放球した成層圏気球の記録です。',
  path: '/archive',
})

const categories: { key: ArchiveCategory; kicker: string; title: string }[] = [
  { key: 'rocket', kicker: 'Rocket', title: 'ハイブリッドロケット' },
  { key: 'balloon', kicker: 'Balloon', title: '成層圏気球' },
]

export default async function ArchivePage() {
  if (!features.archive) notFound()

  const entries = await getArchive()

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Archive</p>
        <h1>過去プロジェクト</h1>
        <p className="lede">
          これまでに打ち上げたロケットと、放球した気球の記録です。右へ送るほど、古いプロジェクトに遡ります。
        </p>
      </header>
      {categories.map((category) => (
        <ArchiveRail
          key={category.key}
          id={`archive-${category.key}`}
          kicker={category.kicker}
          title={category.title}
          items={entries
            .filter((entry) => entry.category === category.key)
            .map((entry) => ({
              slug: entry.slug,
              title: entry.title,
              excerpt: entry.excerpt,
              cover: entry.cover,
              period: entry.period,
              status: entry.status,
              hidden: entry.hidden,
            }))}
        />
      ))}
    </div>
  )
}
