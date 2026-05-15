## Requirements

### Requirement: Customer can look up order status by order ID or email

The `/order/track` page SHALL provide a search form where customers can enter their order ID (e.g., `ZT-20260410-5521`) or contact email to retrieve the current status of their order.

#### Scenario: Customer finds their order

- **WHEN** a customer enters a valid order ID or email and submits the form
- **THEN** the system displays the order card showing: order ID, company name, sticker type, quantity, estimated shipping date, a 5-step progress bar, and a status message

#### Scenario: Order is not found

- **WHEN** the customer enters an ID or email that does not match any order
- **THEN** the system displays a "查無此訂單" message and prompts the customer to verify the input

### Requirement: Order status display shows 5-step production flow

The order status card SHALL visualize the current step in the production flow using a 5-step progress indicator. Steps are: Step 01 填寫需求 → Step 02 報價確認 → Step 03 設計打樣 → Step 04 生產製造 → Step 05 出貨交付.

#### Scenario: Progress bar reflects current step

- **WHEN** an order is at a given step
- **THEN** all steps before the current step appear with a filled amber checkmark, the current step appears highlighted with a ring, and future steps appear in gray

#### Scenario: Status message indicates whether customer action is required

- **WHEN** the order's step status is `waiting_customer`
- **THEN** the status panel displays an amber notice: "正在等待您的確認，請查收 Email 並儘快回覆。"

- **WHEN** the order's step status is `in_progress`
- **THEN** the status panel displays a blue notice: "我們正在積極處理您的訂單，如有疑問請聯絡業務窗口。"

### Requirement: Fallback contact is available

The page SHALL display a support email link (`service@zhengtai.com.tw`) at the bottom for customers who cannot find their order or need additional help.
