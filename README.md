# 藤井康之 研究者サイト

日英対応の研究者サイトです。プロフィール・研究・業績・ロボット・経歴と連絡先・寄り道の各ページを、共通の表示部品とデータから生成します。日本語版はサイトのルート、英語版は `/en/` 以下にあります。

## 手元で表示する

Node.js 22.19以降のLTS版を用意します。

```powershell
npm.cmd ci
npm.cmd run dev
```

端末に出るローカルURLをブラウザで開きます。静的ファイルを出力するには `npm.cmd run build` を実行します。出力先は `dist/` です。

HTMLを直接開ける形式を作る場合は、PowerShellで下記を実行して `dist/index.html` を開きます。

```powershell
$env:PUBLIC_FILE_PREVIEW = '1'
npm.cmd run build
Remove-Item Env:PUBLIC_FILE_PREVIEW
```

## 更新する箇所

| 内容 | ファイル |
| --- | --- |
| 所属、学歴、リンク、研究費、受賞 | `src/data/profile.ts` |
| 担当科目、委員歴、連絡先 | `src/data/career.ts` |
| 寄り道ページのリンク | `src/data/detours.ts` |
| 研究テーマ、ロボット、実験動画 | `src/data/projects.ts` |
| 論文・学会発表などの一覧と英語表記 | `src/data/publications-portfolio.json`、`src/data/publications-en.ts` |
| 各ページの日英本文と画面の文言 | `src/views/`、`src/layouts/Site.astro` |
| 写真 | `public/photos/` |
| 配色とレイアウト | `src/styles/site.css` |

業績を追加するときは既存の `id` と重複しないようにし、公開前に年、著者順、題名、DOIを確認してください。藤井が筆頭著者でない業績には `coauthor: true` を指定します。日本語題名の業績には、同じ `id` で `publications-en.ts` に英語表記を追加できます。掲載写真は現行サイトの研究ページに由来します。YouTubeとGoogle Driveの動画はそれぞれの配信先で再生します。公開前にリンク先の共有範囲と再生を確認してください。

## GitHub Pages向けの設定

リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選びます。`.github/workflows/deploy.yml` が `main` へのプッシュ時にサイトをビルドし、GitHub Pagesに配信します。初回は **Actions → Deploy to GitHub Pages → Run workflow** から手動で開始できます。

ワークフローはGitHub Pagesから公開URLとパスを取得します。ローカルで同じ公開URLのビルドを再現する場合は、`SITE_URL` に `https://fujiiyasu.github.io` を指定します。プロジェクトサイトとして配信する場合は `SITE_BASE` に `/リポジトリ名` も指定します。[Astro公式の設定手順](https://docs.astro.build/en/guides/deploy/github/)
