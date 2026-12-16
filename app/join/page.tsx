import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: '参加する',
  description:
    '和歌山大学宇宙開発プロジェクト（WSP）の新メンバー募集。学部・学年・経験は問いません。ロケットや気球づくりに興味のある和歌山大学の学生を募集しています。',
  path: '/join',
})

const roles = [
  { name: '構造', body: 'ロケットの機体と、気球のペイロード外殻。図面、加工、組立。手を動かす時間が一番長い席です。' },
  { name: '推進', body: 'ハイブリッドロケットの供給系と燃焼器、地上燃焼試験の手順。安全側の確認を文章にします。' },
  { name: '電装', body: 'センサ、点火制御、GNSS、無線。ロケットや気球に載る基板を作ります。' },
  { name: 'ソフト', body: '搭載ソフト、地上局、追跡と試験ログの整理。気球の位置を最後まで追う席でもあります。' },
  { name: '放球・回収', body: '気球のガス充填と放球手順、落下予測、回収の段取り。射場と車の手配もここです。' },
  { name: '記録', body: '写真、測定値、中止の理由。このサイトの記事を書くタイミでもあります。' },
]

export default function JoinPage() {
  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Join</p>
        <h1>週に一度、作業台に来る。</h1>
        <p className="lede">
          大学の宇宙系サークルの募集文に繰り返し出てくる条件は、ほぼ同じです。初心者でよい、代わりに作業に来ること。WSPもそこを募集の条件にします。学部や学科は問いません。
        </p>
      </header>

      <section className="block">
        <h2>活動例</h2>
        <ul className="role-list">
          {roles.map((role) => (
            <li key={role.name}>
              <strong>{role.name}</strong>
              {role.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>申し込み</h2>
        <p>参加の申し込みは、下のフォームから受け付けています。</p>
        <p>
          <a className="btn btn-brass" href={site.joinForm} target="_blank" rel="noopener noreferrer">
            申し込みフォームを開く
          </a>
        </p>
        <p className="form-note">
          ※ このフォームは和歌山大学のアカウント（Microsoft 365）でサインインしたときだけ回答できます。個人のアカウントでは開けないので、大学のアカウントに切り替えてから開いてください。
        </p>
      </section>
    </div>
  )
}
