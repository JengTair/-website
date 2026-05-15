## Requirements

### Requirement: Dashboard displays key operational metrics

The `/admin/dashboard` page SHALL show four summary stat cards at the top: 待報價（pending quotes）、已報價（quoted）、生產中訂單（orders at Step 04）、待出貨（orders at Step 05）.

#### Scenario: Stat counts reflect current data

- **WHEN** the admin views the dashboard
- **THEN** each stat card shows a numeric count derived from the live quote and order data, with distinct background colors per category (amber / blue / purple / green)

### Requirement: Dashboard shows recent quotes and in-progress orders

The dashboard SHALL display two side-by-side summary lists: "最新詢價" (up to 4 most recent quote requests) and "進行中訂單" (all active orders). Each item shows company name, record ID, product summary, and status badge.

#### Scenario: Summary lists link to full management pages

- **WHEN** the admin clicks "查看全部" on either summary list
- **THEN** the system navigates to `/admin/quotes` or `/admin/orders` respectively
