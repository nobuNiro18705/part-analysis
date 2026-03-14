# Codex実装指示書

## プロジェクト名

原価変動分析支援アプリ

---

# 1. 目的

原価変動確認業務を効率化するための社内Webアプリを作成する。
利用者は原価変動データを俯瞰し、差額の大きい部品を優先的に確認し、関連データを横断的に見ながら原因分析し、作業記録を残し、必要なデータをExcelへ転記する。

---

# 2. 技術スタック

* フロントエンド: Angular
* バックエンド: Node.js + Express
* DB: SQL Server
* 初版は社内向け
* 利用者は最大2名程度

---

# 3. 初版のスコープ

## 初版に含める

* 原価変動データ取込（画面アップロード）
* 単価履歴データ取込（画面アップロード）
* 理由別価格変動表取込（画面アップロード）
* 特値マスタ取込（画面アップロード）
* 取込履歴表示
* 画面1: 原価変動データスクリーニング
* 画面2: 部品分析画面
* 作業記録登録
* 作業記録履歴表示
* 画面2でのコピー機能
* 画面1への最新作業記録反映

## 初版に含めない

* 画面2ブロックのドラッグアンドドロップ並び替え
* ユーザごとのレイアウト保存
* 作業記録の更新・削除
* 高度なフィルタ演算子
* マスタ更新自動化
* 再集計自動実行

---

# 4. 対象データ

1. 原価変動データ
2. 単価履歴データ
3. 理由別価格変動表
4. 特値マスタ
5. 作業記録

## 取込方式

* 原価変動データ: 画面アップロード
* 単価履歴データ: 画面アップロード
* 理由別価格変動表: 画面アップロード
* 特値マスタ: 画面アップロード
* 作業記録: 画面入力

## データ管理単位

* 対象月 × データ種別

## 再取込

* 同月・同データ種別の再取込時は旧版を無効化
* 同月・同データ種別の有効版（active）は常に1件のみ

---

# 5. 重要な業務ルール

## 5.1 画面1 -> 画面2 のキー

* 画面1から画面2へ渡す主キーは部品番号
* 画面2の検索は部品番号先頭6桁

## 5.2 作業記録の単位

* 1件の作業記録は「1部品に対する1回の判断」
* 同一作業日に同一部品で複数記録可
* 概要必須
* 詳細必須

## 5.3 作業記録詳細の必須条件（初版固定）

* `judgement=MASTER_FIX` の場合 `masterFixDetail` 必須
* `judgement=NO_FIX` の場合 `errorDetail` 必須

## 5.4 画面1で使う最新記録の判定

* 作業日降順
* 同日内は登録日時降順

## 5.5 画面1の状態色

* 未確認: 無色
* マスタ修正: 黄色
* 修正不要: グレー

---

# 6. 画面構成

## 画面1: 原価変動データ スクリーニング画面

* 原価変動データ全体を俯瞰する
* 差額の大きいものから確認対象を絞る
* 確認済/未確認を色で把握する
* 1行選択して画面2を別タブで開く

## 画面2: 部品分析画面

* 関連データを横断確認する
* 作業記録を登録する
* データを選択してExcelへコピーする

---

# 7. 画面1の仕様

## 7.1 表示内容

* 原価変動データ一覧
* 状態色
* 作業内容概要
* 全件数
* フィルタ後件数
* フィルタ条件表示
* 差額帯件数

## 7.2 テーブル機能

* 値フィルタ
* 単一列ソート
* 列グループ化
* 単一行選択
* 横スクロール
* サーバページング（limit=200）

## 7.3 件数表示

* 一覧APIが `totalCount` / `filteredCount` を返す
* サマリーAPIは差額帯件数集計を返す

---

# 8. 画面2の仕様

* 初期表示タブは全体
* 全体タブは4データを縦配置
* 個別タブでは値フィルタ・単一列ソート・コピーを可能にする
* 全データは先頭6桁で検索する

---

# 9. 作業記録仕様

## 9.1 判定区分

* マスタ修正
* 修正不要

## 9.2 共通入力項目

* 部品番号
* 作業日
* 概要
* 詳細

## 9.3 `MASTER_FIX` 時の必須詳細

* reason
* supplierCode
* currentApplyDate
* newApplyDate
* currentUnitPrice
* newUnitPrice
* currentChangeAmount
* newChangeAmount

## 9.4 `NO_FIX` 時の必須詳細

