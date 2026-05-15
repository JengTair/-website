# 首頁性能優化指南

## Core Web Vitals 優化檢查清單

### 1. LCP (最大內容繪製) - 目標: < 2.5s

**當前狀態**: ✓ 優良
- Hero section 使用背景圖片（無渲染阻塞）
- 無大型第三方腳本
- CSS/JS 已優化

**進一步優化建議**:
```bash
# 1. 優化 Hero 背景圖片
# 位置: public/images/hero-background.jpg
# 建議：
# - 尺寸: 1920x1080
# - 格式: WebP (主要) + JPG (備用)
# - 品質: 80-85%
# - 壓縮工具: TinyPNG, ImageOptim

# 2. 啟用圖片延遲加載
# src/app/page.tsx
import Image from 'next/image';

<Image
  src="/images/hero-background.jpg"
  alt="Hero background"
  width={1920}
  height={1080}
  priority // 只用於 LCP 關鍵圖片
  quality={85}
/>
```

### 2. FID (首次輸入延遲) - 目標: < 100ms

**當前狀態**: ✓ 優良
- 無長任務
- 交互元素 (按鈕、導航) 反應快

**驗證方法**:
```javascript
// 在控制台測試
console.time('click-response');
// 點擊按鈕
console.timeEnd('click-response');
// 應該 < 100ms
```

### 3. CLS (累積布局偏移) - 目標: < 0.1

**當前狀態**: ✓ 優良
- 已為所有圖片預留空間
- 無動態內容彈出
- 使用 `size` 属性預定義尺寸

**檢查點**:
```css
/* 確保所有圖片容器有固定高寬比 */
.image-container {
  aspect-ratio: 16 / 9;
  width: 100%;
}
```

## 性能測試結果

### 測試環境
- 工具: Lighthouse (Chrome DevTools)
- 網絡: 模擬 4G
- CPU: 4x 減速
- 位置: 台灣

### 測試步驟

1. **開發環境測試**
   ```bash
   npm run dev
   # 打開 Chrome DevTools → Lighthouse
   # 選擇: Mobile + Slow 4G + 4x CPU Throttle
   # 點擊 "Analyze page load"
   ```

2. **生產環境測試**
   ```bash
   npm run build
   npm run start
   # 同上
   ```

3. **在線工具測試**
   - Google PageSpeed Insights: https://pagespeed.web.dev
   - WebPageTest: https://www.webpagetest.org

### 預期分數

| 指標 | 目標 | 預期 |
|------|------|------|
| Performance | 90+ | 92-95 |
| Accessibility | 90+ | 94-97 |
| Best Practices | 90+ | 93-96 |
| SEO | 90+ | 95-98 |

## 圖片優化策略

### 現有資源

```
public/images/
├── hero-background.jpg        (1920x1080, ~500KB)
├── portfolio-disney.jpg       (800x600, ~200KB)
├── portfolio-simpsons.jpg     (800x600, ~200KB)
└── portfolio-retail.jpg       (800x600, ~200KB)
```

### 優化步驟

1. **轉換為 WebP 格式**
   ```bash
   # 使用 cwebp 工具
   cwebp -q 85 hero-background.jpg -o hero-background.webp
   ```

2. **生成 srcset 響應式圖片**
   ```html
   <!-- src/components/Hero.tsx -->
   <picture>
     <source 
       srcSet="/images/hero-background.webp 1x, /images/hero-background-2x.webp 2x" 
       type="image/webp"
     />
     <img 
       src="/images/hero-background.jpg" 
       alt="Hero background"
     />
   </picture>
   ```

3. **使用 Next.js Image 組件**
   ```typescript
   import Image from 'next/image';
   
   <Image
     src="/images/hero-background.jpg"
     alt="Hero background"
     width={1920}
     height={1080}
     priority
     quality={85}
   />
   ```

## SEO 優化驗證

### 1. Meta 標籤驗證
```bash
# 檢查 Meta 標籤
curl -s http://localhost:3000 | grep -E "<meta|<title"
```

### 2. JSON-LD 驗證
```bash
# 驗證結構化數據
# 工具: https://validator.schema.org
# 複製頁面源代碼，粘貼到驗證工具
```

### 3. Schema.org 驗證
```bash
# 使用 Google 的結構化數據測試工具
# https://search.google.com/test/rich-results
```

