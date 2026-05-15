# Vercel 部署指南 (完整步驟)

## 📋 前置準備

### 需要的帳戶
1. **GitHub 帳戶** (推薦) 或 GitLab/Bitbucket
2. **Vercel 帳戶** (免費)

---

## 步驟 1: 準備 GitHub 倉庫

### 選項 A: 使用現有的 GitHub 帳戶 (推薦)

#### 1.1 在 GitHub 上建立新倉庫

1. 訪問 https://github.com/new
2. 填寫信息:
   ```
   Repository name: smilekid-homepage
   Description: 正台國際官方網站首頁
   Visibility: Public (Vercel 需要可見)
   ```
3. 點擊 "Create repository"

#### 1.2 推送本地代碼到 GitHub

```bash
cd D:/正台/Website/app

# 添加遠程倉庫
git remote add origin https://github.com/YOUR_USERNAME/smilekid-homepage.git

# 重命名分支為 main (如需要)
git branch -M main

# 推送代碼
git push -u origin main
```

**注意**: 將 `YOUR_USERNAME` 替換為您的 GitHub 用戶名

### 選項 B: 沒有 GitHub 帳戶？

#### 快速建立 GitHub 帳戶
1. 訪問 https://github.com/signup
2. 填寫郵箱、密碼、用戶名
3. 驗證郵箱
4. 完成！

**然後按照選項 A 的步驟 1.2 推送代碼**

---

## 步驟 2: 在 Vercel 上部署

### 2.1 建立 Vercel 帳戶

1. 訪問 https://vercel.com/signup
2. 點擊 "Continue with GitHub"
3. 授權 GitHub 帳戶
4. 完成！

### 2.2 導入項目

1. 登入 Vercel 儀表板: https://vercel.com/dashboard
2. 點擊 "Add New..." → "Project"
3. 選擇 "Import Git Repository"
4. 在 GitHub 帳戶中找到 `smilekid-homepage`
5. 點擊 "Import"

### 2.3 配置項目

**Vercel 應該自動檢測到以下設置:**
```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

**不需要修改，直接點擊 "Deploy"**

### 2.4 等待部署完成

- 部署通常需要 2-3 分鐘
- Vercel 會自動構建和部署
- 完成後會顯示生產 URL

---

## 步驟 3: 配置環境變量

1. 在 Vercel 儀表板中進入項目
2. 點擊 "Settings" → "Environment Variables"
3. 添加以下變量:

```
名稱: NEXT_PUBLIC_SITE_URL
值: https://www.smilekid.com
環境: All (Production, Preview, Development)
```

4. 點擊 "Save"

---

## 步驟 4: 配置自訂域名

### 4.1 連接域名

1. 在 Vercel 項目中進入 "Settings" → "Domains"
2. 在 "Domain" 輸入框中輸入: `www.smilekid.com`
3. 點擊 "Add"

### 4.2 配置 DNS

Vercel 會提示您配置 DNS。選擇您的域名註冊商的方法:

#### 如果使用 Vercel 的 DNS (推薦)
- 更新您的域名註冊商的域名伺服器為 Vercel 提供的值
- 等待 24-48 小時生效

#### 如果使用現有 DNS 提供商
- 添加 Vercel 提供的 CNAME 記錄
- A 記錄指向: `76.76.19.165`
- TXT 記錄用於驗證

### 4.3 配置根域名 (可選)

如果要讓 `smilekid.com` (不含 www) 也能訪問:

1. 添加另一個域名: `smilekid.com`
2. 點擊三個點 → "Edit"
3. 選擇 "Redirect to www" → `www.smilekid.com`

---

## 步驟 5: 設置自動部署

### Vercel 自動化部署設置

1. 進入項目 "Settings" → "Git"
2. 確保以下設置:
   ```
   Production Branch: main
   ```

3. 配置預覽部署:
   ```
   Preview Deployments: Automatic
   ```

**現在，每次您推送代碼到 `main` 分支時，Vercel 會自動部署！**

### 推送新版本的步驟

```bash
cd D:/正台/Website/app

# 修改代碼...

# 提交更改
git add .
git commit -m "更新內容"

# 推送到 GitHub
git push origin main

