**APIのリクエスト/レスポンス定義**

---

# 0. 共通型定義

```ts
type ImportDataType =
  | 'costChange'
  | 'priceHistory'
  | 'priceChangeReason'
  | 'specialPrice';
```

* `dataType` は上記4値のみ許可する
* API request / response / query の `dataType` はこの型で扱う

---

# 1. 画面1 一覧検索API

## エンドポイント

```http
POST /api/cost-change/search
```

## 用途

画面1の原価変動データテーブル表示（サーバページング）

---

## リクエスト

```json
{
  "targetMonth": "2026-04",
  "importId": "123",
  "offset": 0,
  "limit": 200,
  "sortColumn": "differenceAmount",
  "sortOrder": "desc",
  "filters": [
    { "column": "supplierCode", "operator": "eq", "value": "SUP01" },
    { "column": "differenceAmount", "operator": "gte", "value": 1000 }
  ]
}
```

| 項目 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| targetMonth | string | 必須 | 対象月（例: 2026-04） |
| importId | string | 任意 | 対象import_id。未指定時は有効版を使用 |
| offset | number | 必須 | 取得開始位置 |
| limit | number | 必須 | 取得件数。初版は200固定でもよい |
| sortColumn | string | 任意 | ソート列 |
| sortOrder | string | 任意 | asc / desc |
| filters | array | 任意 | フィルタ条件配列 |

---

## レスポンス

```json
{
  "targetMonth": "2026-04",
  "importId": "123",
  "offset": 0,
  "limit": 200,
  "totalCount": 32418,
  "filteredCount": 428,
  "rows": [
    {
      "id": 1,
      "partNo": "A1234567",
      "partNoPrefix6": "A12345",
      "orderNo": "ORD001",
      "inspectionDate": "2026-04-01",
      "differenceAmount": 120000,
      "supplierCode": "SUP01",
      "latestJudgement": "MASTER_FIX",
      "latestSummary": "適用日修正",
      "rawColumns": {
        "columnA": "valueA",
        "columnB": "valueB"
      }
    }
  ]
}
```

---

## 備考

* `latestJudgement` は色表示用
* `latestSummary` は画面1の作業内容列
* `totalCount` はフィルタ適用前総件数
* `filteredCount` はフィルタ適用後総件数
* `rawColumns` は80列対応の補助領域として持たせてもよい

---

# 2. 画面1 サマリー取得API

## エンドポイント

```http
POST /api/cost-change/summary
```

## 用途

画面1の差額帯サマリー表示

---

## リクエスト

```json
{
  "targetMonth": "2026-04",
  "importId": "123",
  "filters": [
    { "column": "supplierCode", "operator": "eq", "value": "SUP01" },
    { "column": "differenceAmount", "operator": "gte", "value": 1000 }
  ]
}
```

---

## レスポンス

```json
{
  "targetMonth": "2026-04",
  "importId": "123",
  "totalCount": 32418,
  "filteredCount": 428,
  "filterSummaryText": "取引先=SUP01, 差額>=1000",
  "rangeCounts": {
    "gte100000": 25,
    "gte10000Lt100000": 143,
    "gte1000Lt10000": 260
  }
}
```

---

## 備考

* 差額帯件数は **フィルタ後件数に対して集計**
* 一覧APIとは別責務（サマリー専用）

---

# 3. 画面2 全体取得API

## エンドポイント

```http
POST /api/part-analysis/all
```

## 用途

画面2の全体タブ初期表示

---

## リクエスト

```json
{
  "targetMonth": "2026-04",
  "partNo": "A1234567"
}
```

| 項目 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| targetMonth | string | 必須 | 対象月 |
| partNo | string | 必須 | 画面1で選択した部品番号 |

---

## レスポンス

```json
{
  "targetMonth": "2026-04",
  "partNo": "A1234567",
  "partNoPrefix6": "A12345",
  "costChange": {
    "count": 5,
    "rows": [
      {
        "id": 1,
        "partNo": "A1234567",
        "differenceAmount": 120000
      }
    ]
  },
  "priceHistory": {
    "count": 3,
    "rows": [
      {
        "id": 10,
        "partNo": "A1234001",
        "applyDate": "2026-03-01",
        "price": 150
      }
    ]
  },
  "priceChangeReason": {
    "count": 2,
    "rows": [
      {
        "id": 20,
        "partNo": "A1234999",
        "reasonCode": "R01",
        "priceChange": 10
      }
    ]
  },
  "specialPrice": {
    "count": 1,
    "rows": [
      {
        "id": 30,
        "partNo": "A1234555",
        "applyDate": "2026-02-01",
        "price": 120
      }
    ]
  }
}
```

