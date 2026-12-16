import type { MetadataRoute } from 'next'
import { getArchive, getPosts, getProjects } from '@/lib/content'
import { features, site } from '@/lib/site'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, archive] = await Promise.all([
    getPosts(),
    getProjects(),
    features.archive ? getArchive() : Promise.resolve([]),
  ])
  const latest = posts[0]?.date

  const pages: { path: string; lastModified?: string; priority: number }[] = [
    { path: '', lastModified: latest, priority: 1 },
    { path: '/about', priority: 0.8 },
    { path: '/projects', priority: 0.8 },
    { path: '/blog', lastModified: latest, priority: 0.7 },
    { path: '/join', priority: 0.7 },
    { path: '/sponsors', priority: 0.6 },
    ...(features.archive ? [{ path: '/archive', priority: 0.5 }] : []),
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.7 })),
    ...posts.map((post) => ({ path: `/blog/${post.slug}`, lastModified: post.date, priority: 0.6 })),
    ...archive.map((entry) => ({ path: `/archive/${entry.slug}`, priority: 0.4 })),
  ]

  return pages.map((page) => ({
    url: `${site.url}${page.path}/`,
    ...(page.lastModified ? { lastModified: page.lastModified } : {}),
    priority: page.priority,
  }))
}
