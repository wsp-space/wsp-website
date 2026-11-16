// 協賛企業・団体の一覧。協賛ページ（/sponsors）に、ここに書いた順で並びます。
//
// ロゴ画像は public/sponsors/ に置き、logo には '/sponsors/ファイル名' を書きます。
// ロゴがない場合は logo を書かなければ、名前を文字で表示します。
//
// 例:
// {
//   name: '株式会社〇〇',
//   url: 'https://example.com',
//   logo: '/sponsors/example.png',
//   tier: 'gold',
// },

export type SponsorTier = 'gold' | 'silver' | 'supporter'

export type Sponsor = {
  name: string
  url?: string
  logo?: string
  tier: SponsorTier
}

export const sponsorTiers: { key: SponsorTier; label: string }[] = [
  { key: 'gold', label: 'ゴールドスポンサー' },
  { key: 'silver', label: 'シルバースポンサー' },
  { key: 'supporter', label: 'サポーター' },
]

export const sponsors: Sponsor[] = []
