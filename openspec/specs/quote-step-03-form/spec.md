## Requirements

### Requirement: Customer reviews the proof and submits approval or revision request

The Step 03 form SHALL collect:
- 聯絡 Email（required, type=email）
- 打樣結果（required, radio: "通過，可以進入生產" / "需要修改"）
- 修改說明（required when result = "需要修改", textarea）
- 參考圖（optional when result = "需要修改", file upload: .jpg / .jpeg / .png / .pdf）

#### Scenario: Revision fields appear only when "需要修改" is selected

- **WHEN** the customer selects "需要修改"
- **THEN** a required 修改說明 textarea and an optional 參考圖 file upload appear below the radio buttons

- **WHEN** the customer selects "通過，可以進入生產"
- **THEN** the revision fields are not shown

#### Scenario: Customer submits the form

- **WHEN** all required fields are filled and the form is submitted
- **THEN** the form transitions to a success state with the message "已收到您的打樣確認，設計團隊將進行後續處理。"

#### Scenario: Revision description is required when requesting changes

- **WHEN** the customer selects "需要修改" and attempts to submit without filling 修改說明
- **THEN** the browser's native form validation prevents submission
