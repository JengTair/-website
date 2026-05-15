## Requirements

### Requirement: Admin can view all active orders grouped by production step

The `/admin/orders` page SHALL display orders grouped into sections by step (Step 02–05). Each section header shows the step number, step name, and count. Within each section, orders are shown in a table with columns: 訂單編號、公司（＋Email）、產品、預計出貨、狀態、操作.

#### Scenario: Orders are grouped by step

- **WHEN** the admin views the orders page
- **THEN** each step that has at least one order renders as a labeled section; steps with no orders are hidden

#### Scenario: Status badge reflects step status

- **WHEN** an order has `stepStatus = 'in_progress'`
- **THEN** the badge displays "進行中" in blue

- **WHEN** an order has `stepStatus = 'waiting_customer'`
- **THEN** the badge displays "待客戶確認" in amber

- **WHEN** an order has `stepStatus = 'completed'`
- **THEN** the badge displays "已完成" in green

### Requirement: Admin can search and filter orders

The orders page SHALL provide: a text search field (filters by order ID or company name), step filter buttons (全部 / Step 02–05), and a status dropdown (所有狀態 / 進行中 / 待客戶確認 / 已完成). An active filter indicator shows when filters are applied, with a "清除篩選" button.

#### Scenario: Filtering shows only matching orders

- **WHEN** the admin applies one or more filters
- **THEN** only orders matching all active filter criteria are displayed; the header shows "顯示 X / Y 筆"

#### Scenario: No results state

- **WHEN** no orders match the current filters
- **THEN** the page displays "無符合條件的訂單"

### Requirement: Admin can export filtered orders as CSV

The orders page SHALL provide an "匯出 CSV" button that downloads the currently filtered order list as a UTF-8 BOM CSV file with columns: 訂單編號、公司、Email、產品、數量、步驟、狀態、建立日期、預計出貨、地址.

### Requirement: Admin can upload a design proof for Step 03 orders

For orders at Step 03 with `stepStatus = 'in_progress'`, an "上傳打樣稿" button is shown. Clicking it opens a modal where the admin attaches a file (PDF / AI / JPG / JPEG / PNG, required), writes a message to the customer, and sets a confirmation deadline. After previewing the generated email, the admin confirms sending.

#### Scenario: Admin uploads proof and sends the email

- **WHEN** the admin attaches a file, optionally fills message and deadline, and confirms send
- **THEN** the modal shows a success state and the order's `stepStatus` updates to `waiting_customer`

#### Scenario: Proof email preview shows correct content

- **WHEN** the admin reaches the email preview step
- **THEN** the preview shows: customer's email as recipient, order ID in the subject line, attached file name, confirmation deadline (if set), and two CTA buttons: "通過打樣，前往 Step 04" and "需要修改"

### Requirement: Admin can resend a waiting-customer notification

For any order with `stepStatus = 'waiting_customer'`, a "重發通知" button is shown. Clicking it opens a confirmation modal that displays the customer's email and sends a reminder.

#### Scenario: Admin confirms resending the notification

- **WHEN** the admin clicks "確認重發"
- **THEN** the modal shows a "通知已重新發送" success state

### Requirement: Admin can update progress for non-proof steps

For orders at Steps 02, 04, or 05 with `stepStatus = 'in_progress'`, an "更新進度" button is shown (currently a placeholder; no modal action implemented).
