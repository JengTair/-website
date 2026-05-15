## Requirements

### Requirement: Quote page displays all 5 steps in an alternating layout

The `/quote` page (`/quote/page.tsx`) SHALL display 5 production steps in a vertically stacked, alternating left-right card layout on desktop, with a continuous amber vertical center line connecting them. On mobile, steps stack vertically without the center line.

Each step card includes: step number badge, icon, title, description, bullet-point detail list, and an action button that opens the corresponding step form in a modal.

Step definitions:
- Step 01 填寫需求 — button: 開始詢價
- Step 02 報價確認 — button: 確認報價
- Step 03 設計打樣 — button: 確認打樣
- Step 04 生產製造 — button: 查詢進度
- Step 05 出貨交付 — button: 確認收貨

#### Scenario: Step modal opens on button click

- **WHEN** the user clicks any step's action button
- **THEN** a modal opens displaying the corresponding step form (Step01Form through Step05Form)

#### Scenario: Step 02 modal pre-fills quote reference from Step 01

- **WHEN** the user completed Step 01 in the same session and then opens Step 02
- **THEN** the quote reference number generated in Step 01 is pre-filled in the Step 02 form's quote ref field

### Requirement: Email bridge notices appear between steps

Two Email bridge notice boxes (blue info style) SHALL appear between the step cards to explain the email-driven handoffs:

- Between Step 01 and Step 02: "送出 Step 01 後，系統將自動寄出確認信，內含詢價單號與一鍵前往 Step 02 的連結，收到業務報價後點擊即可直接銜接。"
- Between Step 02 and Step 03: "確認報價後，設計團隊開始製作打樣稿。完成後業務將以 Email 通知您，並附上直接進入 Step 03 的確認連結。"

### Requirement: FAQ section answers common pre-sales questions

A FAQ section SHALL appear below the step flow with 4 questions in a 2-column grid (1 column on mobile):

1. 最低訂購數量是多少？ → 依產品類型，約 500～1,000 張起
2. 交貨期需要多久？ → 一般約 15～25 個工作天，急單可加急
3. 可以提供樣品嗎？ → 現有材質樣品可提供；客製打樣收費，正式下單後可折抵
4. 支援哪些設計格式？ → AI、EPS、PDF 向量格式，解析度需 300dpi 以上

### Requirement: CTA section encourages contact

An amber CTA section at the bottom of the page SHALL display a headline, subtext, and a mailto link button using the company's contact email from `homepage.json`.
