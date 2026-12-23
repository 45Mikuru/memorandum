# 隨行清單 CarryOn（memorandum）

GPS 地點隨身提醒與攜帶清單管理應用。到達或出門前提醒應攜帶的物品，並可搭配備忘錄進行管理（資料儲存在瀏覽器 `localStorage`）。

## 技術棧

- **React 19** (`react` / `react-dom`)
- **TypeScript 7** (`typescript`)
- **Vite 8** (`vite` / `@vitejs/plugin-react`)
- **Tailwind CSS 4** (`tailwindcss` / `@tailwindcss/vite`)
- **GitHub Actions + GitHub Pages** 自動建置與部署

## 專案結構

```text
memorandum/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions 自動部署至 GitHub Pages
├── design/                  # 設計稿與參考檔案
├── src/
│   ├── components/          # 頁面元件（總覽、新增地點、新增備忘錄、通知預覽）
│   ├── data/                # 預設地點、備忘錄與快速標籤資料
│   ├── hooks/               # 狀態與 localStorage 管理（useCarryOnStore）
│   ├── App.tsx              # 主應用程式與畫面切換
│   ├── index.css            # Tailwind CSS v4 與設計系統變數
│   ├── main.tsx             # React 進入點
│   └── types.ts             # TypeScript 型別定義
├── .env.example             # 環境變數範例檔（不含實際金鑰）
├── .gitignore               # Git 忽略規則
├── index.html               # HTML 入口
├── package.json             # 專案資訊、指令與套件相依
├── tsconfig.json            # TypeScript 設定
└── vite.config.ts           # Vite 建置與動態 base 路徑設定
```

## 環境需求

- **Node.js**：`^20.19.0 || >=22.12.0`（本機驗證環境為 Node.js `v26.15.1`、npm `11.21.3`；GitHub Actions 使用 Node.js `22`）
- **npm**：隨 Node.js 安裝

> **Windows PowerShell 使用者提醒**：
> 若執行 `npm` 時出現「因為這個系統上已停用指令碼執行，所以無法載入 `npm.ps1`」，可以改用 `npm.cmd`（例如 `npm.cmd install`、`npm.cmd run dev`），或在 PowerShell 執行以下指令允許目前使用者執行本機指令碼：
>
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

## 本機開發與常用指令

```bash
# 1. 安裝套件
npm install

# 2. 啟動開發伺服器（預設 http://localhost:3000/）
npm run dev

# 3. 型別檢查
npm run lint

# 4. 建置正式版（輸出至 dist/）
npm run build

# 5. 本機預覽正式版建置結果
npm run preview

# 6. 清除 dist/ 建置產物（跨平台，Windows / macOS / Linux 皆可用）
npm run clean
```

若要在 GitHub Pages 子路徑下模擬建置，可指定 `VITE_BASE_PATH`：

```powershell
# Windows PowerShell
$env:VITE_BASE_PATH = '/memorandum/'
npm.cmd run build
Remove-Item Env:VITE_BASE_PATH
```

```bash
# macOS / Linux
VITE_BASE_PATH=/memorandum/ npm run build
```

## 工程設定記錄

### 1. `package.json` 與 `vite.config.ts` 調整

- 將專案名稱更新為 `memorandum`、版本設為 `1.0.0`，並補充 `description` 與 `engines.node`。
- 依實際程式碼引用狀況整理套件：
  - **`dependencies`** 僅保留執行期必備的 `react` 與 `react-dom`。
  - **`devDependencies`** 收斂開發與建置工具（`vite`、`@vitejs/plugin-react`、`tailwindcss`、`@tailwindcss/vite`、`typescript`、`@types/*`）。
  - 移除專案未使用的模板套件（`@google/genai`、`express`、`dotenv`、`tsx`、`@types/express`、`autoprefixer`、`esbuild`、`lucide-react`、`motion`），減少安裝體積與潛在風險。
