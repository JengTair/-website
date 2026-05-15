## Requirements

### Requirement: Customer confirms or declines the received quote

The Step 02 form SHALL collect:
- 詢價單號（required, text — pre-filled if passed via `quoteRef` prop）
- 聯絡 Email（required, type=email）
- 報價決定（required, radio: "接受報價，準備下單" / "需要再討論"）
- 付款方式偏好（optional, select: 銀行匯款 / 信用卡 / 其他 — only shown when decision = "接受報價，準備下單"）
- 收件地址（required, text）
- 特殊配送需求（optional, text）
- 疑問或備註（optional, textarea）

#### Scenario: Quote reference is pre-filled from Step 01

- **WHEN** the form is rendered with a non-empty `quoteRef` prop
- **THEN** an info banner displays the quote reference and the 詢價單號 input is pre-filled with that value

#### Scenario: Payment method field appears conditionally

- **WHEN** the customer selects "接受報價，準備下單"
- **THEN** the 付款方式偏好 select field appears below the decision radio buttons

- **WHEN** the customer selects "需要再討論"
- **THEN** the 付款方式偏好 field is not shown

#### Scenario: Customer submits the confirmation

- **WHEN** all required fields are filled and the form is submitted
- **THEN** the form transitions to a success state showing a confirmation message and an Email notice: "打樣稿完成後，業務將寄送 Email 通知您，並附上直接進入 Step 03 確認打樣的連結。"
