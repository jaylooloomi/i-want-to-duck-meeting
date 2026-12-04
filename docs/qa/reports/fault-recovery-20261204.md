# 錯誤恢復本機驗證（2026/12/04）

原本 E2E 的 11 項 BUG-004 跳過案例全部重新啟用；前端元件測試同組另外 5 項也重新啟用。

## 根因與修正

- 連線錯誤文字位於隱藏的 sidebar 區域。將狀態移至主要工作區，只在連線失敗時顯示，恢復後隱藏。
- 收音結束後清除了工作擁有者，導致上傳錯誤提示消失；停止失敗則在兩處顯示相同訊息。保留錯誤歸屬及單一詳細提示。
- 停止 API 失敗時過早丟失 session。現在保留 session、禁止新建錄音，允許重試結束；後端已結束時不重複要求停止。
- 故障注入會讓 Chromium 自動產生 Failed to load resource。測試按端點及狀態明確列出預期錯誤，且必須實際觀察到同一 URL 的 response/requestfailed；完整 console 診斷仍保存。未預期 console.error 與所有 pageerror 都使測試失敗。

## 驗證

- E2E、frontend、meeting-panel：54 項通過，0 失敗，0 跳過。
- live-server、microphone-ui、qa-console-guard：10 項通過，0 失敗，0 跳過。
- Guard 回歸覆蓋無網路證據、錯誤狀態碼、不相符端點、應用程式 console.error 與 JavaScript 例外，確認不會被錯誤放行。
- 故障情境包含 400/401/403/500、網路逾時、裝置列舉失敗、停止失敗重試及上傳失敗收尾。

命令：

```powershell
node --test --test-concurrency=1 test/qa/e2e.test.js test/qa/frontend.test.js test/qa/meeting-panel.test.js
node --test test/unit/qa-console-guard.test.js test/unit/live-server.test.js test/unit/microphone-ui.test.js
```

本次修正納入 v0.3.14。過往發布說明的跳過數量保留為歷史紀錄。
