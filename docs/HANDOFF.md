# mx-isai-buy 接手紀錄

## 專案定位與地區標記
- **產品名稱**：MX Property ISAI & Notary（中文：墨西哥各州買房 ISAI 過戶稅）
- **Slug / Repo**：`mx-isai-buy` / `peterkuo/mx-isai-buy`（**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`MX`**（公開清單 `webApps` 標記 `data-region="MX"`）。
- **語系政策**：Beta 期產品內文 UI 提供 `es` + `en`（其餘首選語系回退 `en`）；`#language` 依 R127 收折進「？」彈窗頂端，維持手機頂列單行 `44px`（≤ 56px）。`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明適用墨西哥（MX）。轉正式版前依 `languages.md` 補齊全 18 語系 UI 與 Persona QA。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 核心功能與雙導流規範
- **ISAI 與過戶費試算引擎（`calc.js`）**：
  - 全程以整數分（`centavos`，1 MXN = 100 centavos）計算，確保 `isaiC + notaryFeeC + notaryIvaC + rppFeeC + certsC === totalClosingC` 零尾差守恆。
  - **CDMX**：依 Código Fiscal de la CDMX Art. 113（2025–2026）11 級距累進表（A–K 區間，cuota fija + factor sobre excedente，最高級距邊際率 9.018%）。
  - **各州預設**：Nuevo León（3.0% Art. 28 bis）、Jalisco（~2.0%）、Quintana Roo（~3.0%）、Yucatán（~2.0%）與自訂州別稅率（點選 `Other / Custom` 自動展開進階面板並保留自訂率）。
  - **稅基規則與共有產權**：支援預設收折之「公告地價（Valor catastral）／商業鑑價（Avalúo）／共有比例（%）」欄位，自動取三者最高為稅基（Regla del valor mayor）；含公證人費＋16% IVA、RPP 登記費與鑑價證書估計、5 州即時橫向比較表（點擊列即切換）及 `@media print` A4 正式試算表。
- **`LAW_META` 與跨年度黃條（R130）**：
  - `calc.js` 導出 `LAW_META = { region: 'MX', taxYear: '2025-2026', effectiveFrom: '2025-01-01', reviewDue: '2027-01-01', authority: '...', officialUrl: '...' }`。
  - 以 `Date.UTC()` 判斷是否已過 `reviewDue`，過期時顯示低調黃色警示條 `#lawReviewBanner` 提醒核對最新官方公告，同時保持開放試算。
- **雙導流按鈕（R110 / R053）**：
  - `#moreApps` 固定置於「？」彈窗底部（`#feedback` 旁），指向 `https://peterkuo.github.io/webApps/`，主頁無該連結。
  - `#share`（`data-role="share"`）依 R053 置於主頁結果與 5 州對比表下方高動機處（`#s=` hash 僅編碼無個資計算參數）。

## 獨立唯讀「評審團 2.1」審查結果
- **第 1 輪**：`84 / 100`（發現手機 5 州對比表跨欄文字重疊 P0、`@media print` `.law-banner[hidden]` 及 Custom 未自動展開 P1、P2 微調）。
- **第 2 輪複驗（修畢後）**：**`94 / 100`**（全 8 項合規底線 Pass，**零 P0、零 P1**；並已順手補齊剩餘 2 項 P2 微調與重跑硬防線）。

