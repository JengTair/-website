
# 正台國際官方網站

**正台國際有限公司（Jeng Tair International）** 官網前端專案。  
46 年貼紙設計製造領導者，擁有三麗鷗、蠟筆小新等國際 IP 授權。

## 線上網址

| 環境 | URL |
|------|-----|
| Production (Vercel) | https://preview-eight-liard.vercel.app |
| GitHub | https://github.com/Temple-YHChen/- |

## 技術棧

| 項目 | 版本 |
|------|------|
| Next.js | 16.2.4 (App Router) |
| React | 19.x |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Anthropic Claude SDK | 0.95.x |

## 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（http://localhost:3000）
npm run dev

# 建構生產版本
npm run build
npm run start

# Lint 檢查
npm run lint
```

## 專案結構

```
src/
├── app/                        # Next.js App Router 頁面
│   ├── page.tsx                # 首頁
│   ├── layout.tsx              # 根布局
│   ├── globals.css             # 全局樣式
│   ├── about/                  # 關於我們
│   ├── contact/                # 聯絡我們
│   ├── plan/                   # 方案介紹
│   ├── quote/                  # 報價流程
│   ├── order/track/            # 訂單追蹤
│   ├── admin/                  # 後台管理（需登入）
│   └── api/                    # API Routes
│       ├── quote-assistant/    # AI 報價助理
│       └── quote-design-check/ # AI 設計稿審查
├── components/                 # 共用元件
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Capabilities.tsx
│   ├── ContactSection.tsx
│   ├── Portfolio.tsx
│   ├── ProductCategories.tsx
│   ├── ProductionProcess.tsx
│   ├── OEMService.tsx
│   ├── WhyUs.tsx
│   ├── HomeCTA.tsx
│   ├── HomeFooter.tsx
│   ├── QuoteCTA.tsx
│   ├── QuoteForm.tsx
│   ├── QuoteSteps.tsx
│   ├── StepForms.tsx
│   └── StepModal.tsx
└── data/
    ├── homepage.json           # 首頁內容設定
    └── admin-mock.ts           # 後台測試資料
```

## 主要功能

- **首頁**：品牌展示、核心產品、製程介紹、作品集
- **報價流程**：5 步驟互動式報價表單，含 AI 助理
- **AI 功能**：設計稿智能審查、即時報價估算（Anthropic Claude）
- **後台管理**：訂單、報價、客戶管理 Dashboard
- **訂單追蹤**：客戶自助查詢訂單狀態

## 版本說明

| 資料夾 | 說明 | 狀態 |
|--------|------|------|
| `versions/N1/preview/` | **目前部署版本**，RWD 完整，已上 Vercel | ✅ 線上 |
| `app/` | 開發中版本，含 AI 報價功能 | 🚧 開發中 |
| `app-v2/` | 備用分支 | — |

## 相關文件

- [DEVELOPMENT.md](DEVELOPMENT.md) — 本地開發指南
- [DEPLOYMENT.md](DEPLOYMENT.md) — 部署說明
- [CONTENT_GUIDE.md](CONTENT_GUIDE.md) — 內容管理指南
- [OPTIMIZATION.md](OPTIMIZATION.md) — 效能優化紀錄
- [ROADMAP.md](ROADMAP.md) — 功能規劃路線圖
