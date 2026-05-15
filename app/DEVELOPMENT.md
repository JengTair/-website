# 正台國際首頁 - 本地開發指南

## 環境要求

- Node.js 18.0.0 或更高版本
- npm 或 yarn

## 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發服務器

```bash
npm run dev
```

開發服務器將在 `http://localhost:3000` 啟動，並在您編輯文件時自動重新加載。

### 建構生產版本

```bash
npm run build
npm run start
```

## 項目結構

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局和全局設置
│   ├── page.tsx           # 首頁組件
│   ├── globals.css        # 全局樣式
│   └── ...
├── components/            # React 組件
│   ├── Hero.tsx           # Hero 區塊組件
│   ├── Capabilities.tsx   # 能力展示組件
│   ├── Portfolio.tsx      # 案例展示組件
│   └── Navigation.tsx     # 導航組件
├── data/                  # 靜態數據
│   └── homepage.json      # 首頁內容配置
└── styles/                # 樣式相關文件
```

## 內容管理

### 編輯首頁內容

所有首頁內容位於 `src/data/homepage.json`。編輯此文件來更新：

- **Hero Section**: 公司標題、副標題、描述和背景圖片
- **Capabilities**: 5項企業優勢
- **Portfolio**: 3個代表案例
- **Navigation**: 導航菜單項
- **Company Info**: 公司信息（用於 JSON-LD 結構化數據）

### JSON 結構示例

```json
{
  "hero": {
    "title": "正台國際",
    "subtitle": "30年貼紙設計製造領導者",
    "description": "...",
    "backgroundImage": "/images/hero-background.jpg",
    "cta": {
      "primary": { "text": "詢問報價", "href": "/quote" },
      "secondary": { "text": "瞭解更多", "href": "#capabilities" }
    }
  },
  "capabilities": [...],
  "portfolio": [...],
  "navigation": [...],
  "companyInfo": {...}
}
```

## 樣式和設計

項目使用 **Tailwind CSS** 進行樣式設計。所有組件都遵循 mobile-first 響應式設計原則。

### 顏色方案

- **主色**: Amber (#F59E0B)
- **背景**: White (#FFFFFF), Gray-900 (#111827)
- **文字**: Gray-900 (#111827), Gray-600 (#4B5563)

### 響應式斷點

- Mobile: 375px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px+

## SEO 優化

### Meta Tags

所有 Meta 標籤和 Open Graph 標籤配置在 `src/app/page.tsx` 中。

### 結構化數據

JSON-LD 組織結構化數據自動在 `src/app/page.tsx` 中生成。

### 語言

網站設置為繁體中文 (zh-TW)，具有適當的 HTML lang 屬性。

## 性能優化

### 圖片優化

使用 Next.js 內置的 `<Image>` 組件自動優化圖片（當實現時）。

### 代碼分割

Next.js 自動進行代碼分割，確保只加載必要的 JavaScript。

### CSS 優化

Tailwind CSS 在生產構建中自動清除未使用的樣式。

## 無障礙性 (Accessibility)

- 使用語義 HTML 標籤 (`<section>`, `<article>`, `<nav>`)
- 為圖片添加 `alt` 文本
- 確保足夠的色彩對比度（WCAG AA 標準）
- 支持鍵盤導航

## 構建和部署

### 驗證構建

```bash
npm run build
```

### 檢查類型

```bash
npx tsc --noEmit
```

### 運行 ESLint

```bash
npm run lint
```

## 常見任務

### 添加新頁面

1. 在 `src/app` 中創建新文件夾（例如 `/about`)
2. 添加 `page.tsx` 文件
3. 配置 Metadata

示例：
```typescript
// src/app/about/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '關於我們 - 正台國際',
};

export default function About() {
  return <div>About page content</div>;
}
```

### 更新導航

編輯 `src/data/homepage.json` 中的 `navigation` 陣列以添加新的導航項。

### 添加新組件

1. 在 `src/components` 中創建新的 `.tsx` 文件
2. 導出組件
3. 在需要的地方導入並使用

## 調試

### 開發工具

Next.js 提供了內置的開發工具。在 `http://localhost:3000` 上打開開發者工具（F12）。

### 日誌

使用 `console.log()` 進行調試，日誌將在終端中出現。

## 環境變量

`.env.local` 文件包含環境特定的配置：

```env
NEXT_PUBLIC_SITE_URL=http://www.smilekid.com
NEXT_PUBLIC_SITE_NAME=正台國際
```

`NEXT_PUBLIC_` 前綴使變量在瀏覽器中可用。

## 獲取幫助

有問題？檢查：

1. Next.js 文檔: https://nextjs.org/docs
2. Tailwind CSS 文檔: https://tailwindcss.com/docs
3. 終端錯誤消息

## 未來改進

- [ ] 添加產品頁面
- [ ] 集成在線報價表單
- [ ] 添加聯絡表單
- [ ] 實現 CMS 集成（Sanity, Strapi 等）
- [ ] 多語言支援
- [ ] 暗黑模式支援