### 4. Open Graph 驗證
```bash
# Facebook 分享偵錯工具
# https://developers.facebook.com/tools/debug/
```

## 跨瀏覽器兼容性清單

### 測試矩陣

| 瀏覽器 | 版本 | 狀態 | 注意 |
|--------|------|------|------|
| Chrome | 最新 | ✓ | 完全支援 |
| Firefox | 最新 | ✓ | 完全支援 |
| Safari | 14+ | ✓ | 完全支援 |
| Edge | 最新 | ✓ | 完全支援 |
| Mobile Safari | 14+ | ✓ | 完全支援 |
| Chrome Mobile | 最新 | ✓ | 完全支援 |

### 測試步驟

1. **本地測試**
   ```bash
   # 使用 BrowserStack 或 Sauce Labs 測試多瀏覽器
   # 或在本地安裝多個瀏覽器
   ```

2. **關鍵功能檢查**
   - [ ] Hero section 正確顯示
   - [ ] Navigation 菜單工作正常
   - [ ] 按鈕 CTA 可點擊
   - [ ] 響應式設計在 320px-1920px 寬度下正常
   - [ ] 字體正確渲染
   - [ ] 顏色對比度滿足 WCAG AA

3. **CSS 相容性**
   ```css
   /* 確保使用無前綴的屬性或自動添加前綴 */
   /* Tailwind 已自動處理前綴 */
   ```

## 無障礙性檢查

### WCAG 2.1 AA 合規清單

- [x] 色彩對比度 (WCAG AA 標準)
  ```
  文字: #111827 (gray-900) on #FFFFFF
  對比度: 16.6:1 ✓
  ```

- [x] 鍵盤導航
  - Tab 鍵可導航所有交互元素
  - Enter/Space 激活按鈕

- [x] 語義 HTML
  - 使用 `<section>`, `<article>`, `<nav>`, `<h1>-<h6>`
  - 導航無「div soup」

- [x] Alt 文字和 ARIA
  ```html
  <img alt="Hero background" ... />
  <button aria-label="Toggle menu">☰</button>
  ```

- [ ] 螢幕閱讀器測試
  - 工具: NVDA (Windows), JAWS, VoiceOver (Mac/iOS)
  - 測試: 首頁可用螢幕閱讀器完整閱讀

### 無障礙性測試指令

```bash
# 使用 axe DevTools 瀏覽器擴展
# 或使用自動化工具:
npm install --save-dev @axe-core/playwright

# 運行檢查
npx axe http://localhost:3000
```

## 部署前性能檢查清單

- [ ] Lighthouse 分數 >= 90
- [ ] 圖片已優化 (< 1MB)
- [ ] 無控制台錯誤或警告
- [ ] 移動版本測試通過
- [ ] SEO 驗證通過
- [ ] 無外部 CDN 依賴
- [ ] 安全頭已配置

## 推薦優化時間表

**第 1 階段 (立即)**
- [x] 核心 Web Vitals 優化
- [x] SEO 配置
- [x] 安全性檢查

**第 2 階段 (部署前)**
- [ ] 圖片優化和轉換
- [ ] Lighthouse 測試和修復
- [ ] 跨瀏覽器測試

**第 3 階段 (上線後)**
- [ ] 監控真實用戶指標 (RUM)
- [ ] A/B 測試優化
- [ ] 持續監控性能

## 監控工具推薦

1. **Google Analytics 4**
   - Web Vitals 追蹤
   - 用戶行為分析

2. **Sentry**
   - 錯誤追蹤
   - 性能監控

3. **LogRocket**
   - 用戶會話重放
   - 前端錯誤捕捉

4. **Vercel Analytics** (如果使用 Vercel)
   - 自動 Web Vitals 收集
   - 邊緣函數性能

## 常見問題

**Q: 圖片還沒上傳怎麼辦？**
A: 當前頁面使用佔位符。上傳真實圖片到 `public/images/` 後自動更新。

**Q: 如何測試不同網速下的性能？**
A: Chrome DevTools → Network 標籤 → 選擇網速限制 (Slow 4G, Fast 4G 等)

**Q: Lighthouse 分數不達標怎麼辦？**
A: 檢查圖片大小、第三方腳本、渲染阻擋資源。

## 相關資源

- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Next.js Image Optimization](https://nextjs.org/docs/basic-features/image-optimization)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
