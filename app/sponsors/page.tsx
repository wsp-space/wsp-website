import type { Metadata } from 'next'
import Link from 'next/link'
import { media, site, socialLinks } from '@/lib/site'
import { sponsors, sponsorTiers } from '@/lib/sponsors'

export const metadata: Metadata = {
  title: '協賛',
  description: 'WSPの活動を支えてくださる企業・団体の皆さまと、協賛のお願いです。',
}

const uses = [
  {
    name: '機体と供給系の材料',
    body: 'ロケットの機体、燃焼器、タンクや配管。試作と作り直しを含めると、材料費が活動費の大半を占めます。',
  },
  {
    name: '燃焼試験と打上',
    body: '地上燃焼試験の推進剤と試験設備、射場までの輸送と遠征の費用です。',
  },
  {
    name: '気球とペイロード',
    body: '気球本体と充填ガス、GPS・無線・カメラを載せるペイロードの部品です。',
  },
  {
    name: '電装と地上局',
    body: 'センサや通信モジュール、基板の製造、追跡に使う地上局の機材です。',
  },
]

const forms = [
  { name: '資金のご協賛', body: '活動費として、年度ごとの材料費や遠征費に充てます。' },
  { name: '物品・材料のご提供', body: '金属材や樹脂、電子部品、工具など、製作に使う物品のご提供です。' },
  { name: '技術・加工のご支援', body: '加工のご協力や、設計・安全面についての技術的な助言です。' },
  { name: '場所のご提供', body: '燃焼試験や放球、作業のための場所のご提供です。' },
]

const returns = [
  'このサイトの協賛ページへの、お名前とロゴの掲載',
  'ロケットの機体や気球のペイロードへの、ロゴの掲出（ご協賛の内容に応じて）',
  '打上・放球の結果をまとめた活動報告のお届け',
  '試験や打上の見学のご案内',
]

export default function SponsorsPage() {
  const instagram = socialLinks.find((link) => link.label === 'Instagram')

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Sponsors</p>
        <h1>空へ上げるものは、地上で支えられている。</h1>
        <p className="lede">
          WSPの活動は、材料も試験も遠征も、学生だけでは賄いきれません。協賛してくださる企業・団体の皆さまのおかげで、設計から打上・放球までを続けられています。
        </p>
      </header>

      <div className="stack">
        <section className="block">
          <h2>協賛企業・団体</h2>
          {sponsors.length === 0 ? (
            <p className="note">
              現在、協賛してくださる企業・団体の皆さまを募集しています。ご協賛いただいた方のお名前は、ここに掲載します。
            </p>
          ) : (
            sponsorTiers.map((tier) => {
              const list = sponsors.filter((sponsor) => sponsor.tier === tier.key)
              if (list.length === 0) return null
              return (
                <div key={tier.key} className={`sponsor-tier sponsor-tier-${tier.key}`}>
                  <h3>{tier.label}</h3>
                  <ul className="sponsor-grid">
                    {list.map((sponsor) => {
                      const inner = sponsor.logo ? (
                        <img src={media(sponsor.logo)} alt={sponsor.name} />
                      ) : (
                        <span className="sponsor-name">{sponsor.name}</span>
                      )
                      return (
                        <li key={sponsor.name}>
                          {sponsor.url ? (
                            <a className="sponsor-cell" href={sponsor.url} target="_blank" rel="noopener noreferrer">
                              {inner}
                            </a>
                          ) : (
                            <span className="sponsor-cell">{inner}</span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })
          )}
        </section>

        <section className="block">
          <h2>ご協賛の使い道</h2>
          <ul className="role-list">
            {uses.map((use) => (
              <li key={use.name}>
                <strong>{use.name}</strong>
                {use.body}
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h2>協賛の形</h2>
          <p>資金のほかにも、さまざまな形でのご支援をお願いしています。</p>
          <ul className="role-list">
            {forms.map((form) => (
              <li key={form.name}>
                <strong>{form.name}</strong>
                {form.body}
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h2>ご協賛いただいた皆さまへ</h2>
          <ul className="sponsor-returns">
            {returns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h2>お問い合わせ</h2>
          <p>
            ご協賛についてのご相談は、
            {site.sponsorContact ? (
              <a href={`mailto:${site.sponsorContact}`}>{site.sponsorContact}</a>
            ) : instagram ? (
              <a href={instagram.href} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            ) : (
              'SNS'
            )}
            までご連絡ください。協賛資料をお送りし、内容をご説明します。
          </p>
          <p>
            WSPの活動の詳しい内容は、<Link href="/projects">活動紹介</Link>と
            <Link href="/about">団体について</Link>をご覧ください。
          </p>
        </section>
      </div>
    </div>
  )
}
