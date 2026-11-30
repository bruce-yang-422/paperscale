# 紙尺 PaperScale

> 一眼看懂紙張與相片大小：互動式紙張、相片尺寸與 DPI 像素換算器。
>
> 線上使用：https://paperscale.stack-base.com/

![紙尺 PaperScale：A3 紙張切成 A4 到 A8 的尺寸示意](src/assets/og-image.png)

紙尺用滿版切版圖，把 A4、B5、4×6 相片、台灣菊版與四六版開數放在同一個畫面比較，並即時換算 mm、cm、inch 與 px。它要解決的是印刷與設計時最常見的疑問：「這張紙實際多大？」「印 A4 要幾 px？」「手機照片能洗多大？」

## 目錄

- [功能特色](#功能特色)
- [支援的尺寸](#支援的尺寸)
- [快速開始](#快速開始)
- [專案結構](#專案結構)
- [部署與 SEO 設定](#部署與-seo-設定)
- [修改尺寸資料](#修改尺寸資料)
- [多語系](#多語系)
- [參與貢獻](#參與貢獻)
- [取得協助](#取得協助)

## 功能特色

- **切版全覽與疊加對比**：看出 A3 對半裁成兩張 A4 的關係，或把最多 4 個尺寸疊在一起比較。
- **單位與 DPI 換算**：在 mm、cm、inch 與 px 之間切換，DPI 預設為 72、96、150、300、600。
- **估算輸出尺寸**：輸入照片的像素寬高，反推在 300 DPI 下可以印多大。
- **1:1 實體尺寸**：用信用卡或 A4 短邊校準螢幕後，以真實大小顯示紙張。
- **生活參照**：拿手機、平板、筆電等常見物品對照紙張大小。
- **下載 SVG**：把目前的切版圖存成向量檔。
- **圖解知識庫**：包含 DPI 與像素、A 系列與台灣開數、相片沖印裁切、超商列印與印刷廠送件，見 [knowledge.html](knowledge.html)。
- **8 種介面語言**，並支援深色模式。

## 支援的尺寸

[src/data/paperscale_data.json](src/data/paperscale_data.json) 共收錄 8 個類別、64 個尺寸：

| 類別 | 範例 |
| --- | --- |
| ISO A 系列 | A0–A10 |
| ISO B 系列 | B0–B10 |
| ISO C 系列（信封） | C0–C10 |
| 台灣菊版（G 系列） | 菊全開、菊 8 開 |
| 台灣四六版（K 系列） | 4K、8K、16K |
| 北美標準（ANSI） | Letter、Legal、Tabloid |
| 相片沖洗尺寸 | 3R、4R、4D、證件照 |
| 生活參照物 | 信用卡、手機、筆電 |

像素的換算公式為：

```text
像素 = 毫米 ÷ 25.4 × DPI（四捨五入，寬、高各算一次）
例：A4 210 × 297 mm @ 300 DPI ≈ 2480 × 3508 px
```

## 快速開始

本專案是純靜態網站，不需要建置步驟，也沒有任何套件相依。程式使用 ES Modules 並以 `fetch` 讀取 JSON，所以**必須透過本機伺服器開啟**；直接雙擊 HTML 檔（`file://`）會無法載入。

選擇以下任一種方式：

```bash
# Python 3
python -m http.server 5502

# Node.js
npx serve -l 5502 .
```

接著在瀏覽器開啟 `http://localhost:5502/`。

使用 VS Code 的話，也可以安裝 Live Server 擴充功能，在 `index.html` 上按右鍵選「Open with Live Server」。

## 專案結構

```text
paperscale/
├── index.html            # 尺寸工具（首頁）
├── knowledge.html        # 圖解知識庫
├── robots.txt
├── sitemap.xml
├── docs/                 # 企劃與 UI/UX 規格文件
└── src/
    ├── assets/           # Logo、OG 分享圖（SVG 原檔與 PNG）
    ├── css/              # styles.css、knowledge.css
    ├── data/             # paperscale_data.json：尺寸、DPI 與參照物資料
    └── js/
        ├── main.js       # 首頁進入點
        ├── canvas.js     # 切版畫布 SVG 繪製
        ├── i18n.js       # 介面翻譯
        ├── knowledge.js  # 知識庫進入點
        └── guide-*.js    # 知識庫各專題內容與插圖
```

完整的設計與互動規格請見 [docs/PaperScale-UI-UX-Spec.md](docs/PaperScale-UI-UX-Spec.md)。

## 部署與 SEO 設定

任何靜態主機都能部署本專案，例如 GitHub Pages、Cloudflare Pages 或 Vercel，直接以專案根目錄作為網站根目錄即可。

正式網址為 **https://paperscale.stack-base.com/**。canonical、Open Graph、結構化資料（JSON-LD）、robots.txt 與 sitemap.xml 都使用這個絕對網址。日後若要更換網域，請一併修改這幾個檔案：

```bash
grep -rl "paperscale.stack-base.com" index.html knowledge.html robots.txt sitemap.xml \
  | xargs sed -i "s#https://paperscale.stack-base.com#https://新網域#g"
```

目前已完成的 SEO 項目：

- 兩頁都有獨立的標題、描述與 canonical。
- 都設定了 Open Graph 與 Twitter Card，分享圖為 1200 × 630 的 [og-image.png](src/assets/og-image.png)。
- 結構化資料：首頁為 `WebSite` 與 `WebApplication`；知識庫為 `WebPage`、`BreadcrumbList` 與 `FAQPage`。
- 已提供 `robots.txt` 與 `sitemap.xml`。

修改 [og-image.svg](src/assets/og-image.svg) 後，需要重新輸出 PNG，因為多數社群平台不接受 SVG 作為分享圖。可以用 Edge 或 Chrome 的無頭模式截圖：

```bash
msedge --headless=new --window-size=1200,630 --screenshot="$PWD/src/assets/og-image.png" "file://$PWD/src/assets/og-image.svg"
```

## 修改尺寸資料

所有尺寸都定義在 [src/data/paperscale_data.json](src/data/paperscale_data.json)，基本單位是毫米（mm）。新增尺寸時，請在 `papers` 加入一筆資料：

```json
{
  "id": "a4",
  "category": "iso_a",
  "name": "A4",
  "alias": ["ISO A4"],
  "width_mm": 210,
  "height_mm": 297,
  "use_cases": ["報告", "履歷", "傳單"]
}
```

`category` 必須對應 `categories` 裡現有的 `id`。

## 多語系

介面支援繁體中文、English、Bahasa Indonesia、Tiếng Việt、ภาษาไทย、日本語、한국어 與简体中文，翻譯字串在 [src/js/i18n.js](src/js/i18n.js) 與 `src/js/guide-*-locales.js`。使用者選擇的語言會存在瀏覽器的 `localStorage`，兩個頁面共用。

## 參與貢獻

歡迎回報錯誤或提出修正，特別是尺寸數據與翻譯：

1. Fork 本專案並建立分支。
2. 修改後，在本機伺服器上確認首頁與知識庫都能正常運作。
3. 修正尺寸數據時，請在 Pull Request 附上來源（標準文件或廠商規格）。
4. 送出 Pull Request，說明修改內容與原因。

## 取得協助

- 使用上有疑問或發現錯誤，請到本專案的 Issues 頁面回報。
- 尺寸以 ISO 216 與各地常用規格為基準。實際裁切可能有 1–2 mm 誤差，送印前請向印刷廠確認。