---

## 備考

* 全データとも `partNoPrefix6` で検索
* 初版は全体API中心で運用

---

# 4. 作業記録一覧取得API

## エンドポイント

```http
GET /api/work-record/list?partNo=A1234567
```

## 用途

画面2 作業記録タブの履歴表示

---

## Query Parameters

| 項目 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| partNo | string | 必須 | 対象部品番号 |

---

## レスポンス

```json
{
  "partNo": "A1234567",
  "records": [
    {
      "recordId": 101,
      "workDate": "2026-04-10",
      "judgement": "MASTER_FIX",
      "summary": "適用日修正",
      "detail": "旧マスタ適用日が誤っているため修正",
      "masterFixDetail": {
        "reason": "適用日誤り",
        "supplierCode": "SUP01",
        "currentApplyDate": "2026-03-01",
        "newApplyDate": "2026-04-01",
        "currentUnitPrice": 120,
        "newUnitPrice": 130
      },
      "errorDetail": null,
      "createdAt": "2026-04-10T10:22:00"
    },
    {
      "recordId": 99,
      "workDate": "2026-03-15",
      "judgement": "NO_FIX",
      "summary": "基本単価ミス",
      "detail": "原価変動データの基本単価が誤っているため修正不要",
      "masterFixDetail": null,
      "errorDetail": {
        "errorReason": "基本単価ミス",
        "remarks": "集計マスタ修正不要"
      },
      "createdAt": "2026-03-15T09:40:00"
    }
  ]
}
```

---

## 備考

* 並び順は新しい順
* 全件返す
* `judgement=MASTER_FIX` の場合、`masterFixDetail` を返し `errorDetail` は `null`
* `judgement=NO_FIX` の場合、`errorDetail` を返し `masterFixDetail` は `null`
* `detail` は自由記述の作業内容詳細
* `masterFixDetail` / `errorDetail` は構造化詳細情報
* `detail` と構造化詳細情報は一致必須ではない
* 履歴一覧では `detail` を表示してよい
* 詳細展開では `masterFixDetail` / `errorDetail` を表示する

---

# 5. 作業記録登録API

## エンドポイント

```http
POST /api/work-record
```

## 用途

画面2 作業記録タブで新規記録登録

---

## リクエスト

```json
{
  "partNo": "A1234567",
  "workDate": "2026-04-10",
  "judgement": "MASTER_FIX",
  "summary": "適用日修正",
  "detail": "旧マスタ適用日を変更する必要あり",
  "masterFixDetail": {
    "reason": "適用日誤り",
    "supplierCode": "SUP01",
    "currentApplyDate": "2026-03-01",
    "newApplyDate": "2026-04-01",
    "currentUnitPrice": 120,
    "newUnitPrice": 130,
    "currentChangeAmount": 10000,
    "newChangeAmount": 12000
  }
}
```

`judgement=NO_FIX` の場合:

```json
{
  "partNo": "A1234567",
  "workDate": "2026-04-10",
  "judgement": "NO_FIX",
  "summary": "基本単価ミス",
  "detail": "原価変動データの基本単価が誤っているため修正不要",
  "errorDetail": {
    "errorReason": "基本単価ミス",
    "remarks": "集計マスタ修正不要"
  }
}
```

---

## レスポンス

```json
{
  "recordId": 101,
  "message": "作業記録を登録しました"
}
```

---

## バリデーション

* `partNo` 必須
* `workDate` 必須
* `judgement` 必須
* `summary` 必須
* `detail` 必須
* `judgement=MASTER_FIX` の場合は `masterFixDetail` 必須
* `judgement=NO_FIX` の場合は `errorDetail` 必須

---

# 6. 取込アップロードAPI

## エンドポイント

```http
POST /api/import/upload
```

## 用途

Excel / CSV のアップロード取込（初版対象: 原価変動データ / 単価履歴データ / 理由別価格変動表 / 特値マスタ）

---

## リクエスト

multipart/form-data

| 項目 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| dataType | ImportDataType | 必須 | `costChange` / `priceHistory` / `priceChangeReason` / `specialPrice` |
| targetMonth | string | 必須 | 対象月 |
| file | file | 必須 | アップロードファイル |