* errorReason
* remarks

---

# 10. コピー機能

* 対象は4分析データ
* コピー形式はタブ区切り
* `Ctrl + C` 対応

---

# 11. DB設計方針

## テーブル

* `import_history`
* `cost_change_data`
* `price_history`
* `price_change_reason`
* `special_price_master`
* `work_record`

## 重要カラム

* `part_no`
* `part_no_prefix6`
* `difference_amount`
* `import_id`
* `target_month`
* `active`

## 制約

* 同月同種別で `active=true` は1件のみ

---

# 12. API一覧

## 12.1 画面1

* `POST /api/cost-change/search`
* `POST /api/cost-change/summary`

## 12.2 画面2

* `POST /api/part-analysis/all`

## 12.3 作業記録

* `GET /api/work-record/list?partNo=...`
* `POST /api/work-record`

## 12.4 取込

* `POST /api/import/upload`
* `GET /api/import/history?dataType=...&targetMonth=...`

---

# 12.1 dataType 定義（実装固定）

```ts
type ImportDataType =
  | 'costChange'
  | 'priceHistory'
  | 'priceChangeReason'
  | 'specialPrice';
```

適用範囲

* API request / response
* DTO
* validator
* service
* repository
* import_history
* Angular API client

命名ルール

* 特値マスタのAPI/DTOキーは `specialPrice` で統一する
* DBテーブル名 `special_price_master` は変更しない

---

# 13. APIエラー応答方針

外部APIの異常系は共通形式に統一する。

```json
{
  "code": "VALIDATION_ERROR",
  "message": "入力内容に誤りがあります",
  "details": {
    "fields": [
      { "field": "workDate", "message": "必須です" }
    ]
  }
}
```

取込致命エラーも同形式で返す（`details.fatalErrors` を利用可）。

`details` は以下のキーを持つobjectとして扱う（未使用キーは省略可）。

* `fields`
* `fatalErrors`
* `warnings`

フロントDTOは上記3キーを任意で持つ共通型で実装する。

---

# 14. バックエンド設計方針

* routes / controllers / services / repositories / validators / mappers を分離
* 画面1一覧とサマリーは必ず分離
* SQLはrepositoryに閉じ込める
* 検索・一覧・集計は生SQL寄り
* `validate-import-file.service.ts` は `ImportDataType` の4値で `switch` 分岐する
* `import_history.dataType` は `ImportDataType` の4値のみ保存する

---

# 15. パフォーマンス方針

## 15.1 画面1

* 全件をフロントに載せない
* フィルタ/ソート/件数集計はDB側
* サーバページング

## 15.2 画面2

* 件数が少ない前提で全件表示
* `part_no_prefix6` で高速検索

---

# 16. 取込バリデーション方針

## 致命エラー

* ファイルが読めない
* 想定形式でない
* 必須列不足
* 必須値欠落
* 型変換不可
* 部品番号成立不可

## 軽微エラー

* 任意項目空欄
* 補助項目不正

---

# 17. 取込トランザクション順序

```text
ファイル読込
  ↓
検証
  ↓
BEGIN TRANSACTION
  ↓
新データ登録（pending/inactive）
  ↓
同月同種別旧版無効化
  ↓
新版有効化
  ↓
COMMIT
```

---

# 18. 初版の実装優先順

## Phase 1

* DB作成
* 画面1一覧検索API
* 画面1サマリーAPI
* 画面1フロント

## Phase 2

* 画面2全体取得API
* 画面2フロント

## Phase 3

* 作業記録API
* 作業記録タブ
* 画面1への最新記録反映

## Phase 4

* 取込API
* 取込バリデーション
* 取込履歴
* 4データ種別のアップロード取込

## Phase 5

* コピー機能

---

# 19. 未確定事項

* 各Excelの正式列一覧
* 必須列
* 型
* 主要表示列
* 軽微エラーの具体定義
* 取込時の補正ルール

---

# 20. 最小完成ライン

1. 画面1で一覧検索・ページング表示できる
2. フィルタ/ソート/件数表示ができる
3. 選択行から画面2を別タブで開ける
4. 画面2で4データを先頭6桁検索して表示できる
5. 作業記録を登録して履歴表示できる
6. 画面1に最新記録の色と概要が反映される
7. 画面アップロード対象4種を取込できる
8. 画面2で選択範囲をCtrl+CでExcel貼り付けできる

---
