# サイト計画（Verdant Global デモサイト）

架空コーポレートサイトのページ構成と、各ブロックのバリアント一覧。
ページ・ブロックを作るときはこのファイルを起点にし、デザインのルールは [design-guidelines.md](design-guidelines.md) に従う。

## 1. 会社設定（架空）

| 項目 | 内容 |
|---|---|
| 社名 | Verdant Global（ヴァーダント・グローバル） |
| 事業領域 | グリーンインフラ ＆ クリーンテック |
| 事業の柱 | ① グリーンインフラ: 自然と調和した次世代型オフィス・都市インフラの開発<br>② クリーンエネルギー: 太陽光・風力・スマートグリッド等の環境技術の提供 |
| テーマカラー | 緑（トークンは `styles/styles.css` 定義済み） |
| トーン | 誠実・前向き・専門的。数字と事例で語る |
| タグライン案 | 「自然と都市が、ともに呼吸する未来へ。」 |

> 住所・数値・人物名などはすべて架空。実在の企業・人物と紛らわしい表現は避ける。

## 2. サイトマップ

ヘッダー・フッターなどのページ以外のドキュメントを除いて **20 ページ**。

| 区分 | ページ数 |
|---|---|
| メインページ | 9 |
| 事例詳細（同じ形式） | 4 |
| ニュース記事（同じ形式） | 5 |
| 採用情報・プライバシーポリシー | 2 |
| **合計** | **20** |

