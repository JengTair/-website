## Requirements

### Requirement: Admin area is accessible only after login

The `/admin/login` page SHALL present a username and password form. Upon submission, the system SHALL store an authentication token in `sessionStorage` and redirect to `/admin/dashboard`. The `/admin` root SHALL redirect to `/admin/dashboard`.

#### Scenario: Admin submits the login form

- **WHEN** the admin enters any non-empty account and password and submits
- **THEN** the system sets `sessionStorage['admin-auth'] = 'true'` and navigates to `/admin/dashboard`

#### Scenario: Login page is clearly identified as demo

- **WHEN** the admin views the login page
- **THEN** a note is displayed stating "展示版 — 任意帳號密碼皆可登入"

### Requirement: Admin layout provides persistent navigation

The admin area SHALL use a shared layout (`/admin/layout.tsx`) that renders a sidebar or navigation with links to: Dashboard, 詢價管理, 訂單管理, 客戶管理.

#### Scenario: Navigation is visible on all admin pages

- **WHEN** the admin is on any `/admin/*` page
- **THEN** the navigation menu is visible and the current section is highlighted
