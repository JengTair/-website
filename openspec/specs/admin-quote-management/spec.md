## Requirements

### Requirement: Admin can view all quote requests with status

The `/admin/quotes` page SHALL display all quote requests in a table with columns: 詢價單號、公司（＋Email）、產品（類型＋尺寸）、數量、建立日期、狀態. Status badges are: 待報價（amber）、已報價（blue）、已確認（green）、已拒絕（gray）. A status count summary is shown in the page header.

#### Scenario: Quote list is visible on page load

- **WHEN** the admin navigates to `/admin/quotes`
- **THEN** all quote requests are listed in the table, sorted by most recent

### Requirement: Admin can send a formal quote email to a pending inquiry

For quotes with status `pending`, the admin SHALL see a "發送報價" button. Clicking it opens a two-step modal: (1) fill in unit price, mold fee, lead time, payment terms, and notes; (2) preview the generated email; (3) confirm send.

#### Scenario: Admin fills quote form and previews the email

- **WHEN** the admin fills in unit price (required) and lead time (required) and clicks "預覽 Email →"
- **THEN** a rendered email preview is shown with all filled-in fields, the computed total (unit price × quantity + mold fee), and a CTA button "確認報價，前往 Step 02"

#### Scenario: Admin confirms sending the quote

- **WHEN** the admin clicks "確認發送" in the preview step
- **THEN** the modal shows a success state, closes after ~1.4 seconds, and the quote's status updates to `quoted` in the list

#### Scenario: Required fields prevent submission

- **WHEN** unit price or lead time is empty and the admin attempts to proceed
- **THEN** the browser's native form validation prevents navigation to the preview step

### Requirement: Quote email content is accurate

The generated quote email SHALL include: inquiry number, product details, quantity, unit price, mold fee (if any), total amount (unit price × quantity + mold fee), payment terms, lead time, and an optional notes section. The CTA button in the email reads "確認報價，前往 Step 02".
