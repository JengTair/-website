## Requirements

### Requirement: Customer can query shipping status by order number

The Step 05 inquiry form SHALL provide a single order number input field. On submission, the system SHALL look up the order and display a shipping status view. A loading state is shown during the lookup (~800ms simulated delay in demo).

#### Scenario: Customer enters a valid order number

- **WHEN** the customer enters a non-empty order number and submits
- **THEN** the form transitions to the shipping status view showing: order number, product summary, current status badge ("運送中"), logistics details panel, and a 4-stage shipping timeline

#### Scenario: Customer enters an empty order number

- **WHEN** the customer submits the form with an empty field
- **THEN** native form validation prevents submission

#### Scenario: Order number is not found

- **WHEN** the entered order number does not match any record
- **THEN** an inline error message "找不到此訂單編號，請確認後再試。" is displayed

### Requirement: Shipping status displays carrier info and 4-stage timeline

The logistics details panel SHALL show: 物流商（carrier name）、追蹤號碼（tracking number, monospace）、預計到貨（estimated delivery date）.

The shipping timeline SHALL show 4 stages in order: 備貨完成 → 已交付物流 → 運送中 → 已送達.

Each stage is represented by a numbered circle:
- Completed stages: filled amber circle with checkmark, stage name with strikethrough
- Active stage: blue-outlined circle, stage name bold, "進行中" label on the right
- Pending stages: gray circle, gray stage name

A "查詢其他訂單" button resets the form.

> **Note:** The current implementation is a demo with mock data. The copy reads "目前為展示版，後端串接後將顯示即時狀態".
