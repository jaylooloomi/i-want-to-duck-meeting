<h1 align="center">Duck Meeting <img src="docs/images/duck-meeting-icon.svg" alt="Duck Meeting 標誌" width="36" height="36"></h1>

<p align="center"><strong>記錄會議，交給你已有的 Agent 整理。</strong><br>
貼上會議連結，掌握即時對話。散會後帶走決議、待辦與郵件草稿。</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/static/v1?label=license&amp;message=MIT&amp;color=3b82f6&amp;style=flat" alt="MIT license"></a> <a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest"><img src="https://img.shields.io/github/v/release/jaylooloomi/i-want-to-duck-meeting?style=flat&amp;color=8b87de" alt="Latest GitHub release"></a><br>
  <a href="#安裝"><img src="https://img.shields.io/static/v1?label=platform&amp;message=Windows%2010/11%20x64&amp;color=64748b&amp;style=flat" alt="Windows 10/11 x64"></a><br>
  <a href="docs/AGENT_ARCHITECTURE.md"><img src="https://img.shields.io/static/v1?label=Agent&amp;message=Codex%20%2B%20Claude%20Code&amp;color=487fa8&amp;style=flat" alt="Codex and Claude Code"></a><br>
  <a href="#使用情境"><img src="https://img.shields.io/static/v1?label=UI&amp;message=%E7%B9%81%E4%B8%AD%20/%20EN%20/%20%E6%97%A5%E6%9C%AC%E8%AA%9E%20/%20%ED%95%9C%EA%B5%AD%EC%96%B4&amp;color=637e64&amp;style=flat" alt="Interface languages: 繁體中文, English, 日本語, 한국어"></a> <a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/actions/workflows/windows-installer.yml"><img src="https://img.shields.io/static/v1?label=CI&amp;message=view%20runs&amp;color=64748b&amp;style=flat" alt="Windows installer workflow"></a>
</p>

<p align="center"><a href="https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest">下載 Windows x64 安裝包</a> · <a href="README.md">English</a></p>

<p align="center"><a href="#使用情境"><img src="https://img.shields.io/static/v1?label=%E6%9C%AC%E6%A9%9F%E9%8C%84%E9%9F%B3&amp;message=Agent%20%E6%95%B4%E7%90%86&amp;labelColor=143e39&amp;color=087b68&amp;style=for-the-badge" alt="本機錄音 · Agent 整理"></a></p>

<p align="center"><img src="docs/images/v0.3.11/workspace-zh-TW.png" width="900" alt="Duck Meeting 工作台，並排顯示逐字稿與會議紀錄"><br>
<sub>Windows 實際介面 · v0.3.11 · 虛構會議資料</sub></p>

## 使用情境

| 情境 | 怎麼操作 | 得到什麼 |
| --- | --- | --- |
| Google Meet 或 Teams 開會 | 告訴 Agent `幫我開會 <會議連結>` | 專用會議視窗與本機記錄工作台。 |
| 討論很快或使用不同語言 | 對照原文與翻譯 | 發言者、時間與可標記的重要發言。 |
| 現場會議 | 從「新增記錄」選擇麥克風收音 | 本機錄音與逐字稿，辨識能力依所選辨識器而定。 |
| 想核對一項決議 | 點已連結來源或逐字稿時間 | 回到原文；有音檔時可定位回聽。 |
| 散會後追蹤 | 請 Agent 整理會議 | 摘要、決議、待辦、負責人、期限與可編輯郵件草稿，缺少的資訊保留未指定。 |

## 安裝

**需要：** Windows 10/11 x64 · Google Chrome · 本機 Codex 或 Claude Code。Claude Code 整合需要 `claude` CLI。安裝器會準備本機音訊環境，首次設定需要連網下載。

**1. 下載並安裝**