- 將 `clean` 指令由 Unix 專用的 `rm -rf dist server.js` 改為使用 Node.js 內建 `fs.rmSync`，確保 Windows PowerShell 也能正常執行。
- 在 `vite.config.ts` 新增動態 `base: process.env.VITE_BASE_PATH || '/'`，讓本機開發維持根路徑 `/`，部署至 GitHub Pages 子路徑時能自動對應正確資源路徑。
- 將 `vite.config.ts` 中的 `__dirname` 改為 `import.meta.dirname`，消除 Vite 8 關於未來原生設定檔載入器的警告。
- 已完成安裝並產生 `package-lock.json`（新增 43 個套件、`0 vulnerabilities`）。

### 2. GitHub Actions 自動部署（`.github/workflows/deploy.yml`）

工作流程設計如下：

- **觸發時機**：推送至 `main` 分支，或在 GitHub Actions 頁面手動觸發（`workflow_dispatch`）。
- **權限設定**：最小權限原則（`contents: read`、`pages: write`、`id-token: write`）。
- **並行控制**：`group: pages`、`cancel-in-progress: false`，避免部署進行中被中斷。
- **執行步驟**：
  1. `build` 工作：檢出程式碼 → 安裝 Node.js 22 並快取 npm → `actions/configure-pages@v5` 取得部署路徑 → `npm ci` → `npm run lint` 型別檢查 → 以 `VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}/` 執行 `npm run build` → 上傳 `dist/` 為 Pages Artifact。
  2. `deploy` 工作：透過 `actions/deploy-pages@v4` 部署至 GitHub Pages。

#### 首次啟用 GitHub Pages 步驟

1. 將本次變更 commit 並 push 到 GitHub 儲存庫的 `main` 分支。
2. 前往 GitHub 專案頁面：**Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 下拉選單選擇 **GitHub Actions**。
4. 切換至 **Actions** 分頁，確認 `Deploy to GitHub Pages` 工作流程執行成功（亦可手動點擊 **Run workflow** 觸發）。
5. 部署完成後，即可透過以下網址瀏覽：
   `https://45mikuru.github.io/memorandum/`

### 3. `.gitignore` 設計重點

避免將以下內容提交至 Git 儲存庫：

- **相依套件**：`node_modules/`、`.pnp`、`.yarn/*` 等
- **建置與覆蓋率輸出**：`dist/`、`dist-ssr/`、`build/`、`out/`、`.vite/`、`coverage/`、`*.tsbuildinfo`
- **環境變數與隱私機密檔**：`.env`、`.env.*`（保留範例檔 `.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.pfx`、`*.p12`、`secrets/`
- **日誌、快取與暫存檔**：`*.log`、`npm-debug.log*`、`.npm/`、`.cache/`、`.eslintcache`、`tmp/`、`temp/`、`*.tmp`、`*.bak`、`*.swp`、`*~`
- **編輯器與作業系統檔**：`.vscode/*`（保留 `extensions.json`）、`.idea/`、`*.local`、`.DS_Store`、`Thumbs.db`、`Desktop.ini`

## 驗證記錄

- `npm.cmd install`：成功安裝，0 vulnerabilities
- `npm.cmd run lint`（`tsc --noEmit`）：通過，無型別錯誤
- `npm.cmd run clean`：可跨平台清除 `dist/`
- `npm.cmd run build`：建置成功，無警告（一般路徑 `/` 與 `VITE_BASE_PATH=/memorandum/` 皆已驗證 `dist/index.html` 資源路徑正確）
- `npm.cmd run dev`：於 `http://localhost:3000/` 啟動成功，HTTP 狀態碼 `200`

## 常見問題

- **部署後頁面空白或 CSS/JS 404**：請確認 GitHub **Settings → Pages → Source** 已設為 **GitHub Actions**，且建置步驟有正確傳入 `VITE_BASE_PATH`。
- **想保留某些本機設定但不上傳**：可將個人化設定放在 `.env.local` 或 `.vscode/settings.json`，兩者皆已被 `.gitignore` 排除。
- **GitHub Actions 的 `npm ci` 失敗**：請確認 `package-lock.json` 已一併 commit 並推送至儲存庫。
