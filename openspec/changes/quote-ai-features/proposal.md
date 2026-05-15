## Why

現有的 Quote 頁面是純手動靜態表單，客戶需要自行了解貼紙術語、手動填寫所有欄位，且上傳設計稿後毫無回饋。在 AI 普及的 2026 年，B2B 採購商期待更智慧的互動體驗，同時企業也希望透過即時報價估算和設計稿前置檢查來減少後期往返溝通成本。

## What Changes

- **新增**：Step 01 表單加入自然語言需求助手——客戶用白話文描述需求後，AI 自動解析並填入貼紙類型、尺寸、數量欄位
- **新增**：Step 01 表單加入即時報價估算——填完類型、尺寸、數量後即時顯示 NT$ 報價區間，設定客戶預期
- **新增**：設計稿上傳後的 AI 自動分析——上傳圖檔後用 Claude Vision 分析，顯示印刷問題警告（字體過小、顏色數量、出血區等）

## Capabilities

### New Capabilities

- `quote-ai-assistant`: 自然語言輸入助手，解析白話文需求並自動填入 Step 01 表單欄位
- `quote-instant-estimate`: 即時報價估算，依類型/尺寸/數量計算並顯示 NT$ 價格區間
- `quote-design-check`: 設計稿上傳後 AI 視覺分析，偵測常見印刷問題並顯示警告

### Modified Capabilities

（無，現有 homepage 相關 specs 不受影響）

## Impact

- 新增 API route：`app/src/app/api/quote-assistant/route.ts`（Claude API 呼叫）
- 新增 API route：`app/src/app/api/quote-design-check/route.ts`（Claude Vision API 呼叫）
- 修改元件：`app/src/components/StepForms.tsx`（Step01Form 加入兩個新 UI 區塊）
- 依賴：`@anthropic-ai/sdk`（已在 Next.js 環境可用，需確認是否已安裝）
