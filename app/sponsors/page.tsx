import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import { media, site, socialLinks } from '@/lib/site'
import { sponsors } from '@/lib/sponsors'

export const metadata: Metadata = pageMetadata({
  title: '協賛',
  description: '和歌山大学宇宙開発プロジェクト（WSP）を支えてくださる企業・団体の皆さまのご紹介と、ご協賛のお願いです。',
  path: '/sponsors',
})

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
  { name: '資金および渡航費のご協賛', body: '活動費として、年度ごとの材料費や遠征費に充てます。' },
  { name: '物品・材料のご提供', body: '金属材や樹脂、電子部品、工具など、製作に使う物品のご提供です。' },
  { name: '技術・加工のご支援', body: '加工のご協力や、設計・安全面についての技術的な助言です。' },
  { name: '場所のご提供', body: '作業のための場所のご提供です。' },
]

const returns = [
  'このサイトの協賛ページへの、お名前とロゴの掲載',
  'ロケットの機体や気球のペイロードへの、ロゴの掲出（ご協賛の内容に応じて）',
  '打上・放球の結果をまとめた活動報告のお届け',
  '試験や打上の見学のご案内',
]

export default function SponsorsPage() {
  // メールアドレスがないときの問い合わせ先。
  const contactLinks = socialLinks.filter((link) => link.label === 'Instagram' || link.label === 'X')

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Sponsors</p>
        <h1>空へ挑む力は、地上にある。</h1>
        <p className="lede">
          私たちの挑戦は、学生の力だけでは実現できません。
          ご協賛いただく企業・団体の皆さまの支えがあるからこそ、
          設計から打ち上げ・放球までの歩みを続けることができています。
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
            <ul className="sponsor-list">
              {sponsors.map((sponsor) => (
                <li key={sponsor.name} className="sponsor-row">
                  <div className="sponsor-logo">
                    {sponsor.logo ? (
                      <img src={media(sponsor.logo)} alt="" />
                    ) : (
                      <span className="sponsor-initial" aria-hidden="true">
                        {sponsor.name.replace(/^(株式会社|有限会社|一般社団法人|公益財団法人)\s*/, '').slice(0, 1)}
                      </span>
                    )}
                  </div>
                  <div className="sponsor-body">
                    <h3 className="sponsor-name">{sponsor.name}</h3>
                    {sponsor.about || sponsor.support ? (
                      <dl className="sponsor-details">
                        {sponsor.about ? (
                          <div>
                            <dt>企業について</dt>
                            <dd>{sponsor.about}</dd>
                          </div>
                        ) : null}
                        {sponsor.support ? (
                          <div>
                            <dt>ご協賛内容</dt>
                            <dd>
                              {Array.isArray(sponsor.support) ? (
                                <ul>
                                  {sponsor.support.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              ) : (
                                sponsor.support
                              )}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    ) : null}
                    {sponsor.url ? (
                      <a className="sponsor-link" href={sponsor.url} target="_blank" rel="noopener noreferrer">
                        ウェブサイト ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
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
            ) : contactLinks.length > 0 ? (
              <>
                {contactLinks.map((link, index) => (
                  <span key={link.label}>
                    {index > 0 && 'または'}
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </span>
                ))}
                のDM
              </>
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
