## Summary

正台國際有限公司官網全面視覺重設計，以「專業企業形象」為核心，強調 IP 授權商品（蠟筆小新、三麗鷗）、專業貼紙製造、客製化軟包裝三大業務。

## Motivation

現有網站採用綠色/橄欖色系（白瓷簡約風格），未能充分突顯正台做為 IP 授權商品代理與客製包裝專家的核心競爭力。客戶首次造訪時無法快速建立「這家廠商很可靠」的印象，且缺乏聯絡表單與「為什麼選擇我們」等對 B2B 採購商重要的內容板塊。

## Proposed Solution

重新定位色彩系統：白色/淺灰底色 + 深藍企業主色（#1E3A5F）+ 鋼銀輔助色。調整頁面結構，新增 WhyUs 區塊（3 個圖示訴求）與 Contact 聯絡區塊，更新所有文案以強化 IP 授權與一站式服務價值。

### 頁面結構

1. **Hero** — 大標語、副標、兩個 CTA 按鈕
2. **Products & Services** (重用 Capabilities 元件) — 三大業務：IP授權商品、貼紙製造、客製化軟包裝
3. **Portfolio** — 蠟筆小新、三麗鷗、客製包裝實績
4. **Why Us** (新) — 三個圖示：專業技術・高品質・高效交貨
5. **Contact** (新) — 聯絡表單 + 公司地址/電話/Email
6. **Footer** — 更新公司資訊

### 色彩規格

| Token | Value | 用途 |
|-------|-------|------|
| `--navy` | `#1E3A5F` | 企業主色、標題、CTA |
| `--navy-dark` | `#152D4A` | hover、深色區塊 |
| `--silver` | `#6B7A8D` | 次要文字、圖示 |
| `--bg-white` | `#FFFFFF` | 主要背景 |
| `--bg-light` | `#F7F8FA` | 交替區塊背景 |
| `--border` | `#E2E5EA` | 分隔線 |

## Non-Goals

- 產品詳情頁、購物車、付款功能
- PDF 型錄實際上傳（僅放置下載按鈕入口）
- 多語言（繁體中文為主）
- 複雜動畫效果

## Impact

- Affected specs: `homepage-hero`, `homepage-capabilities`, `homepage-portfolio`, `homepage-navigation`
- Affected code:
  - `app/src/app/globals.css`
  - `app/src/data/homepage.json`
  - `app/src/components/Hero.tsx`
  - `app/src/components/Capabilities.tsx`
  - `app/src/components/Portfolio.tsx`
  - `app/src/components/HomeCTA.tsx`
  - `app/src/components/HomeFooter.tsx`
  - `app/src/components/WhyUs.tsx` (新建)
  - `app/src/components/ContactSection.tsx` (新建)
  - `app/src/app/page.tsx`
