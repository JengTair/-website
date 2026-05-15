## Requirements

### Requirement: Customer submits a quote inquiry with product details

The Step 01 form SHALL collect the following fields:
- 公司名稱（required）
- 聯絡 Email（required, type=email）
- 貼紙類型（required, select: 防水貼紙 / 透明貼紙 / 燙金貼紙 / 反光貼紙 / 鐳射貼紙 / 其他）
- 尺寸（optional, text, e.g. "5×5 cm"）
- 數量（required, number, min 1）
- 設計稿（optional, file upload: .ai / .pdf / .jpg / .jpeg / .png / .eps）
- 備註（optional, textarea）

On submit, the form SHALL generate a quote reference number and display the success state.

#### Scenario: Customer submits a valid form

- **WHEN** the customer fills all required fields and submits
- **THEN** a quote reference number is generated client-side in the format `ZT-YYYYMMDD-XXXX` (where XXXX is a random 4-digit number), the form transitions to a success state, and `onSuccess(quoteRef)` is called to pass the reference to the parent

#### Scenario: Required field is missing

- **WHEN** the customer attempts to submit without filling a required field
- **THEN** the browser's native form validation prevents submission

### Requirement: Success state displays the quote reference and next-step option

After successful submission, the form SHALL display:
- A confirmation message: "已收到您的詢價需求"
- A subtext: "我們將於 1 個工作天內以 Email 回覆報價"
- An amber box showing the generated quote reference number with a copy-to-clipboard button
- A note: "收到業務報價後，請憑此單號進行下一步"
- A "前往 Step 02 確認報價" button (only rendered when `onGoToStep02` prop is provided)

#### Scenario: Customer copies the quote reference

- **WHEN** the customer clicks the copy icon next to the quote reference
- **THEN** the reference is written to the clipboard and the icon temporarily changes to a checkmark for ~2 seconds

#### Scenario: Customer navigates directly to Step 02

- **WHEN** the customer clicks "前往 Step 02 確認報價"
- **THEN** `onGoToStep02()` is called and the Step 02 modal opens with the quote reference pre-filled
