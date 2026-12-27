# mx-isai-buy 專案知識庫

> 最後壓縮日期：2026-12-28
> 本檔為 `mx-isai-buy` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 為在墨西哥買房的買家與外籍人士提供 1 秒開啟、零上傳的離線 ISAI 過戶稅與 Escrituración（公證／16% IVA／RPP 登記／鑑價）試算工具，一次對照 CDMX、Nuevo León、Jalisco、Quintana Roo、Yucatán 五大熱門購屋州別。

### 🏛️ 不可動憲法原則
- 歸類為 **(A) 類硬地區限定 App**（`data-region="MX"`），主結果區與「？」彈窗必備免責三要素（僅供參考／非正式法律稅務公證意見／2025–2026 官方文號）與 `LAW_META` 跨年度低調黃條（過期提醒但保持開放試算）。
- 語系：`[es, en]`（Beta 期），`#language` 收進「？」頂端維持手機頂列 `≤ 56px`（R127）；`tools/directory-names.json` 備齊 18 語系並標註墨西哥地區。
- 雙導流：`#moreApps` 只放「？」底部（R110）；`#share`（`data-role="share"`）置於主頁結果高動機處（R053）。
- 零外部 CDN、零上傳、金額一律採整數分（centavos）計算零尾差、`tabular-nums` 不抖動、手機按鈕 ≥ 44×44px。

### 🗣️ 真人關鍵原話摘錄
- 2026-12-28（第三期產線派工規格）：「MX Property ISAI & Notary（墨西哥各州買房 ISAI 過戶稅）、(A) 類 `data-region="MX"`、`v001 · Beta`，涵蓋 CDMX 累進、Nuevo León 3%、Jalisco、Quintana Roo、Yucatán 預設與 Escrituración & Notaría 估算，完成硬防線與獨立唯讀評審團 2.1（≥ 90 分）閉環，採 GH 單線發布解耦。」

## 💡 第二層：給人看的技術真相與決策依據

- **CDMX Art. 113 累進計稅結構**：並非直接把整個房價乘以單一稅率，而是依 11 級距（A–K）取「`Cuota Fija + (Base - Límite Inferior) × Factor`」，住宅多落在 F–I 區間（約 3%–6.5%），超過 $55.06M MXN 之 K 級距邊際率為 9.018%。
- **三者取高稅基原則（Regla del Valor Mayor）**：墨西哥多數州稅法（如 CF CDMX Art. 116、NL Ley de Hacienda Art. 28 bis）規定 ISAI 稅基取「成交價、地籍稅單值（Valor catastral）、商業鑑價（Avalúo）」三者最高；為維持 80/20 首屏簡潔，將地籍價／鑑價／共有比例／費率覆寫收折在 `#advancedOptions` 中，預設以成交價計算。
- **公證人 IVA 與固定費區分**：16% 聯邦 IVA 只加在公證人酬金（Honorarios notariales）上，ISAI 過戶稅與 RPP 政府規費本身不計 IVA。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- 2026-12-28｜選取 `Other / Custom` 時自動展開 `#advancedOptions` 並以獨立 `userCustomIsaiPct` 保存使用者自訂稅率，避免切換州別後蓋掉或沿用 CDMX 比率；手機 5 州對比表採「州名＋Eff.%」與「ISAI＋Est. Closing」兩行卡片並於標題統一標註 `(MXN)`，徹底杜絕 390px 寬度撞字溢位。
- 2026-12-28｜`@media print` 補 `.law-banner[hidden] { display: none !important }`，兼顧 R161（`[hidden]` 限縮 `@media screen`）與有效期內列印不出現空黃條。

### 🚫 故意不做／已否決方案
- 不內建即時匯率 API 抓取（守住零外部連線與離線可用底線）；不把 `#moreApps` 放主頁；不在 Beta 期硬塞 18 語未校對稅法長文（改採 `[es, en]` 精準雙語，轉正再補齊 18 語與 Persona QA）。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
