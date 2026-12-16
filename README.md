# WSP 宇宙開発プロジェクト

ハイブリッドロケットと成層圏気球の活動を公開するサイトです。Next.js の静的書き出しを GitHub Pages に載せます。

公開先は [https://www.wsp-wakayama.space/](https://www.wsp-wakayama.space/) です。

## ローカルで見る

```bash
npm install
npm run dev
```

`npm run build` の成果物はサイトルート向けです。`main` へ push すると GitHub Actions が GitHub Pages を更新します。カスタムドメインは `public/CNAME` に書いてあります。

## 活動記録を足す

一記事が一つのフォルダです。画像は本文の隣に置きます。

```text
content/posts/2026-10-20-static-fire/
  index.md
  photo.jpg
  images/setup.png
```

`index.md` の例:

```markdown
---
title: 地上試験の配置を確認した
date: 2026-10-20
excerpt: 弁の手前で一度止めて、離隔と記録係を決めた。
cover: ./photo.jpg
tags:
  - 試験
---

配置はこうなりました。

![試験配置](./photo.jpg)

詳細はサブフォルダでも参照できます。

![配管](./images/setup.png)
```

- 使える画像は JPEG、PNG、WebP、SVG です。
- `cover` を書かなかったブログ記事には、黒地に WSP のロゴの画像（`public/blog-default.png`）が出ます。
- ブログ記事の先頭に `author: 名前` を書くと、記事と一覧に書いた人が表示されます。複数人なら `author: [名前1, 名前2]` です。
- 記事の先頭に `published: false` を書くと、その記事は非公開になります（`draft: true` でも同じ）。ブログ・活動紹介・過去プロジェクトのどれでも使えます。
  - 非公開の記事は本番には出ませんが、`bun run dev` では「非公開」の印付きで表示されるので、公開前に確認できます。
  - 公開するときは `published: false` を消すか `true` にします。
- 名前が `_` で始まるフォルダも公開されません。雛形は `content/posts/_template` です。
- プロジェクト紹介も同じ仕組みで、`content/projects/<名前>/index.md` に置きます。PM のメッセージは先頭の `pm:` に書きます。
- 過去プロジェクトは `content/archive/<名前>/index.md` です。`category`（`rocket` か `balloon`）と `year` で並び、`facts` に打上日や高度などの表を、`pm` に PM のメッセージを書きます。書き方は `content/archive/sample-rocket-2025` を見てください。
- 代表のメッセージは `lib/site.ts` の `representative` にあります。
- 協賛企業は `lib/sponsors.ts` に書いた順で並びます。ロゴは `public/sponsors/` に置きます。協賛の問い合わせ先は `lib/site.ts` の `sponsorContact` です。
- 記事や画像を足したあとは、開発サーバーを入れ直してください。起動時に画像を `public/media` へコピーします。

`main` へ push すると、GitHub Actions がビルドして Pages を更新します。
