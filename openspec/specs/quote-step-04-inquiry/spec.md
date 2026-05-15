## Requirements

### Requirement: Customer can query production progress by order number

The Step 04 inquiry form SHALL provide a single order number input field. On submission, the system SHALL look up the order and display a detailed production progress view. A loading state is shown during the lookup (~800ms simulated delay in the current demo implementation).

#### Scenario: Customer enters a valid order number

- **WHEN** the customer enters a non-empty order number and submits
- **THEN** the form transitions to the production progress view showing: order number, product summary, current status badge ("生產中"), a 5-stage production timeline, and the estimated shipping date

#### Scenario: Customer enters an empty order number

- **WHEN** the customer submits the form with an empty field
- **THEN** native form validation prevents submission

#### Scenario: Order number is not found

- **WHEN** the entered order number does not match any record (empty string in demo)
- **THEN** an inline error message "找不到此訂單編號，請確認後再試。" is displayed

### Requirement: Production progress displays 5 sub-stages

The production timeline SHALL show 5 sub-stages in order: 原料備料 → 印刷製程 → 裁切加工 → 品質抽檢 → 準備出貨.

Each stage is represented by a numbered circle:
- Completed stages: filled amber circle with a checkmark, stage name with strikethrough
- Active stage: amber-outlined circle, stage name bold, "進行中" label on the right
- Pending stages: gray circle, gray stage name

An estimated shipping date is displayed below the timeline. A "查詢其他訂單" button resets the form.

> **Note:** The current implementation is a demo with mock data. The copy reads "目前為展示版，後端串接後將顯示即時狀態".