## 18 語系一句話自然簡介草稿（R040，供 directory-queue 上架使用）
- `en`: Estimate Mexico state ISAI property transfer tax (CDMX progressive, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) and notary closing costs offline.
- `zh-TW`: 離線試算墨西哥各州買房 ISAI 過戶稅（CDMX 累進、新萊昂 3%、哈利斯科、金塔納羅奧、猶加敦）與公證過戶費。
- `zh-CN`: 离线试算墨西哥各州买房 ISAI 过户税（CDMX 累进、新莱昂 3%、哈利斯科、金塔纳罗奥、尤卡坦）与公证过户费。
- `ja`: メキシコ各州（CDMX累進税率・ヌエボレオン3%等）の不動産ISAI取得税と公証・登記費用をオフライン試算。
- `ko`: 멕시코 각 주(CDMX 누진세율·누에보레온 3% 등) 부동산 ISAI 취득세와 공증·등기 비용을 오프라인으로 계산합니다.
- `es`: Calcula sin conexión el ISAI por estado en México (CDMX progresivo, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) y gastos de escrituración.
- `pt`: Calcule offline o imposto ISAI por estado no México (CDMX progressivo, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) e custos de escritura.
- `fr`: Estimez hors ligne l'impôt ISAI au Mexique (CDMX progressif, Nuevo León 3 %, Jalisco, Quintana Roo, Yucatán) et les frais de notaire.
- `de`: Berechnen Sie offline die mexikanische Grunderwerbsteuer ISAI (CDMX progressiv, Nuevo León 3 %, Jalisco, Quintana Roo, Yucatán) samt Notarkosten.
- `it`: Calcola offline l'imposta ISAI per stato in Messico (CDMX progressiva, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) e spese notarili.
- `ru`: Офлайн-расчёт мексиканского налога ISAI при покупке жилья (CDMX, Нуэво-Леон 3%, Халиско, Кинтана-Роо, Юкатан) и нотариальных сборов.
- `tr`: Meksika eyaletlerine göre ISAI tapu devir vergisini (CDMX artan oranlı, Nuevo León %3, Jalisco, Quintana Roo, Yucatán) ve noter masraflarını çevrimdışı hesaplayın.
- `ar`: احسب ضريبة نقل الملكية ISAI في المكسيك (مكسيكو سيتي التصاعدية، نويفو ليون 3%، خاليسكو، كينتانا رو، يوكاتان) ورسوم التوثيق دون اتصال.
- `hi`: मेक्सिको राज्यों के ISAI प्रॉपर्टी ट्रांसफर टैक्स (CDMX प्रगतिशील, नुएवो लियोन 3%, जलिस्को, क्विंटाना रू, युकाटन) व नोटरी खर्च ऑफ़लाइन गिनें।
- `bn`: মেক্সিকোর বিভিন্ন অঙ্গরাজ্যের ISAI সম্পত্তি হস্তান্তর কর (CDMX প্রগতিশীল, নুয়েভো লিওন ৩%, জালিস্কো, কুইন্টানা রু, ইউকাটান) ও নোটারি খরচ অফলাইনে হিসাব করুন।
- `id`: Hitung pajak transfer properti ISAI per negara bagian Meksiko (CDMX progresif, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) dan biaya notaris secara luring.
- `vi`: Tính ngoại tuyến thuế chuyển nhượng nhà đất ISAI theo bang tại Mexico (CDMX lũy tiến, Nuevo León 3%, Jalisco, Quintana Roo, Yucatán) và phí công chứng.
- `th`: คำนวณภาษีโอนอสังหาฯ ISAI รายรัฐในเม็กซิโก (CDMX อัตราก้าวหน้า, นูเอโวเลออน 3% ฯลฯ) และค่าโนตารีแบบออฟไลน์

## 本機預覽、測試與共用庫品質閘門指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門（於 `C:\projects\webApp` 執行）：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mx-isai-buy --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mx-isai-buy
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機 Git**：已初始化 `main` 分支並完成乾淨本機提交（`v001 · Beta`）。
- **待辦（GH 單線解耦）**：**待 GH 發布員統一建倉（`peterkuo/mx-isai-buy`，Public）、推送 `main`、啟用 GitHub Pages（`main` `/` 根目錄）與投遞 `directory-queue`（標註 `data-region="MX"`、`Beta` 標籤）**。
- **預計 Pages 正式網址**：`https://peterkuo.github.io/mx-isai-buy/`
- **Local 測試清單**：已透過 `catalog.mjs --add mx-isai-buy "MX Property ISAI & Notary"` 登記。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T01:09:25.424Z
- **GitHub 儲存庫**：https://github.com/peterkuo/mx-isai-buy（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/mx-isai-buy/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs mx-isai-buy --sync --queue` 投遞至 `webApps` 待合批收錄。