# Vercel 會自動部署 (1-2 分鐘後完成)
```

---

## 步驟 6: 驗證部署

### 6.1 檢查 Vercel 儀表板
- ✅ 部署應顯示 "Ready" 状態
- ✅ 生產 URL 應該可訪問

### 6.2 測試網站
```
訪問: https://www.smilekid.com
或: https://smilekid-homepage.vercel.app (Vercel 默認 URL)
```

### 6.3 檢查功能
- [ ] 首頁加載正常
- [ ] Hero section 顯示
- [ ] 導航菜單工作
- [ ] 所有按鈕可點擊
- [ ] 響應式設計正常 (手機/平板/電腦)
- [ ] HTTPS 有效

---

## 步驟 7: 配置 Google Search Console

1. 訪問 https://search.google.com/search-console
2. 添加屬性: `https://www.smilekid.com`
3. 驗證所有權 (通過 HTML 標籤或 DNS)
4. 提交 Sitemap:
   ```
   https://www.smilekid.com/sitemap.xml
   ```

---

## 步驟 8: 設置監控和分析

### Google Analytics 4
1. 訪問 https://analytics.google.com
2. 創建新屬性
3. 添加網站 `www.smilekid.com`
4. 複製追蹤 ID
5. 在 Vercel 環境變量中添加:
   ```
   NEXT_PUBLIC_GA_ID=你的追蹤ID
   ```

### Vercel Analytics (內置)
1. Vercel 儀表板自動提供一些分析數據
2. 進入 "Analytics" 標籤查看性能指標

---

## 部署後的檢查清單

- [ ] 網站在 https://www.smilekid.com 可訪問
- [ ] SSL/HTTPS 證書有效
- [ ] 首頁所有內容顯示正確
- [ ] 導航菜單和按鈕工作
- [ ] 移動版本響應式設計正常
- [ ] 沒有控制台錯誤
- [ ] Google Search Console 驗證完成
- [ ] Google Analytics 正確追蹤
- [ ] 性能指標良好 (Lighthouse 90+)

---

## 常見問題

### Q: 部署失敗怎麼辦？

**檢查清單:**
1. GitHub 倉庫是否 public?
2. `package.json` 和 `next.config.ts` 是否存在?
3. 構建命令是否成功?
4. 檢查 Vercel 構建日誌 (Deployments → 選擇一個 → Logs)

### Q: 域名不生效怎麼辦？

**檢查:**
1. DNS 更改可能需要 24-48 小時
2. 用 `nslookup` 命令檢查:
   ```bash
   nslookup www.smilekid.com
   ```
3. 應該指向 Vercel 的伺服器 IP

### Q: 環境變量不起作用怎麼辦？

1. 確保變量名稱以 `NEXT_PUBLIC_` 開頭 (用於客戶端)
2. 在 Vercel 中設置後，重新部署
3. 構建時應該包含在 JS 中

### Q: 如何回滾到之前的版本？

1. 在 Vercel 儀表板進入 "Deployments"
2. 找到要回滾的版本
3. 點擊三個點 → "Promote to Production"

### Q: 如何停止或刪除項目？

1. 進入 "Settings" → "Advanced"
2. 點擊 "Delete Project" (會保留 Git 倉庫)

---

## 後續優化

部署完成後，可以考慮:

1. **啟用 Vercel Edge Functions** - 用於 API 路由
2. **設置 CI/CD** - 運行自動測試
3. **配置 Webhook** - 與其他服務集成
4. **啟用 Security Headers** - 提升安全性
5. **設置 Rate Limiting** - 防止濫用

---

## 支援和資源

- **Vercel 文檔**: https://vercel.com/docs
- **Next.js 部署**: https://nextjs.org/learn/basics/deploying-nextjs-app
- **GitHub 文檔**: https://docs.github.com
- **Vercel 支援**: https://vercel.com/support

---

## 完成標誌

當您看到以下畫面時，部署成功！ ✅

```
✓ Deployment successful
✓ Production URL: https://www.smilekid.com
✓ Domain connected
✓ SSL/HTTPS enabled
✓ Auto-deployment enabled
```

---

**部署日期**: 2026-04-17  
**文檔版本**: 1.0  
**下一步**: 監控分析，逐步優化性能