前往 [GitHub 最新 Release](https://github.com/jaylooloomi/i-want-to-duck-meeting/releases/latest)，下載 Windows 安裝包，選擇你使用的 Agent 整合。

**2. 開啟新的 Agent 對話**

| Agent | 安裝器選項 | 安裝完成後 |
| --- | --- | --- |
| Codex | Codex 技能 | 開啟新對話，載入已安裝的 `openmeeting` 技能。 |
| Claude Code | Claude Code 外掛 | 重新載入外掛或重啟 Claude Code。 |

**3. 貼上會議連結**

```text
幫我開會 <你的 Google Meet 或 Teams 連結>
```

必要時登入、選擇帳號，或等待主持人放行。保留專用視窗，讓程式繼續接手。v0.3.11 的 Meet 預設關麥入會，你可在入會後自行開啟麥克風；攝影機維持關閉。

<details>
<summary><b>從原始碼安裝、更新或解除安裝</b></summary>

```powershell
git clone https://github.com/jaylooloomi/i-want-to-duck-meeting.git
cd i-want-to-duck-meeting
npm install
npm run setup -- --target codex
# Claude Code 改用 --target claude，兩者都用則選 --target both。
```

詳見 [安裝與 Agent 設定](docs/installation.md) 和 [驗證與移除](docs/installation.md#驗證與移除)。更新或移除時請保留需要的會議資料。

</details>

## 會議進行中

並列閱讀原文與翻譯、標記重要發言，也可往上查看前面的對話。

![實際即時逐字稿介面，並列原文與測試資料提供的翻譯](docs/images/v0.3.11/live-zh-TW.png)

會議視窗內另有可拖曳的 **meeting AI** 浮動面板，可收合、展開、查看近期字幕及結束記錄；Meet 另支援暫停與繼續。

<p align="center"><img src="docs/images/v0.3.11/floating-controls.png" width="320" alt="實際 meeting AI 浮動面板，顯示記錄狀態、近期字幕、暫停與結束按鈕"></p>

## 散會後

**1. 請 Agent 整理**

```text
會議結束了，幫我整理這場會議，將決議與待辦連結到逐字稿來源，
並產生郵件草稿。
```

**2. 核對決議與待辦**

檢查摘要、負責人、期限及原文來源。來源連結方便追溯，不代表語音辨識一定正確。

![實際會議紀錄，包含摘要、決議、待辦、負責人、期限與來源按鈕](docs/images/v0.3.11/notes-zh-TW.png)

**3. 調整後續郵件**

核對草稿、修改內容，再儲存、複製或下載。本頁只保存本機草稿；建立信件或寄送，需要你另外明確授權具備相關工具的 Agent。

![可編輯的本機郵件草稿，包含會議資訊、決議與待辦](docs/images/v0.3.11/mail-zh-TW.png)

以上皆為 v0.3.11 的實際介面，會議與人物為虛構資料；翻譯及整理內容由測試資料提供，音訊為合成音。截圖展示介面，不代表本次已完成真人通話或辨識準確率驗證。點圖片可放大查看原圖。

## 如何運作

```text
在 Codex／Claude Code 貼上會議連結
    → 技能選擇本機 CLI 流程
    → 專用 Chrome 視窗入會並擷取會議資料
    → 本機工作台顯示字幕、翻譯與錄音
    → Agent 讀取來源並撰寫會議紀錄
    → 你核對內容，調整或複製郵件草稿
```

| 環節 | 資料如何處理 |
| --- | --- |
| 錄音與逐字稿 | 保存在你的電腦。 |
| 即時翻譯 | 啟用後會將文字送至 Google 翻譯，結果依服務回應而定。 |
| AI 會議整理 | 已登入的 Agent 使用既有帳號額度處理會議文字。不需額外摘要 API 金鑰，但仍受 Agent 用量限制。 |
| 郵件 | 草稿留在本機，信箱操作需要另行明確授權。 |

[Agent 操作流程與架構](docs/AGENT_ARCHITECTURE.md) · [逐字稿比對與引文核對](docs/transcript-review.md) · [技術棧](docs/TECH_STACK.md)

## 相容性與限制

| 項目 | 範圍 |
| --- | --- |
| 作業系統 | 已發布的安裝包適用 Windows x64。 |
| 會議來源 | Google Meet、Teams 與本機麥克風採不同收音方式。 |
| 介面語言 | 繁體中文、英文、日文、韓文；會議內容語言另行設定。 |
| 登入與放行 | 可能需要自行登入、授權或由主持人允許加入。 |
| 辨識準確性 | 字幕與本機辨識都可能出錯，重要姓名、數字、決議與期限應搭配錄音核對。 |
| 錄音驗收 | 應確認保存的錄音真的有雙方聲音，檔案非空或有波形不等於驗收通過。 |

## 發布與貢獻

**v0.3.11** 新增可拖曳的會議浮動面板、專用 Chrome 內的控制台分頁，以及 Meet 靜音入會後手動開麥。[發布說明](docs/releases/v0.3.11.md) · [所有版本](https://github.com/jaylooloomi/i-want-to-duck-meeting/releases)

作者 Arthur Wang（[@jaylooloomi](https://github.com/jaylooloomi)）歡迎交流、回報問題與參與貢獻。[回報問題](https://github.com/jaylooloomi/i-want-to-duck-meeting/issues)。專案採 [MIT 授權](LICENSE)，使用與散布時請保留版權聲明和授權文字。
