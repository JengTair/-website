# 部署指南

## 部署選項

### 1. Vercel (推薦)

Vercel 是 Next.js 的創建者，提供無縫的 Next.js 部署。

#### 步驟

1. **創建 Vercel 帳戶**: https://vercel.com
2. **連接 Git 倉庫** (如果使用 Git)
3. **導入項目**:
   - 選擇 `app` 目錄作為根目錄
   - 構建命令: `npm run build`
   - 輸出目錄: `.next`
4. **配置環境變量**:
   - 複製 `.env.local` 中的變量到 Vercel 環境設置
5. **部署**: Vercel 會自動部署

#### 優勢
- 自動 CI/CD
- 快速全球 CDN
- 自動 HTTPS
- 無服務器函數支援
- 免費計劃可用

### 2. 自託管 (VPS/私人服務器)

如果需要完全控制和自己的服務器。

#### 前置要求
- 安裝 Node.js 和 npm
- Linux 服務器（推薦 Ubuntu 20.04+）

#### 步驟

1. **準備服務器**
   ```bash
   # 更新系統
   sudo apt-get update
   sudo apt-get upgrade
   
   # 安裝 Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **上傳代碼**
   ```bash
   # 使用 Git（推薦）
   git clone <your-repo-url>
   cd app
   
   # 或使用 SCP 上傳文件
   scp -r ./app user@server:/home/app
   ```

3. **安裝依賴並構建**
   ```bash
   npm install --production
   npm run build
   ```

4. **使用 PM2 運行應用**
   ```bash
   npm install -g pm2
   pm2 start npm --name "smilekid-homepage" -- start
   pm2 save
   pm2 startup
   ```

5. **配置 Nginx 反向代理**
   ```nginx
   upstream nextjs_app {
     server localhost:3000;
   }
   
   server {
     listen 80;
     server_name www.smilekid.com;
     
     location / {
       proxy_pass http://nextjs_app;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

6. **配置 SSL (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot certonly --nginx -d www.smilekid.com
   ```

### 3. Docker 容器化

使用 Docker 進行一致的部署環境。

#### Dockerfile 示例
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### 構建和運行
```bash
docker build -t smilekid-homepage .
docker run -p 3000:3000 smilekid-homepage
```

## 域名配置

### 更新 DNS

連接 `www.smilekid.com` 到您的部署平台：

**Vercel:**
- A 記錄: `76.76.19.165`
- CNAME 記錄: `cname.vercel-dns.com`

**自託管:**
- A 記錄: 指向您的服務器 IP

## 環境變量

### 生產環境設置

創建 `.env.production` 文件：

```env
NEXT_PUBLIC_SITE_URL=http://www.smilekid.com
NEXT_PUBLIC_SITE_NAME=正台國際
```

## 監控和維護

### 性能監控

1. **Core Web Vitals**
   - 使用 Google PageSpeed Insights
   - 監控 LCP, FID, CLS

2. **服務器日誌**
   ```bash
   # Vercel: 自動記錄到控制台
   
   # 自託管: 檢查 PM2 日誌
   pm2 logs smilekid-homepage
   ```

3. **錯誤追蹤**
   - 整合 Sentry 用於錯誤報告
   - 整合 LogRocket 用於用戶會話重放

### 更新流程

1. **本地開發和測試**
   ```bash
   npm run dev
   npm run build
   npm run lint
   ```

2. **推送到版本控制**
   ```bash
   git add .
   git commit -m "更新內容"
   git push origin main
   ```

3. **自動部署**
   - Vercel 會自動檢測推送並重新部署
   - 自託管需要配置 webhook 或手動部署

### 回滾

**Vercel:**
- 使用 Vercel 儀表板中的部署歷史記錄

**自託管:**
```bash
# 使用 PM2 管理多個版本
pm2 restart smilekid-homepage
# 或恢復之前的代碼版本
git checkout <previous-commit>
npm run build
pm2 restart smilekid-homepage
```

## 性能優化

### 生產構建優化

```bash
# 分析構建大小
npm install --save-dev @next/bundle-analyzer
# 然後配置 next.config.js
```

### CDN 配置

**Vercel**: 自動配置全球 CDN

**自託建**: 使用 Cloudflare
1. 添加 DNS 記錄到 Cloudflare
2. 啟用 Caching 和 CDN

## 備份策略

### 重要文件備份

定期備份：
- `src/data/homepage.json` (內容)
- 數據庫（如果使用）
- SSL 證書

```bash
# 定期備份指令（cron job）
0 2 * * * tar -czf /backup/smilekid-$(date +\%Y\%m\%d).tar.gz /home/app
```

## 安全性檢查清單

- [ ] 配置 HTTPS/SSL
- [ ] 設置安全頭（HSTS, CSP, X-Frame-Options）
- [ ] 定期更新依賴
- [ ] 監控安全漏洞
- [ ] 設置文件權限（755 for dirs, 644 for files）
- [ ] 禁用目錄列表
- [ ] 配置防火牆規則

## 故障排除

### 常見問題

**頁面加載慢**
- 檢查圖片大小和格式
- 啟用 gzip 壓縮
- 檢查網絡瀑布圖

**CSS 樣式丟失**
- 清除瀏覽器緩存
- 確認 Tailwind 類名正確
- 檢查 next.config.js

**404 錯誤**
- 驗證路由名稱
- 檢查文件位置
- 重新構建應用

## 成本估計

- **Vercel**: 免費計劃或 $20/月
- **自託主機 (VPS)**: $5-20/月（取決於提供商）
- **域名**: ~$10-15/年
- **SSL 證書**: 免費 (Let's Encrypt)

## 下一步

部署後：
1. 配置分析追蹤（Google Analytics）
2. 設置網站監控
3. 提交到搜索引擎 (Google Search Console, Baidu)
4. 定期更新內容
5. 監控性能指標
