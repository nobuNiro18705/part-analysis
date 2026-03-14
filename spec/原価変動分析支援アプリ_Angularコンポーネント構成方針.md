# Angularコンポーネント構成方針

基本思想は以下。

* 画面1と画面2はページコンポーネントで分ける
* テーブルは共通コンポーネント化する
* サマリー、作業記録、取込は責務分離する
* 画面1と画面2で共通部品をできるだけ使う

---

# 1. 画面全体の構成

```text
app
├─ pages
│  ├─ cost-change-screening-page   （画面1）
│  └─ part-analysis-page           （画面2）
├─ components
│  ├─ data-grid
│  ├─ screening-summary
│  ├─ import-panel
│  ├─ analysis-block
│  ├─ work-record-form
│  ├─ work-record-history
│  └─ copy-toolbar
├─ services
│  ├─ cost-change-api.service
│  ├─ part-analysis-api.service
│  ├─ work-record-api.service
│  └─ import-api.service
└─ models
   ├─ grid models
   ├─ import models
   ├─ summary models
   └─ work record models
```

---

# 2. 画面1コンポーネント構成

## ページ本体

```text
cost-change-screening-page.component
```

役割

* 画面1全体の状態管理
* 検索条件管理
* 一覧検索API呼び出し
* サマリーAPI呼び出し
* ページング状態管理
* 選択行管理
* 画面2起動

## 子コンポーネント

### 2-1. サマリー

```text
screening-summary.component
```

役割

* 全件数
* フィルタ後件数
* 差額帯件数
* フィルタ条件表示
* 折りたたみ

### 2-2. 取込パネル

```text
import-panel.component
```

役割

* ファイル選択
* アップロード
* 取込結果表示

注記

* 初版の画面アップロード対象は `costChange` / `priceHistory` / `priceChangeReason` / `specialPrice`

### 2-3. 原価変動テーブル

```text
data-grid.component
```

役割

* 値フィルタ
* 単一列ソート
* 列グループ化
* セル選択
* 行選択
* ダブルクリック通知

### 2-4. 分析開始バー

役割

* 選択状態表示
* 分析開始ボタン

---

# 3. 画面1の責務分離

## cost-change-screening-page.component が持つ状態

* targetMonth
* currentImportId
* filters
* sortColumn
* sortOrder
* offset
* limit = 200
* totalCount
* filteredCount
* selectedRow
* summaryCollapsed

## 子へ渡すもの

* サマリー表示用データ
* テーブル表示用データ
* 取込情報
* 現在の選択状態
* ページャー表示情報（`totalCount`）

## ページング

* paginator は一覧APIレスポンスの `totalCount` を利用する
* 現在ページ件数は `rows.length` で表示する

---

# 4. 画面2コンポーネント構成

## ページ本体

```text
part-analysis-page.component
```

役割

* URLパラメータから部品番号取得
* prefix6生成
* 各分析データ取得
* タブ状態管理

## 子コンポーネント

### 4-1. 全体タブ

```text
analysis-overview-tab.component
```

### 4-2. 分析ブロック

```text
analysis-block.component
```

### 4-3. 個別タブ

```text
analysis-detail-tab.component
```

### 4-4. コピー操作バー

```text
copy-toolbar.component
```

### 4-5. 作業記録タブ

```text
work-record-form.component
work-record-history.component
```

#### work-record-form.component の入力バリデーション

* `partNo` 必須
* `workDate` 必須
* `judgement` 必須
* `summary` 必須
* `detail` 必須
* `judgement=MASTER_FIX` の場合 `masterFixDetail` 必須
* `judgement=NO_FIX` の場合 `errorDetail` 必須

#### work-record-history.component の詳細展開ルール

* `masterFixDetail` / `errorDetail` を使って履歴行の詳細を展開表示する
* 詳細オブジェクトが `null` の場合は「詳細なし」を表示する

---

# 5. 共通テーブルコンポーネント設計

## コンポーネント名

```text
data-grid.component
```

## 持つ機能

* 値フィルタ
* 単一列ソート
* 列グループ化
* 横スクロール
* セル選択
* 行選択
* 矩形選択
* Ctrl+C対応（画面2で使用）
* 状態色表示（画面1で使用）

## 切り替え可能にする設定

```text
gridConfig
- selectableRows
- selectableCells
- enableCopy
- enableStateColor
- enableDoubleClick
- pageSize
```

---

# 6. Angularサービス構成

## 6-1. cost-change-api.service

役割

* 画面1一覧検索
* 画面1サマリー取得

メソッド例

* `searchList()` -> `POST /api/cost-change/search`
* `getSummary()` -> `POST /api/cost-change/summary`

## 6-2. part-analysis-api.service

メソッド例

* `getAll()` -> `POST /api/part-analysis/all`

## 6-3. work-record-api.service

メソッド例

* `createRecord()` -> `POST /api/work-record`
* `getRecordsByPartNo(partNo)` -> `GET /api/work-record/list?partNo=...`

## 6-4. import-api.service

メソッド例

* `upload()` -> `POST /api/import/upload`
* `getImportHistory(dataType, targetMonth)` -> `GET /api/import/history?...`

型定義

```ts
type ImportDataType =
  | 'costChange'
  | 'priceHistory'
  | 'priceChangeReason'
  | 'specialPrice';
```

`upload` / `getImportHistory` の `dataType` は `ImportDataType` を使用する。

UI表示名マップは以下を固定する。

| dataType | 表示名 |
| --- | --- |
| `costChange` | 原価変動データ |
| `priceHistory` | 単価履歴データ |
| `priceChangeReason` | 理由別価格変動表 |
| `specialPrice` | 特値マスタ |

---

# 7. モデル設計の考え方

## 7-1. SummaryModel

* totalCount
* filteredCount
* rangeCounts
* filterSummaryText

## 7-2. ListResponseModel（画面1）

* offset
* limit
* totalCount
* filteredCount
* rows

## 7-3. WorkRecordModel

* partNo
* workDate
* judgement
* summary
* detail
* masterFixDetail?
* errorDetail?
* createdAt

---

# 8. Angularで気をつける実装ポイント

* `ChangeDetectionStrategy.OnPush` を使用
* `trackBy` を使用
* 画面1は常にサーバ検索
* 列定義はコード配列で管理

---

# 9. 画面1のイベントフロー

```text
初期表示
  ↓
対象月・有効import取得
  ↓
一覧検索API呼び出し
  ↓
サマリーAPI呼び出し
  ↓
セル/行選択
  ↓
分析開始
  ↓
別タブで画面2
```

フィルタ・ページ変更時

```text
条件変更
  ↓
一覧検索API再呼び出し
  ↓
サマリーAPI再呼び出し
```

---

# 10. 画面2のイベントフロー

```text
画面起動
  ↓
partNo取得
  ↓
prefix6生成
  ↓
全体データ取得
  ↓
全体タブ表示
```

作業記録保存時

```text
入力
  ↓
保存API
  ↓
履歴再取得
```

---

# 11. 実装ファイルイメージ

```text
src/app/pages/cost-change-screening/
  cost-change-screening-page.component.ts
  cost-change-screening-page.component.html

src/app/pages/part-analysis/
  part-analysis-page.component.ts
  part-analysis-page.component.html

src/app/components/data-grid/
  data-grid.component.ts
  data-grid.component.html
  data-grid.component.scss
```

---

# 12. 結論

* **ページ2つ**
* **共通テーブル1つ**
* **サマリー・作業記録・取込を分離**
* **一覧は `totalCount` ベースでページング**
* **作業記録は判定区分ごとに必須項目を固定**

---
