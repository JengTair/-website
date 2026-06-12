# 正台國際官方網站 — N1 版本

**正台國際有限公司（Jeng Tair International）** 官網 N1 設計版本。  
目前線上版本，已部署至 Vercel。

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

## 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（http://localhost:3000）
npm run dev

# 建構生產版本
npm run build
npm run start
```

## 部署（Vercel）

```bash
# 部署至 Production
vercel --prod
```

## 頁面路由

| 路徑 | 說明 |
|------|------|
| `/` | 首頁 |
| `/about` | 關於我們 |
| `/contact` | 聯絡我們 |
| `/quote` | 報價流程 |
| `/plan` | 方案介紹 |
| `/order` | 訂單追蹤 |
| `/admin` | 後台管理 |
| `/products/ip-licensing` | IP 授權商品 |

## 元件結構

```
src/components/
├── Navigation.tsx        # 頂部導覽列（手機版漢堡選單）
├── Hero.tsx              # 首頁主視覺 + 核心產品卡片 + 數據統計
├── Capabilities.tsx      # 公司介紹 + 能力卡片
├── Portfolio.tsx         # 合作案例作品集
├── ProductionProcess.tsx # 製程介紹
├── OEMService.tsx        # OEM 服務說明
├── WhyUs.tsx             # 為什麼選擇我們
├── HomeCTA.tsx           # 首頁行動呼籲
├── HomeFooter.tsx        # 頁尾
├── ContactSection.tsx    # 聯絡表單
└── QuoteForm.tsx         # 報價表單
```

## 字體

| 用途 | 字體 | 備註 |
|------|------|------|
| 標題（h1–h6） | Hina Mincho | 纖細明體，雜誌感 |
| 內文 / UI | Noto Sans TC | 清晰易讀 |

## 色彩系統

| 變數 | 色碼 | 用途 |
|------|------|------|
| BLUE | `#7DAACB` | 主色、強調 |
| BLUE_D | `#5B8EAF` | 深藍、hover |
| SAND | `#E8DBB3` | 副色、標題點綴 |
| CREAM | `#FFFDEB` | 淺色背景 |
| RED | `#CE2626` | 警示、強調 |
| ACCENT | `#C87B61` | IP 頁主色 |
| G900 | `#1A1A1A` | 主要文字 |
| G500 | `#737373` | 次要文字 |

## RWD 斷點

- 桌面：`min-width: 768px`
- 平板：`max-width: 1023px`
- 手機：`max-width: 767px`（單欄布局）

## IP 授權商品頁

`/products/ip-licensing` 頁面結構：
- Hero（左文右裝飾圖）
- 授權品牌與產品目錄（按品牌分組：三麗鷗 / 蠟筆小新 / 授權周邊）
- 服務特色
- 規格與條件
- CTA

產品圖片存放於 `public/images/ip/ip-1.jpg` ～ `ip-12.jpg`。
