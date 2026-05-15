## Requirements

### Requirement: Admin can view the full customer directory

The `/admin/customers` page SHALL display all customers in a table with columns: 公司（＋客戶編號）、產業、聯絡人 Email、詢價次數、訂單次數、累積金額、最後往來日期、狀態. The page header shows total customer count and total cumulative amount. Customer status is either 往來中（green）or 沉睡（gray）.

#### Scenario: Customer list is visible on page load

- **WHEN** the admin navigates to `/admin/customers`
- **THEN** all customers are displayed in the table with accurate aggregated metrics

### Requirement: Admin can search customers

A search field at the top of the page SHALL filter the customer list in real time by company name, email, or industry keyword.

#### Scenario: Search filters the table

- **WHEN** the admin types in the search field
- **THEN** only customers whose company name, email, or industry contains the search text are shown; if no results, the table displays "沒有符合的客戶"

### Requirement: Admin can view customer detail

Each customer row has a "查看" button. Clicking it opens a detail modal showing: contact info (email, phone, address), business metrics (詢價次數、成交訂單、累積金額), and two action buttons: "發送 Email" (opens `mailto:` link) and "查看訂單紀錄" (placeholder).

#### Scenario: Customer detail modal shows correct data

- **WHEN** the admin clicks "查看" for a customer
- **THEN** the modal shows the customer's full contact information and their aggregated business metrics; cumulative amounts ≥ NT$1,000 are displayed in shorthand (e.g., "48K")