まず日本語サイトを `/demo/ja` に作る。英語サイト `/demo/en` は日本語の完成後に検討する（[多言語対応の前提](#多言語対応の前提)）。

```
/demo/ja                                トップ
├── /demo/ja/about                       会社情報
├── /demo/ja/solutions                   事業内容（概要）
│   ├── /demo/ja/solutions/green-infrastructure   グリーンインフラ
│   └── /demo/ja/solutions/clean-energy           クリーンエネルギー
├── /demo/ja/projects                    導入事例
│   └── /demo/ja/projects/{slug}         事例詳細 ×4
├── /demo/ja/sustainability              サステナビリティ
├── /demo/ja/news                        ニュース一覧
│   └── /demo/ja/news/{yyyy-mm-dd-slug}  ニュース記事 ×5
├── /demo/ja/careers                     採用情報
├── /demo/ja/contact                     お問い合わせ
└── /demo/ja/privacy                     プライバシーポリシー
```

> 以降の章では、言語フォルダを省略して `/about` のように書く。実際の URL は `/demo/ja/about`。

### ページ以外のドキュメント

言語ごとに用意する（日本語は `/demo/ja/` の下）。

| パス | 用途 |
|---|---|
| `/demo/ja/nav` | ヘッダーナビゲーション（header ブロックが読み込む） |
| `/demo/ja/footer` | フッター（footer ブロックが読み込む） |
| `/demo/ja/fragments/contact-cta` | 各ページ下部の共通 CTA。fragment ブロックで再利用 |
| `/demo/ja/modals/brand-movie` | ブランドムービー。modal ブロックで開く |

### グローバルナビゲーション

会社情報 / 事業内容（▼ グリーンインフラ・クリーンエネルギー）/ 導入事例 / サステナビリティ / ニュース / **お問い合わせ**（ボタン）

### 多言語対応の前提

英語サイトは後から AEM の**ランゲージコピー**（翻訳）で作る想定。ライブコピー（MSM）は使わない。
英語の中身は後で検討するが、後から変えると手戻りが大きい次の点は、日本語サイトの段階で守る。

#### AEM のコンテンツ構成

```
/content/eds-test-ue/demo           サイトルート
├── ja                              日本語トップ（言語ルート ＝ トップページ）
│   ├── about, solutions, ...       各ページ
│   ├── nav, footer
│   ├── fragments/contact-cta
│   └── modals/brand-movie
└── en                              英語（後でランゲージコピーで作成）
```

- 言語ルートのページ（`ja` / `en`）そのものをその言語のトップページにする。`ja` の下に `home` などのページは作らない。
- ページは必ず `ja` の下に作る。サイトルート直下にページを作らない（ランゲージコピーの対象外になるため）。

#### URL

| AEM のパス | 公開 URL |
|---|---|
| `/content/eds-test-ue/demo/ja` | `/demo/ja` |
| `/content/eds-test-ue/demo/ja/about` | `/demo/ja/about` |
| `/content/eds-test-ue/demo/en` | `/demo/en`（後で） |

- **パスマッピングの設定は不要**。設定がない場合、AEM は EDS のクラウド設定を割り当てたパス（`/content/eds-test-ue`）以下をそのまま `/` に公開する（[Path mapping](https://www.aem.live/developer/authoring-path-mapping)）。`/content/eds-test-ue/demo/test-page` が `/demo/test-page` に公開されることを確認済み。
- トップの URL は末尾スラッシュなしの `/demo/ja`。`/demo/ja/` ではない。
- 後から `/ja/` のような短い URL に変える場合は、Configuration Service でのマッピング設定、全ページの再公開、旧 URL からの転送が必要。

#### ヘッダー・フッターの指定（metadata シート）

ページごとの読み込み先は、サイトルート直下のシート `/content/eds-test-ue/metadata`（公開先 `/metadata.json`、[Bulk Metadata](https://www.aem.live/docs/bulk-metadata)）の `nav`・`footer` 列で指定する。

- 上から順に評価され、**下の行が優先**される。広い範囲の行（`/demo/**`）を上に置く。
- `/demo/ja/**` は `/demo/ja` 自体には一致しない。トップページ用に `/demo/ja` の行も必要（`en` も同じ）。
- シートに指定がないページは、URL の言語フォルダから `nav`・`footer` を探す（[scripts/i18n.js](../scripts/i18n.js)）。
- シートを変えたら、プレビュー・公開の操作をするまでサイトには反映されない。

#### コードで守ること

- **言語の判定は共通関数にまとめる**: パスの中の言語の階層（`ja` / `en`）から言語と言語ルートを返す関数を [scripts/i18n.js](../scripts/i18n.js) にまとめ、次の箇所で使う。見つからない場合は `ja`。
  - `<html lang>`（[scripts.js](../scripts/scripts.js) で設定）
  - metadata シートに指定がないときのヘッダー・フッターの読み込み先（言語ルートの下の `nav`・`footer`。例: `/demo/ja/nav`）
  - Universal Editor での編集中は URL が `/content/eds-test-ue/demo/ja/...` になるため、1 階層目だけで判定しない。
- **言語はページのメタデータで持たない**: ランゲージコピーでプロパティもコピーされ、英語ページに `ja` が残りやすいため。
- **ブロックの JS に UI 文言を直書きしない**: aria-label（「メニューを開く」「次へ」など）や日付の書式は [scripts/i18n.js](../scripts/i18n.js) にまとめ、`getLabel()` で言語ごとに切り替える。
- **リンクは言語フォルダ込みで張る**: 作者がリンクを張るときは Universal Editor のパス選択を使う（`/demo/ja/...` になる）。コードで固定のパスを組み立てない。
- **英語の長い文言でも崩れないレイアウト**: ボタン・ナビ・カードの幅を文字数に依存させない。

## 3. ページ別構成

表の「セクション」列はセクションスタイル（`neutral` / `tinted` / `dark`、空欄は白背景）。
「ブロック」列の `block (variant)` は使うブロックとバリアント。`default content` は見出し・テキスト・ボタンなどのブロック外コンテンツ。

### 3.1 トップ `/`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero | 全幅のキービジュアル（緑化された都市）、タグライン、CTA「事業内容を見る」 |
| 2 | | default content ＋ cards (feature) | 「私たちの強み」3 つ（設計から運用まで一貫／自社開発の環境技術／実績データの公開） |
| 3 | `tinted` | columns | 事業の柱 2 つ。画像＋説明＋「詳しく見る」ボタン |
| 4 | `dark` | columns (stats) | 数字で見る Verdant（CO₂削減量・発電容量・導入件数・展開国数） |
| 5 | | carousel (gallery) | 注目の導入事例ピックアップ |
| 6 | `neutral` | cards (news) ＋ default content | 最新ニュース 3 件＋「ニュース一覧へ」 |
| 7 | | modal | 「ブランドムービーを見る」リンク → `/modals/brand-movie` |
| 8 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.2 会社情報 `/about`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「会社情報」 |
| 2 | | default content | ミッション・ビジョン・バリュー |
| 3 | `tinted` | quote (featured) | CEO メッセージの抜粋（氏名・役職は架空） |
| 4 | | table (no-header) | 会社概要（社名・設立・所在地・代表者・資本金・従業員数） |
| 5 | `neutral` | table (striped) | 沿革（年／出来事） |
| 6 | | cards | 拠点紹介（東京本社・シンガポール・コペンハーゲンなど） |
| 7 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.3 事業内容（概要） `/solutions`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「事業内容」 |
| 2 | | default content | 2 つの事業がつながる全体像（リード文） |
| 3 | | columns | グリーンインフラ／クリーンエネルギーの紹介と各詳細ページへのリンク |
| 4 | `neutral` | tabs | 技術・サービス一覧（太陽光／風力／スマートグリッド／緑化建築） |
| 5 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.4 グリーンインフラ `/solutions/green-infrastructure`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (split) | 事業名・リード文・画像 |
| 2 | | cards (feature) | 提供サービス（バイオフィリックオフィス設計／都市緑化／雨水循環インフラ） |
| 3 | `neutral` | columns (steps) | 導入までの流れ（相談 → 調査 → 設計 → 施工 → 運用） |
| 4 | | cards | 関連する導入事例 |
| 5 | | accordion | よくある質問 |
| 6 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.5 クリーンエネルギー `/solutions/clean-energy`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (split) | 事業名・リード文・画像 |
| 2 | | tabs | 太陽光／風力／スマートグリッドの各技術説明 |
| 3 | `dark` | columns (stats) | 総発電容量・稼働率・供給世帯数相当 |
| 4 | `neutral` | table (striped) | 製品・サービスの比較表 |
| 5 | | video | 技術紹介動画 |
| 6 | | accordion | よくある質問 |
| 7 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.6 導入事例 `/projects`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「導入事例」 |
| 2 | | carousel | 代表的なプロジェクト 3 件を大きく紹介 |
| 3 | | cards | 事例一覧（画像・カテゴリ・プロジェクト名・概要）。各カードから事例詳細へリンク |
| 4 | `neutral` | quote | お客様の声 |
| 5 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.7 サステナビリティ `/sustainability`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「サステナビリティ」 |
| 2 | | default content | 基本方針 |
| 3 | `dark` | columns (stats) | 2030 年目標と進捗 |
| 4 | | cards (feature) | 重点テーマ（気候変動／生物多様性／地域共生） |
| 5 | `neutral` | table (bordered) | 環境データ（年度別の CO₂ 排出量・再エネ比率など） |
| 6 | | embed | 取り組み紹介動画（YouTube） |
| 7 | `tinted` | fragment | `/fragments/contact-cta` |

### 3.8 ニュース一覧 `/news`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「ニュース」 |
| 2 | | cards (news) | 記事一覧（日付・カテゴリ・タイトル）。当面は手動で登録 |

### 3.9 ニュース記事 `/news/{yyyy-mm-dd-slug}`

ページのプロパティで **Template に `article`** を選ぶ。`body.article` が付くので、記事用のデフォルトコンテンツの見た目（日付・カテゴリの表示、本文の 1 行の長さ、見出しの余白など）を CSS で切り替える。

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | default content | 日付・カテゴリ・タイトル（h1）・本文・画像 |
| 2 | `neutral` | cards (news) | 関連ニュース |

サンプル記事案（5 本）:
- 「洋上風力発電所の運転を開始」（プレスリリース）
- 「本社オフィスが国際グリーンビルディング認証を取得」（お知らせ）
- 「スマートグリッド実証実験の結果を公開」（技術）
- 「2026 年度 サステナビリティレポートを公開」（お知らせ）
- 「環境技術展示会への出展のお知らせ」（イベント）

### 3.10 お問い合わせ `/contact`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「お問い合わせ」 |
| 2 | | columns | 窓口一覧（事業のご相談／採用／報道関係）。各窓口に mailto ボタン |
| 3 | `neutral` | accordion | よくある質問 |

> フォームは他のページ・ブロックが一通り完成してから、HubSpot のフォームを表示するブロックを新規作成して追加する（form ブロックは使わない）。それまでは上記の窓口一覧と FAQ のみ。

### 3.11 事例詳細 `/projects/{slug}`

4 ページとも同じ構成。

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (split) | プロジェクト名・カテゴリ・メイン画像 |
| 2 | | table (no-header) | プロジェクト概要（所在地・完成年・規模・導入した技術） |
| 3 | | default content | 課題 → 解決策 → 成果 |
| 4 | `dark` | columns (stats) | 成果の数字（CO₂ 削減量・エネルギー自給率など） |
| 5 | `neutral` | quote | お客様の声 |
| 6 | | cards | ほかの導入事例 |
| 7 | `tinted` | fragment | `/fragments/contact-cta` |

事例案（事業の柱ごとに 2 件ずつ。名称・地名は架空）:

| slug | 事例 | 事業 |
|---|---|---|
| `forest-office` | 屋上・壁面緑化と自然換気を取り入れた複合オフィスビル | グリーンインフラ |
| `rain-garden-district` | 雨水を循環させる街区インフラと都市公園の再整備 | グリーンインフラ |
| `offshore-wind` | 洋上風力発電所の開発・運用 | クリーンエネルギー |
| `smart-grid-park` | 工業団地の太陽光発電＋スマートグリッド導入 | クリーンエネルギー |

### 3.12 プライバシーポリシー `/privacy`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「プライバシーポリシー」 |
| 2 | | default content | 方針本文（見出し h2〜h3 と箇条書き） |

### 3.13 採用情報 `/careers`

| # | セクション | ブロック | 内容 |
|---|---|---|---|
| 1 | | hero (compact) | ページタイトル「採用情報」 |
| 2 | | default content | 採用メッセージ（求める人物像） |
| 3 | | cards (feature) | 働く環境・制度（緑化オフィス／リモートワーク／学習支援） |
| 4 | `dark` | columns (stats) | 数字で見る働き方（育休取得率・平均有給取得日数・中途入社比率など） |
| 5 | | quote | 社員の声 |
| 6 | `neutral` | table (striped) | 募集職種一覧（職種／勤務地／雇用形態） |
| 7 | | accordion | 選考に関するよくある質問 |
| 8 | `tinted` | default content | 応募の案内と mailto ボタン（HubSpot フォーム追加後に差し替え） |

> フッターとお問い合わせページの「採用」窓口からリンクする。グローバルナビには入れない。

## 4. ブロックとバリアント一覧

バリアントは 1 ブロック 2〜3 個まで（[design-guidelines.md](design-guidelines.md) 8 章）。背景色の切り替えはバリアントではなくセクションスタイルで行う。

| ブロック | バリアント（class） | 見た目・用途 | 使用ページ | 状態 |
|---|---|---|---|---|
| **hero** | （default） | 全幅背景画像＋オーバーレイ、大見出し・リード・CTA | トップ | 要改修 |
| | `compact` | 高さ低めのページタイトル帯 | 下層ページ全般 | 新規 |
| | `split` | テキストと画像の左右 2 分割（モバイルは縦積み） | 事業詳細・事例詳細 | 新規 |
| **cards** | （default） | 画像＋テキストのグリッド | 拠点・事例 | 既存（調整） |
| | `feature` | アイコン（SVG）＋見出し＋短文。強み・サービス紹介 | トップ・事業・サステナ・採用 | 新規 |
| | `news` | 画像なしのリスト型。日付・カテゴリ・タイトル | トップ・ニュース | 新規 |
| **columns** | （default） | 画像＋テキスト、テキスト同士の段組み | トップ・事業・お問い合わせ | 既存（調整） |
| | `stats` | 大きな数字＋ラベル。`dark` セクションでの使用を想定 | トップ・事業・サステナ・事例詳細・採用 | 新規 |
| | `steps` | 番号付きの手順（1 → 2 → 3） | グリーンインフラ | 新規 |
| **carousel** | （default） | 1 枚ずつの全幅スライド | 導入事例 | 既存（調整） |
| | `gallery` | 複数枚を並べて表示し、ボタンで送る | トップ | 新規 |
| **quote** | （default） | お客様の声・社員の声 | 導入事例・事例詳細・採用 | 既存（調整） |
| | `featured` | 大きめの文字・中央寄せ。代表メッセージの抜粋 | 会社情報 | 新規 |
| **table** | `striped` / `bordered` / `no-header` | 既存のオプション（組み合わせ可） | 会社情報・事業・サステナ・事例詳細・採用 | 既存 |
| **video** | `autoplay` | 既存のオプション | クリーンエネルギー・モーダル | 既存 |
| **search** | `minimal` | 既存のオプション | （検索ページは後回し） | 既存 |
| **accordion** | なし | FAQ | 事業詳細・お問い合わせ・採用 | 既存（調整） |
| **tabs** | なし | 技術・サービスの切り替え | 事業内容 | 既存（調整） |
| **embed** | なし | YouTube 等の埋め込み | サステナビリティ | 既存 |
| **fragment** | なし | 共通 CTA の再利用 | 全ページ下部 | 既存 |
| **modal** | なし | ブランドムービー | トップ | 既存 |
| **header / footer** | なし | metadata シートで指定した `nav`・`footer` を読み込む。nav のロゴ画像には言語トップへのリンクが自動で付く | 全ページ | 既存（調整） |

状態: **新規** = バリアントを新たに実装 / **要改修** = 既存実装の大きな作り直し / **既存（調整）** = トークン適用など見た目の調整のみ / **既存** = そのまま使う

### 実装メモ

- hero / cards / columns / carousel / quote のモデルには `classes` フィールドがまだない。バリアントを追加するときに `_{blockname}.json` へ `classes`（`select`、空値 = Default）を追加し、`npm run build:json` → `npm run lint` を実行する。
- `hero.js` は空ファイル。default の見た目は CSS のみで実現されているので、改修時にトークン化と `compact` / `split` を合わせて対応する。
- `columns (stats)` と `cards (feature)` はトークンだけで配色しているかを `dark` / `tinted` セクション内で必ず確認する。
- `carousel (gallery)` はドラッグだけに頼らずボタン操作を用意し、自動再生する場合は `prefers-reduced-motion` を尊重する。
- ページ種別ごとのデフォルトコンテンツの見た目は `template` メタデータで切り替える（EDS 標準。`scripts/aem.js` の `decorateTemplateAndTheme` が値を `body` のクラスにする）。
  - [models/_page.json](../models/_page.json) に `template` フィールドを `select`（空欄 = なし / `article`）で追加する。英数字以外の値は空のクラス名になりエラーになるため、自由入力にしない。
  - 当面は `article`（ニュース記事）の 1 種類だけ。ほかのページで必要になったら選択肢を増やす。
  - 記事ページでは最初のセクションに出るため、CSS は `styles.css` に `body.article` でスコープして書く。
- ニュース一覧は当面 cards (news) を手動で更新する。記事が増えたら query-index を使った自動一覧（新規ブロック）を検討する。

## 5. 進め方（案）

1. **共通**: 言語判定の共通関数と `<html lang>`、header / footer（言語ごとの読み込み先）、`/demo/ja/nav` / `/demo/ja/footer` / `/demo/ja/fragments/contact-cta` を整える
2. **ブロック**: hero（default・compact・split）→ cards（feature・news）→ columns（stats・steps）→ carousel（gallery）→ quote（featured）の順にバリアントを実装
3. **ページ**: トップ → 事業内容 2 ページ → 会社情報 → 残りのメインページ → 事例詳細・ニュース記事（1 ページ目で形を固めてから残りを複製）→ 採用情報・プライバシーポリシー
4. 各ブロックの確認用に `drafts/` へ静的 HTML を用意し、`--html-folder drafts` で表示確認する（例: `drafts/demo/ja.plain.html` → `http://localhost:3000/drafts/demo/ja`）
5. AEM 上のページ作成（`/content/eds-test-ue/demo/ja/...`）は MCP サーバー経由で行う

## 6. 今後の追加候補（今回はスコープ外）

- サイト内検索 `/search`（search ブロックは輸入済み。ページとヘッダーからの導線を追加する）
- インデックス（query-index）によるニュース一覧・トップの最新ニュースの自動化（`helix-query.yaml` に記事用のプロパティを追加し、一覧ブロックを新規作成）
- アイコン表記（`:leaf:` → `icons/leaf.svg`）を cards (feature) のアイコンに使う
- サイトマップ（`helix-sitemap.yaml` は設定済み。上記インデックスから `/sitemap.xml` を自動生成）をデモで見せる
- HubSpot フォーム表示ブロック（新規）によるお問い合わせフォーム（全体の完成後に着手予定）
- 英語版 `/demo/en`（日本語の完成後に検討）
  - 英語にするページの範囲、ランゲージコピーと翻訳の手順（機械翻訳の接続など）
  - 言語切り替えの UI、英語用のフォント・行間（`:lang(en)`）、`hreflang`
  - `/` や `/demo` から `/demo/ja` への転送の要否と方法
