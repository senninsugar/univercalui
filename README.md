# Universal UI

どのプロダクトにも持ち込める、中立的なUI部品集です。ビルド工程は不要で、`index.html` をブラウザで開けば動きます（file:// で可）。

## ファイル構成

- `index.html`: ホーム（全ページへの入口）
- `auth.html`: ログイン、利用規約、6桁の認証コード
- `chat.html`: チャット
- `settings.html`: 設定（アカウント切替、スイッチ、ログアウト確認）
- `buttons.html`: ボタン、フローティングボタン、アイコンボタン
- `inputs.html`: 入力欄、検証、文字数、セレクト、日付、検索
- `selection.html`: チェック、ラジオ、スイッチ、スライダー、チップ、セグメント
- `menus.html`: メニュー、ツールチップ
- `navigation.html`: タブ、ページネーション、パンくず、下部ナビゲーション
- `feedback.html`: ダイアログ、ボトムシート、スナックバー、アラート
- `progress.html`: 進捗、読み込み、スケルトン
- `data.html`: リスト、並べ替えできる表、カード、アバター、バッジ、タグ
- `assets/base.css`: 色・形・余白の変数と部品のスタイル
- `assets/app.js`: 共通の動き（`data-*` 属性で宣言）
- `DESIGN.md`: デザイン方針（部品の見た目は Component Showcase v2 に合わせ、既定はダーク）

## 使い方

1. `index.html` をブラウザで開く。
2. 左のメニュー、または上の検索欄（`/` キーでも移動）でページを選ぶ。
3. 上部のバーの月のアイコンで、ダーク/ライトを切り替える。

## 変更の仕方

- 色や形は `assets/base.css` の先頭の変数（`:root` と `[data-theme="dark"]`）を変える。
- ページを追加するときは `assets/app.js` の `PAGES` に1行加え、`<body data-page="ページID">` を設定する。
- 部品の動きは `data-*` 属性で宣言する（`data-menu-toggle`、`data-tabs`、`data-open-dialog`、`data-open-sheet`、`data-otp`、`data-datepicker`、`data-sortable` など）。詳しくは `DESIGN.md`。

## 注意

- 認証コードの正解（123456）はデモ用。実際のサービスではサーバー側で検証する。
- 利用規約の本文はダミー。
- 外部のライブラリは使っていない。
- 書体は Noto Sans JP を優先し、無ければシステムの書体を使う。
