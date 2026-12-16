import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { yearSteps } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: '団体について',
  description:
    '和歌山大学宇宙開発プロジェクト（WSP）の紹介。ハイブリッドロケットと成層圏気球の開発、加太宇宙イベントやえひめ南予共同気球実験、日本モンゴル共同気球実験への参加について。',
  path: '/about',
})

const venues = [
  {
    name: '加太宇宙イベント',
    body: '和歌山県和歌山市の加太で開かれる，学生ロケットの打上実験の場です。春と秋に年2回開催されます．',
  },
  {
    name: 'えひめ南予共同気球実験',
    body: '夏に愛媛県愛南町を中心に、なんよ地方で開催される成層圏気球の共同実験です。',
  },
  {
    name: '日本モンゴル共同気球実験',
    body: '毎年3月にモンゴル国で実施される、モンゴルの高専も参加する成層圏気球の共同実験です。',
  },
]

export default function AboutPage() {
  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">About</p>
        <h1>和歌山から宇宙へ</h1>
        <p className="lede">
          構想から設計、製作、そして打ち上げ・放球に至るまで、すべての工程を学生の手で完遂する。それが私たちWSPのスタイルです。
          私たちは単に機体を飛ばすことだけでなく、人材育成に重きを置いています。失敗と成功を繰り返す泥臭い開発経験を通して、将来の社会でフロンティアを切り拓く人材を輩出することを目指しています。
        </p>
      </header>

      <div className="stack">
        <section className="block">
          <h2>ロケットと気球を両方やる</h2>
          <p>
            ハイブリッドロケットは、構造・推進・電装・回収システムを一つの機体に統合する総合力が求められます。入念な燃焼試験を重ねてから打ち上げに向かうため、開発スパンが長いのが特徴です。
            一方、成層圏気球は推進系を持たない代わりに、高度30kmの過酷な環境へ到達します。風任せの飛行となるため、高度な落下予測と迅速な回収オペレーションがミッションの鍵を握ります。
            性質の異なる2つのプロジェクトですが、共通する最大のミッションは「確実に機体を回収すること」です。GNSSや無線通信、地上局の運用、パラシュート展開など、両者で培った技術を共有し合うことで、電装・ソフトウェアの技術力を組織全体で高め合っています。
          </p>
        </section>

        <section className="block">
          <h2>一年の回り方</h2>
          <ol className="steps">
            {yearSteps.map((step) => (
              <li key={step.n}>
                <span className="step-no">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block">
          <h2>参加イベント</h2>
          <p>
            WSPでは次の実験やイベントに参加しています。今後、活動範囲をさらに広げていきたいと考えています．
          </p>
          <ul className="venue-list">
            {venues.map((venue) => (
              <li key={venue.name}>
                <strong>{venue.name}</strong>
                {venue.body}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
