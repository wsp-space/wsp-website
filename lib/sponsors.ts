// 協賛企業・団体の一覧。協賛ページ（/sponsors）に、ここに書いた順で並びます。
//
// ロゴ画像は public/sponsors/ に置き、logo には '/sponsors/ファイル名' を書きます。
// logo を書かなければ、名前の頭文字を表示します。url を書けば、ウェブサイトへのリンクが付きます。
// about には企業・団体の説明を、support にはご協賛の内容を書きます。どちらも省略できます。
// support は一つなら文字列、いくつかあるなら ['...', '...'] のように並べると箇条書きになります。

export type Sponsor = {
  name: string
  url?: string
  logo?: string
  about?: string
  support?: string | string[]
}

const STMicroelectronics: Sponsor = {
  name: "STマイクロエレクトロニクス株式会社",
  url: "https://www.st.com/content/st_com/ja.html",
  about: "半導体メーカーとして、マイコンやセンサを幅広く手がけています。",
  support:"電装用マイコン（STM32）のご提供"
}

export const sponsors: Sponsor[] = [
  STMicroelectronics
]