例（単価履歴データアップロード）:

```json
{
  "dataType": "priceHistory",
  "targetMonth": "2026-04",
  "file": "(multipart/form-data)"
}
```

---

## レスポンス（成功）

```json
{
  "importId": "123",
  "dataType": "costChange",
  "targetMonth": "2026-04",
  "warningCount": 2,
  "warnings": [
    {
      "row": 10,
      "column": "supplierCode",
      "message": "空欄"
    }
  ],
  "message": "取込が完了しました"
}
```

---

## レスポンス（致命エラー）

```json
{
  "code": "IMPORT_VALIDATION_ERROR",
  "message": "取込に失敗しました",
  "details": {
    "fatalErrors": [
      {
        "row": 0,
        "column": "header",
        "message": "必須列「部品番号」が存在しません"
      }
    ]
  }
}
```

---

# 7. 取込履歴取得API

## エンドポイント

```http
GET /api/import/history?dataType=costChange&targetMonth=2026-04
```

## 用途

対象月・データ種別ごとの取込履歴確認

---

## Query Parameters

| 項目 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| dataType | ImportDataType | 必須 | `costChange` / `priceHistory` / `priceChangeReason` / `specialPrice` |
| targetMonth | string | 必須 | 対象月 |

---

## レスポンス

```json
{
  "dataType": "costChange",
  "targetMonth": "2026-04",
  "items": [
    {
      "importId": "123",
      "fileName": "cost_change_202604.xlsx",
      "importTime": "2026-04-10T09:00:00",
      "status": "active",
      "warningCount": 2
    },
    {
      "importId": "120",
      "fileName": "cost_change_202604_v1.xlsx",
      "importTime": "2026-04-08T15:00:00",
      "status": "inactive",
      "warningCount": 0
    }
  ]
}
```

---

## 備考

* `import_history.dataType` の保存値は `costChange` / `priceHistory` / `priceChangeReason` / `specialPrice` のみ
* `price_change_reason` や `special_price_master` などDBテーブル名を `dataType` として保存しない

---

# 8. API共通レスポンスルール

## 正常系

* `code` は省略可
* 成功時はAPIごとの返却データを返す
* 警告付き成功は `warnings` を返してよい

## 異常系

すべて以下の形式に統一する。

```json
{
  "code": "VALIDATION_ERROR",
  "message": "入力内容に誤りがあります",
  "details": {
    "fields": [
      {
        "field": "workDate",
        "message": "必須です"
      }
    ]
  }
}
```

`details` の標準キーは以下とし、未使用キーは省略可。

* `fields`
* `fatalErrors`
* `warnings`

例（取込致命エラー）:

```json
{
  "code": "IMPORT_VALIDATION_ERROR",
  "message": "取込に失敗しました",
  "details": {
    "fatalErrors": [
      {
        "row": 0,
        "column": "header",
        "message": "必須列不足"
      }
    ]
  }
}
```

---

# 9. API設計上の実装ルール

## ソート列

* ホワイトリスト方式
* 任意列をそのまま ORDER BY しない

## フィルタ演算子

初版はこれだけでよい。

* `eq`
* `contains`
* `gte`
* `lte`

## targetMonth / importId

* 基本は `targetMonth`
* 必要に応じて `importId` 指定可能
* 未指定時は active データを解決する

## part-analysis/all のキー名

* 特値マスタは `specialPrice` で固定する

---

# 10. 旧→新エンドポイント対応

| 旧 | 新 |
| --- | --- |
| `GET /api/cost-change/list` | `POST /api/cost-change/search` |
| `GET /api/cost-change/summary` | `POST /api/cost-change/summary` |
| `GET /api/part-analysis/all` | `POST /api/part-analysis/all` |
| `GET /api/work-record/list` | `GET /api/work-record/list?partNo=...` |
| `POST /api/work-record` | 変更なし |
| `POST /api/import/upload` | 変更なし（`dataType` は4種: `costChange` / `priceHistory` / `priceChangeReason` / `specialPrice`） |
| `GET /api/import/history` | `GET /api/import/history?dataType=...&targetMonth=...` |

---

# 11. 初版で後回しにしてよいAPI

* 作業記録更新API
* 作業記録削除API
* 個別タブ専用の個別検索API
* エクスポートAPI
* ユーザごとのレイアウト保存API

初版はまず以下に集中する。

* 見る
* 記録する
* コピーする
* 取込む

---
