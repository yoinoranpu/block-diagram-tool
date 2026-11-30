# Issue #11：残り3例題の実装

対象：[Issue #11](https://github.com/yoinoranpu/block-diagram-tool/issues/11)。2026-12-01（日本時間）。最新規則とIssue #11・[#12](https://github.com/yoinoranpu/block-diagram-tool/issues/12)を確認し、ユーザーが指定した残り3件のみを実装。

## ページと計算

| ページ | 内容と検証結果 |
| --- | --- |
| `example-cross-loops.html` | 図→式。U→E₁→G₁→E₂→G₂→X→G₃→Yに対し、X→H₁→E₁とY→H₂→E₂の負帰還。G₁=1/(s+1)、G₂=1/(s+2)、G₃=2、H₁=H₂=1。連立式からT=2/(s²+5s+5) |
| `example-expression-to-diagram.html` | 式→図。2/(s²+4s+3)を部分分数1/(s+1)−1/(s+3)による並列と、2/(s+1)×1/(s+3)による直列の2通りで構成し再計算 |
| `example-worked-design.html` | 授業形式の独自問題。P=1/(s+2)の比例ゲインKを単位負帰還し、T(0)=3/4からK=6、T=6/(s+8)。実際の試験問題・他サイトの転載ではない |

各ページは問題・図または式・3段階の計算過程・答え・ツールへのリンク・関連例題・title／description／canonical／OGを含む。交差ループ図は非接続の交差を橋と切れ目で示し、点だけが接続であることを文でも説明した。

## 既存方式と変更範囲

- 編集元：`content/lessons/`。既存 `scripts/render-lessons.mjs` で数式を静的MathMLにして `public/` へ出力。
- 新規線図のJSONも `content/lessons/` を編集元にするため、同スクリプトにJSON構文確認とコピーだけを追加。新しい生成方式やランタイム依存はない。
- `guide.html` と `examples.html` に今回の3ページへの内部リンクを追加。サイトマップは10→13 URL。E2Eと公開後検証の期待URLを更新。
- 公開済み `example-series`／`example-parallel`／`example-feedback` の生成元と生成物は変更なし。ツール本体・プリセット定義・保存形式・CSS・画像出力・undo/redoは変更なし。
- 新規JSONは既存のversion 1形式。クロスループの問題図、部分分数の並列解答図、K=6の検算図を提供。式→図の直列解答は既存の `?example=series` リンクも使用。
- 本体変更を避けるため、新たなURL入力や自動読込は導入しない。ページ内に「JSONをダウンロード→ツールを開く→保存・読込→JSON読込」の手順と、作業データを先に保存する案内を置いた。通常リンクだけで新規図が読み込まれるとは案内しない。
- 式から生成する手順も数値と操作名を明記。ツールの自動生成候補がページ上の部分分数構成を必ず含むとは案内しない。

## Issue #12の扱い

今回の依頼では実装対象外。Search Consoleの数値はMuseの報告として参照し、再取得や順位調査をしていない。

- トップへの静的説明追加：既存 `index.html` に用途説明・案内があるため、調査の前提に重複あり。今回は変更せず保留。
- 関連リンクの全体統一：既存3ページに関連例題ナビがある。今回必要な新規3ページとguide／examplesのリンクだけを追加し、既存3ページの統一改修はしない。
- 計算状態の共有URL：今回は保留。JSONは既存の手動読込機能を使う教材データであり、共有URLの新機能ではない。

## 検証

- `npm test`：16ファイル、160件成功（5.46秒）。
- `npm run build`：最終本文で成功（Vite部分3.73秒）。静的MathML・JSON出力、TypeScript、配布ビルドを確認。
- `npm run test:e2e`：全体105件成功、対象外1件スキップ（3.1分）。
- 小画面の数式改行後、`npm run test:e2e -- tests/remaining-lessons.spec.ts`：関連6件成功（20.3秒）。全E2E後の変更は新規交差ループページの数式改行のみ。
- 最終交差ループページは3サイズでページ全体・数式領域とも横はみ出し0。
- 内部リンクのファイル存在、サイトマップ13 URLのXML、差分の空白チェック：成功。

元の交差ループ図から求めた厳密解と途中式・答えの等価性を確認し、独立ループの分母を単純に掛けた誤答とは非等価であることも確認。部分分数の符号付き並列図と直列構成、Kの記号式とK=6の検算図も確認した。

全E2Eには、JavaScriptなしでguide／examplesから各ページへ移動、MathMLとSVG・meta・リンク確認、配布JSONをダウンロードして既存ツールに実インポート・計算、式→図タブでの生成と厳密一致の確認を追加。

最初のビルドはテストでのNode用ファイル読込の型定義不足により失敗した。設定・本体を変えず、テストをJSONモジュールの直接読込へ修正してから再検証した。

## スクリーンショットの自己評価

ChromiumでJavaScript無効、1440×1000／390×844／320×740を撮影し、すべて画像を開いて確認。ページ全体の横はみ出しなし。320pxの交差ループの長い途中式が横スクロールになっていたため、式を複数行へ分けて再確認した。文字を縮めるより段階を分けることを優先。

| 例題 | PC | スマホ | 小画面 |
| --- | --- | --- | --- |
| 交差ループ | [画像](review-images/remaining-cross-loops-desktop.png) | [画像](review-images/remaining-cross-loops-mobile.png) | [画像](review-images/remaining-cross-loops-small.png) |
| 式→図 | [画像](review-images/remaining-expression-to-diagram-desktop.png) | [画像](review-images/remaining-expression-to-diagram-mobile.png) | [画像](review-images/remaining-expression-to-diagram-small.png) |
| 授業形式 | [画像](review-images/remaining-worked-design-desktop.png) | [画像](review-images/remaining-worked-design-mobile.png) | [画像](review-images/remaining-worked-design-small.png) |

図中のラベルは小画面では小さい。係数は別のMathMLで読みやすく示し、信号と符号も文章で説明している。ブラウザ拡大やJSON読込後の既存ズームで詳細を確認できる。

## 未確認と記録

- iPhone実機Safari、Windows Edge、VoiceOver等の支援技術、実機タブレット。
- 初見ユーザーの理解度、Googleのクロール・インデックス・検索流入。
- 独自問題の数学・線図の等価性を確認したが、外部の授業担当者・試験作成者による査読は未実施。
- 外部競合の再調査なし。有料APIや自動起動・費用設定の追加なし。正確なトークン・クレジット・金額は取得不可。
- Issueへのコメント投稿はせず、この文書を結果の受け渡し先とする。

- 記録可能な経過：Issue取得 2026-12-01 03:01:17〜最終確認 03:09:42（日本時間）、約8.4分。準備・その後の公開待ちは含まず、推論時間や課金時間ではない。
