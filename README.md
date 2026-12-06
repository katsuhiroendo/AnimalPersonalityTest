# 森の標本室 ANIMA FLORA — 99種のボタニカル動物性格診断（v2.0）

温かみのある自然博物図鑑・絵本の世界観で楽しむ、**5次元ビッグファイブ × 全99種の動物性格診断 & 9,801通り相性診断Webアプリ**です。

- **公開URL（GitHub Pages）**: https://katsuhiroendo.github.io/AnimalPersonalityTest/

## 主な特徴

- **5次元ビッグファイブ × 最近傍マッチング（全99種）**: 30問の情景質問から「開放性・誠実性・外向性・協調性・繊細さ」の5次元ベクトルを算出し、6つの生息域に分布する全99種の動物標本から最も共鳴する第1標本＋近い標本（第2・第3候補）を提示。
- **五角形ボタニカルレーダーチャート & 詳細レポート**: 5軸レーダーチャート、本質、強み・注意点、恋愛傾向、仕事スタイル、全99種中の相性トップ3を表示。
- **SNSシェア用カード画像生成（Canvas高DPI）**: 診断結果を **SNSカード（4:5 / 1080×1350）** および **ストーリー縦長（9:16 / 1080×1920）** のPNG画像として即時生成＆保存。
- **9,801通りの「ふたりの相性診断」& 招待URL**: 全99種×99種の対称相性スコア、5軸の共鳴/補完解説、ペア相性PNGカード、および招待リンク（`?partner=<id>`）に対応。
- **全99種の森の標本図鑑**: キーワード検索＋6生息域フィルタ＋細密イラスト収録フィルタで快適に探索可能。

## 全99種のAI水彩画 一括・分割生成パイプライン

`scripts/art-manifest.json` に全99種分の統一アートディレクション・プロンプトを収録しています。未生成の標本は再開可能なバッチスクリプトで自動生成＆ `src/data/animals.ts` へ自動反映できます。

```bash
# 未生成の一覧を確認（ドライラン）
node scripts/generate-animal-art.mjs --dry-run

# Gemini API キーを指定して未生成のAI水彩画を自動生成（中断しても続きから再開可能）
GEMINI_API_KEY="YOUR_API_KEY" npm run generate:art

# 枚数を区切って分割生成する場合（例：10枚ずつ）
GEMINI_API_KEY="YOUR_API_KEY" node scripts/generate-animal-art.mjs --limit=10
```

## ドキュメント

- [ソフトウェア設計仕様書 v2.0](docs/software-design-specification.md)

## 開発・ビルド・テスト

```bash
npm install
npm run dev      # 開発サーバー起動
npm test         # 単体テスト実行 (Vitest — 全99種到達性 & 全9,801通り相性検証)
npm run build    # TypeScript型チェック & プロダクションビルド
```
