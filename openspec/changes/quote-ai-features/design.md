## Context

現有 Quote 頁面（`app/src/app/quote/page.tsx`）包含靜態 5 步驟流程，核心表單在 `StepForms.tsx`。
客戶填寫需求時完全手動，上傳設計稿後無任何回饋。`@anthropic-ai/sdk` 尚未安裝（需新增依賴）。
API key 必須存放在伺服器端，不可暴露給前端。

## Goals / Non-Goals

**Goals:**
- 在 Step 01 表單加入自然語言助手（Claude API 解析文字 → 自動填表）
- 在 Step 01 加入即時報價估算（純前端公式，無 API 呼叫）
- 設計稿上傳後觸發 Claude Vision 分析，顯示印刷問題警告

**Non-Goals:**
- 不實作後端資料庫或訂單儲存（仍為前端 demo）
- 不處理 `.ai` / `.eps` 向量格式的 Vision 分析（僅支援 JPG / PNG / PDF）
- 不做串流（streaming）回應，單次呼叫即可（文字量小）
- 不做 rate limiting（留給後端真正上線時處理）

## Decisions

### 即時估價使用純前端公式，不呼叫 AI

**決定**：報價估算在前端 JavaScript 計算，不透過 Claude API。

**理由**：報價邏輯有固定規律（底價 × 面積 × 數量級距），前端計算零延遲、零 API 成本，且足夠準確作為「參考區間」。若改用 AI 每次輸入都觸發 API 呼叫，會有明顯延遲且費用難以控制。

**公式設計**（單位：NT$）：
```
面積係數 = 寬(cm) × 高(cm)
底價/張 = 材質底價 + 面積係數 × 面積單價
數量折扣 = qty < 1000 → 1.0x | 1000-4999 → 0.85x | 5000+ → 0.70x
估價下限 = 底價/張 × 數量 × 數量折扣 × 0.9
估價上限 = 底價/張 × 數量 × 數量折扣 × 1.1
```

材質底價表（NT$/張，基準 5×5cm）：
- 防水貼紙：0.8
- 透明貼紙：0.9
- 燙金貼紙：2.5
- 反光貼紙：1.8
- 鐳射貼紙：2.0
- 其他：1.0

### 自然語言助手透過 Next.js API Route 呼叫 Claude

**決定**：新增 `app/src/app/api/quote-assistant/route.ts`，前端 POST 文字，後端呼叫 Claude 並回傳結構化 JSON。

**理由**：API key 必須在伺服器端，不可在 `'use client'` 元件中直接使用 SDK。Next.js App Router 的 Route Handler 在 Node.js 執行，可安全存取 `process.env.ANTHROPIC_API_KEY`。

**Claude prompt 設計**：
```
你是一個台灣貼紙製造廠的詢價助手。
從以下客戶描述中擷取資訊，以 JSON 格式回傳：
{
  "stickerType": "防水貼紙|透明貼紙|燙金貼紙|反光貼紙|鐳射貼紙|其他",
  "width": <數字，公分，無法判斷則 null>,
  "height": <數字，公分，無法判斷則 null>,
  "quantity": <數字，無法判斷則 null>,
  "notes": "<其他補充說明>"
}
只回傳 JSON，不要其他文字。
客戶描述：{userInput}
```

**模型**：`claude-haiku-4-5-20251001`（最快且最便宜，適合簡單解析任務）

### 設計稿分析透過獨立 API Route 呼叫 Claude Vision

**決定**：新增 `app/src/app/api/quote-design-check/route.ts`，接收上傳的影像檔（JPG/PNG/PDF 第一頁轉圖），呼叫 Claude Vision 分析印刷問題。

**理由**：Vision 分析需要圖片 base64 傳送給 Claude API，必須在伺服器端處理（避免前端直接存取 API key）。

**支援格式**：JPG、JPEG、PNG、PDF（取第一頁）。`.ai` / `.eps` 顯示提示「不支援向量格式，請轉存為 PDF 或 JPG」。

**PDF 處理**：Node.js 環境不內建 PDF-to-image 轉換。使用 `pdf2pic` 或直接以 binary 作為 base64 傳給 Claude（Claude 支援 PDF 文件格式）。選擇**直接傳 PDF binary**，省去額外依賴。

**Claude prompt 設計**：
```
這是一張即將送印的設計稿。請分析是否有常見的印刷問題，以 JSON 陣列回傳：
[
  {"level": "error|warning|info", "message": "<繁體中文說明>"}
]
檢查項目：
- 字體大小（小於 6pt 會模糊）
- 顏色模式（RGB vs CMYK，印刷建議 CMYK）
- 細線（小於 0.25pt 可能斷線）
- 出血區（建議 3mm）
- 影像解析度（低於 300dpi 會模糊）
只回傳 JSON 陣列，不要其他文字。若無問題，回傳空陣列 []。
```

**模型**：`claude-haiku-4-5-20251001`（Vision 任務夠用，速度快）

### API Key 透過環境變數管理

**決定**：使用 `ANTHROPIC_API_KEY` 環境變數，存放在 `app/.env.local`（不加入 git）。

**理由**：Next.js 標準做法，`.env.local` 已在 `.gitignore` 中，安全且簡單。

## Risks / Trade-offs

- **AI 解析不準確** → 設計稿分析和文字解析都可能有誤判。前端顯示「AI 分析供參考，請自行確認」免責提示。
- **PDF Vision 限制** → Claude 可接受 PDF，但複雜向量 PDF 的識別效果不確定。加入「無法分析」的 fallback 提示。
- **估價誤差** → 公式估價可能與實際報價差距大。UI 明確標示「參考區間，以業務正式報價為準」，並限制顯示整數千元。
- **`@anthropic-ai/sdk` 安裝** → 需要 `npm install @anthropic-ai/sdk`，是唯一新增的 npm 依賴。
