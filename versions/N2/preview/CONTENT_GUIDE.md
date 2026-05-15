# 首頁內容編輯指南

## 概述

所有首頁內容集中存儲在一個 JSON 文件中，方便編輯和維護。本指南說明如何編輯各個部分的內容。

## 內容位置

**文件**: `src/data/homepage.json`

## 各部分內容說明

### 1. Hero 區塊 (Hero Section)

首頁最頂部的大型視覺區塊。

```json
"hero": {
  "title": "正台國際",                     // 主標題
  "subtitle": "30年貼紙設計製造領導者",    // 副標題
  "description": "...",                    // 描述文字
  "backgroundImage": "/images/hero-background.jpg",  // 背景圖片路徑
  "cta": {
    "primary": {
      "text": "詢問報價",    // 主按鈕文字
      "href": "/quote"     // 主按鈕鏈接
    },
    "secondary": {
      "text": "瞭解更多",    // 次按鈕文字
      "href": "#capabilities"  // 次按鈕鏈接
    }
  }
}
```

**編輯提示:**
- `title` 和 `subtitle` 應該簡潔有力
- `description` 應該清楚說明公司的核心價值
- 背景圖片應該是高質量的，建議尺寸 1920x1080px 或更大
- 按鈕文字應該鼓勵用戶行動

### 2. 企業優勢 (Capabilities)

展示 5 項核心企業優勢。

```json
"capabilities": [
  {
    "icon": "certificate",      // 圖標名稱（see icon map below）
    "title": "SGS認證",          // 優勢標題
    "description": "符合國際認證標準，保證產品品質"  // 優勢描述
  },
  // ... 更多優勢
]
```

**可用圖標:**
- `certificate` - ✓
- `leaf` - 🌱
- `customize` - ⚙️
- `truck` - 🚚
- `expertise` - 💡

**編輯提示:**
- 每個優勢應該有一個清晰的標題
- 描述應該簡短（1-2 句話），說明這個優勢的好處
- 最多 5 項，太多會顯得雜亂
- 優勢順序應該按重要性或邏輯順序排列

### 3. 代表作品 (Portfolio)

展示 2-3 個代表案例。

```json
"portfolio": [
  {
    "title": "迪士尼授權產品",           // 案例標題
    "description": "多年合作迪士尼授權角色貼紙，品質卓越",  // 案例描述
    "image": "/images/portfolio-disney.jpg"  // 案例圖片
  },
  // ... 更多案例
]
```

**編輯提示:**
- `title` 應該簡潔描述案例
- `description` 應該說明合作的亮點或成果
- 圖片應該是高質量的產品照片或案例照片
- 建議 3 張圖片，太多太少都不太平衡

### 4. 導航菜單 (Navigation)

頁面頂部的導航菜單。

```json
"navigation": [
  {
    "label": "產品",    // 菜單標籤
    "href": "/products"  // 鏈接目標
  },
  // ... 更多菜單項
]
```

**編輯提示:**
- 標籤應該簡短清晰
- 按邏輯順序排列（通常是：產品 → 關於 → 聯絡）
- 不要超過 5-6 個菜單項，否則移動端會很擁擠

### 5. 公司信息 (Company Info)

用於 SEO 和結構化數據的公司信息。

```json
"companyInfo": {
  "name": "正台國際有限公司",              // 中文公司名
  "name_en": "Jeng Tair International Limited",  // 英文公司名
  "founded": 1993,                         // 創立年份
  "description": "30年貼紙設計製造領導者...",  // 公司描述
  "location": "台灣",                      // 位置
  "website": "http://www.smilekid.com",   // 網站URL
  "email": "info@smilekid.com"            // 聯絡郵箱
}
```

**編輯提示:**
- 這些信息會出現在 JSON-LD 結構化數據中，幫助搜索引擎理解
- 確保 `website` 和 `email` 是最新的
- `description` 應該準確反映公司業務

## 圖片指南

### 推薦圖片

1. **Hero 背景圖** (`hero.backgroundImage`)
   - 尺寸: 1920x1080px 或更大
   - 格式: JPG（考慮使用 WebP）
   - 大小: 在 1-2MB 以內
   - 內容: 製造、貼紙產品或抽象設計

2. **Portfolio 圖片** (`portfolio[].image`)
   - 尺寸: 600x400px - 800x600px
   - 格式: JPG 或 PNG
   - 大小: 在 500KB 以內
   - 內容: 產品照片或案例成果

### 上傳圖片

1. 將圖片放在 `public/images/` 目錄
2. 在 JSON 中使用相對路徑，例如 `/images/my-image.jpg`
3. 確保文件名沒有空格，使用連字符分隔（例如 `hero-background.jpg`）

## 編輯工作流

1. **打開文件**: 用文本編輯器打開 `src/data/homepage.json`
2. **做出修改**: 編輯相應的 JSON 字段
3. **測試**: 如果開發服務器在運行，頁面會自動更新
4. **驗證**: 確保 JSON 語法正確（沒有缺少逗號或引號）
5. **保存**: 保存文件

## JSON 語法提示

### 正確的格式

```json
{
  "hero": {
    "title": "正台國際",
    "subtitle": "30年領導者"
  }
}
```

### 常見錯誤

❌ **缺少逗號**
```json
{
  "title": "正台國際"
  "subtitle": "30年領導者"  // 前面缺少逗號
}
```

✓ **正確**
```json
{
  "title": "正台國際",
  "subtitle": "30年領導者"  // 正確有逗號
}
```

❌ **尾部逗號**
```json
{
  "title": "正台國際",
  "subtitle": "30年領導者",  // 最後一項不應該有逗號
}
```

## 驗證 JSON

遇到語法錯誤時，可以使用在線工具驗證：
- https://jsonlint.com
- https://www.json.net

## 本地化建議

如果將來需要多語言支援，建議結構如下：

```json
{
  "hero": {
    "title_zh": "正台國際",
    "title_en": "Jeng Tair International",
    "subtitle_zh": "30年貼紙設計製造領導者",
    "subtitle_en": "30 Years of Sticker Design & Manufacturing"
  }
}
```

## 緩存和更新

編輯內容後，如果在瀏覽器中看不到更新：

1. **開發環境**: Next.js 通常會自動重新加載，但也可以刷新瀏覽器
2. **生產環境**: 需要重新構建並重新部署網站

## 支援

有問題？檢查：
- `DEVELOPMENT.md` - 本地開發指南
- 終端的構建或開發服務器輸出
- JSON 格式是否正確
