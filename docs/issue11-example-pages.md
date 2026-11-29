# Issue #11：図→式の独立例題3ページ

対象：[Issue #11](https://github.com/yoinoranpu/block-diagram-tool/issues/11)。2026-11-30（日本時間）。初期6件のうち直列・並列・フィードバックの図→式3件を実装するというユーザーの明示依頼に対応。

## 実装

- `content/lessons/example-series.html`：G₁=2/(s+1)、G₂=1/(s+3)から、T=2/(s²+4s+3)。
- `content/lessons/example-parallel.html`：同じブロックの出力を足し、T=(3s+7)/(s²+4s+3)。
- `content/lessons/example-feedback.html`：G=2/(s+3)、H=1の負帰還から、T=2/(s+5)。
- 各ページにタイトル・description・canonical・OG、問題・SVG・3段階の計算過程・答え・条件と注意点・入力済みツールへのリンク・関連例題を配置。
- 原図はリポジトリの既存SVGを再利用し、外部サイトの文章や図を複製していない。計算は既存プリセットに対応し、途中式の等価性をテストで追加確認。
- 既存の `scripts/render-lessons.mjs` が数式を静的MathMLへ変換し `public/` に出力。別の生成パイプラインやクライアントスクリプトは追加していない。
- `public/guide.html` と編集元 `content/lessons/examples.html` に3ページへのナビゲーションを追加。既存の例題6選は維持。
- `public/sitemap.xml` を7→10 URLへ更新。公開E2EとPagesの公開後検証の期待値も更新。

## 目的と既存機能の維持

学生が図から信号の関係式を立て、係数を代入して答え合わせする検索入口。DESIGN.mdの既存の配色・余白・数式表示・静的ページ構造を使い、問題→計算過程→答えはIssue指定の順にした。計算画面の主要3経路・ツールバー・保存形式・画像出力・undo/redoは変更していない。

ツールへの入口は `?example=series`、`parallel`、`negative` を再利用。例題の過去作業があると復元される既存仕様と、初期状態へ戻す操作をページ内に記載し、「毎回必ず問題の初期係数で開く」と誤案内しない。

今回未実装：式→図、交差ループの独立ページ、電験・授業形式の追加1件。今後の承認範囲として残す。双方向6件全体を完成済みとはしない。

## 検証

- `npm test`：15ファイル、157件成功（3.97秒）。
- `npm run build`：成功。静的MathML生成、TypeScript、Viteの配布ビルドを確認（Vite部分2.67秒）。
- `npm run test:e2e`：PC・スマホ計99件成功、対象外1件スキップ（2.6分）。
- 内部リンクのローカルファイル存在、サイトマップ10 URLのXML、`git diff --check`：成功。

追加したブラウザ確認は、guide／examplesから各ページへ移動、JavaScript無効で本文とMathML・SVGを読む、関連リンク・meta・canonical、入力済みツールへ移動して計算する経路。既存の元図と答えの一致に加え、新規3例題の途中式と元図の等価性を厳密演算で確認した。

## 表示の自己評価

Linux ChromiumでJavaScript無効の3ページを撮影し、9枚すべて開いて確認。1440×1000、390×844、320×740でページ全体の横はみ出しなし。主経路は上部の水平線、帰還は下側、加算点は白丸。数式は複数の短い行に分け、各操作の説明と近接させた。共通の既存CSSで読めているため、ページ専用の装飾やCSSは増やさなかった。

| 例題 | PC | スマホ | 小画面 |
| --- | --- | --- | --- |
| 直列 | [画像](review-images/issue11-series-desktop.png) | [画像](review-images/issue11-series-mobile.png) | [画像](review-images/issue11-series-small.png) |
| 並列 | [画像](review-images/issue11-parallel-desktop.png) | [画像](review-images/issue11-parallel-mobile.png) | [画像](review-images/issue11-parallel-small.png) |
| 負帰還 | [画像](review-images/issue11-feedback-desktop.png) | [画像](review-images/issue11-feedback-mobile.png) | [画像](review-images/issue11-feedback-small.png) |

小画面の図中ラベルは縮小されるが、係数は図の外の数式でも表示し、接続内容を文章でも説明している。長い解説なので縦スクロールは必要。スマホで全手順を1画面に詰め込む対応はしない。

## 未確認・記録

- iPhone実機Safari、Windows Edge、VoiceOver等の支援技術、タブレット実機。
- 初見ユーザーの理解度、Googleのクロール・インデックス反映・流入効果。
- Issue #11のSearch Consoleの数値はMuse報告の根拠として読み、今回再取得していない。
- 調査の重複を避け、指定Issueと規則・既存ソースのみ確認。外部競合の再調査・有料API利用・自動起動設定はなし。
- GitHub Issueへのコメント投稿はせず、この文書を結果の受け渡し先とする。
- 正確なトークン・クレジット消費・金額は取得不可。

- 計測可能な経過：Issue取得 2026-11-30 03:15:44〜検証記録 03:20:36（日本時間）、約4.9分。準備とその後の公開待ちを含まず、課金時間や推論時間ではない。
