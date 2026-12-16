export const site = {
  name: 'WSP',
  fullName: '和歌山大学宇宙開発プロジェクト',
  // 検索結果やブラウザのタブに出る名前。「和歌山大学」「宇宙開発」で探されたときに当たるようにする。
  title: '和歌山大学宇宙開発プロジェクト WSP',
  description:
    '和歌山大学の学生団体、和歌山大学宇宙開発プロジェクト（WSP）の公式サイトです。ハイブリッドロケットと成層圏気球を、学生の手で設計・製作し、打上げ・放球まで進めています。',
  university: { name: '和歌山大学', url: 'https://www.wakayama-u.ac.jp/' },
  url: 'https://www.wsp-wakayama.space',
  repo: 'https://github.com/wsp-space/wsp-website',
  org: 'https://github.com/wsp-space',
  joinForm: 'https://forms.cloud.microsoft/r/srE7ADRLKr',
  // 協賛のお問い合わせ先のメールアドレス。空のときは Instagram と X への案内になります。
  sponsorContact: '',
  // Google Search Console の「HTML タグ」で確認するときの content の値。
  // <meta name="google-site-verification" content="ここ" /> の「ここ」の部分だけを書く。
  googleVerification: '',
}

// 公開するページの切り替え。
// archive を false にすると、過去プロジェクト（/archive）のページを書き出さず、
// ヘッダー・フッター・活動紹介からのリンクも消えます。true に戻せば再公開されます。
export const features = {
  archive: false,
}

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/wsp_wadai' },
  { label: 'X', href: 'https://x.com/wsp_wadai' },
  { label: 'GitHub', href: site.org },
]

// media() がこの値を使うので、media() を呼ぶ定義（representative など）より上に置く。
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export type Person = {
  name: string
  role: string
  photo?: string
  message: string[]
}

export const representative: Person = {
  name: '寺本恒輝',
  role: '団体代表（経済学部77期生）',
  message: [
    'WSPは、「和歌山から宇宙へ」をモットーに活動するプロジェクトです。ハイブリッドロケットの打上実験と成層圏気球の放球実験の2津を軸に、計画から打上・放球、回収まで、すべて自分たちの手で進めています。',
    'ロケットも気球も、一人では飛ばせません。プロジェクトの構成員全員の協力が必要不可欠です．WSPでは将来プロジェクトの運営をできる，宇宙開発フロンティアを育成しています．',
  ],
  photo: media('/people/photo-kt.jpg'),
}

export const yearSteps = [
  {
    n: '01',
    title: '構想',
    body: '何を飛ばし、何を測るかを一文で決める。サクセスクライテリアを設定。',
  },
  {
    n: '02',
    title: '設計',
    body: '機体やペイロードの全貌を図面に落とす。届く部品の寸法も同じ紙に書く。',
  },
  {
    n: '03',
    title: '製作',
    body: '加工、プリント、結線。毎日確実に作業を進める。',
  },
  {
    n: '04',
    title: '試験',
    body: '燃焼試験、低温試験、通信。安全、そして安心な実験環境づくりを目指す',
  },
  {
    n: '05',
    title: '報告',
    body: '結果や反省点をまとめ、次の図面を広げる。',
  },
]

export function formatDate(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return iso
  return `${Number(match[1])}年${Number(match[2])}月${Number(match[3])}日`
}

export function resolveMedia(collection: string, slug: string, url: string) {
  if (!url || /^(https?:|data:|mailto:)/.test(url)) return url
  if (url.startsWith('/')) return url
  const clean = url.replace(/^\.\//, '').replace(/\\/g, '/')
  return `/media/${collection}/${slug}/${clean}`
}

export function media(url?: string) {
  if (!url) return ''
  if (/^(https?:|data:|mailto:)/.test(url)) return url
  const normalized = url.startsWith('/') ? url : `/${url}`
  return `${basePath}${normalized}`
}

export function githubEditUrl(collection: string, slug: string) {
  return `${site.repo}/edit/main/content/${collection}/${slug}/index.md`
}
