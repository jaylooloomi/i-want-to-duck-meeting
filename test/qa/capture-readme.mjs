// Real v0.3.11 UI with isolated fictional records. No private meeting is opened.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {fixture,record,consoleGuard} from './harness.js';
import {createWavHeader} from '../../src/audio/wav-writer.js';
import {readMailDraft,saveMailDraft} from '../../src/mail-draft.js';
import {attachMeetingPanel} from '../../src/meeting-panel.js';
import {writeStatus} from '../../src/status.js';

const output=path.resolve('docs/images/v0.3.11');fs.mkdirSync(output,{recursive:true});
let app=await fixture(),browser;
const zh=['先簡化錄音流程，讓使用者貼上會議連結就能開始。','決議：會議切換統一放在左側清單。','我會整理操作流程，Maya 檢查手機版，期限都是十二月八日。','好的，我會檢查手機版並回報結果。'];
const en=['Let’s simplify recording so people can get started with a meeting link.','Decision: keep meeting selection in the sidebar.','I will document the workflow. Maya will review mobile. Both are due December 8.','Sounds good. I will review the mobile layout and share the results.'];
const speakers=['Alex Chen','Jordan Lee','Jordan Lee','Maya Lin'];
const start='2026-12-03T02:00:00.000Z',times=[10,25,35,45];
const titles={'zh-TW':'產品設計週會',en:'Product design weekly'};
const directories={};
function seed(language,live=false){
  const english=language==='en',texts=english?en:zh,id=`readme-${language}-${live?'live':'done'}`;
  const records=texts.map((text,i)=>({...record(text,speakers[i],new Date(Date.parse(start)+times[i]*1000).toISOString()),language:english?'en':'zh-TW'}));
  const dir=app.seed(id,{state:live?'in_call':'done',title:titles[language],code:'synthetic-example',source:'meet',startedAt:start,joinedAt:start,...(!live?{endedAt:'2026-12-03T02:12:00.000Z'}:{}),stats:{speakers:[...new Set(speakers)],utterances:4,audioSeconds:720,audioPeak:9000,captionsOn:true},...(!live?{summaryJob:{state:'ready',provider:'agent'}}:{recordingControl:{enabled:true}})},records);
  if(!live){
    const summary=english?'## Meeting summary\nSimplify the recording workflow and validate desktop and mobile layouts.':'## 會議摘要\n簡化錄音流程，完成桌面與手機版的操作驗收。';
    const decisions=english?'## Confirmed decisions\n| Decision | Source quote | Source time |':'## 已確認決議\n| 決議 | 來源原文 | 來源時間 |';
    const actions=english?'## Action items\n| Task | Owner | Due | Source quote | Source time |':'## 後續待辦\n| 事項 | 負責人 | 期限 | 來源原文 | 來源時間 |';
    const md=`# ${titles[language]}\n\n${summary}\n\n${decisions}\n| --- | --- | --- |\n| ${english?'Keep meeting selection in the sidebar.':'會議切換統一放在左側清單。'} | ${records[1].text} | ${records[1].t0} |\n\n${actions}\n| --- | --- | --- | --- | --- |\n| ${english?'Document the recording workflow':'整理錄音操作流程'} | Jordan Lee | 2026/12/08 | ${records[2].text} | ${records[2].t0} |\n| ${english?'Review the mobile layout':'檢查手機版布局'} | Maya Lin | 2026/12/08 | ${records[2].text} | ${records[2].t0} |\n\n${english?'## Open questions\n- The release date has not been confirmed.':'## 未確認事項與風險\n- 正式上線日期尚未確認。'}\n`;
    fs.writeFileSync(path.join(dir,'summary.md'),md);
    const bytes=720*16000*2,fd=fs.openSync(path.join(dir,'audio.wav'),'w');fs.writeSync(fd,createWavHeader({dataBytes:bytes}));fs.ftruncateSync(fd,44+bytes);
    const tone=Buffer.alloc(3200);for(let i=0;i<1600;i++)tone.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*440/16000)*7000),i*2);
    for(let i=0;i<60;i++)fs.writeSync(fd,tone,0,tone.length,44+i*180000);fs.closeSync(fd);
    const draft=readMailDraft(dir);
    saveMailDraft(dir,{to:[],cc:[],bcc:[],subject:english?'[Meeting notes] Product design weekly | Dec 3':'[會議紀錄] 產品設計週會｜12/03',body:english?'Hello team,\n\nMeeting: Product design weekly\nDate: December 3, 2026, 10:00–10:12 (Asia/Taipei)\nRecorded speakers: Alex Chen, Jordan Lee, Maya Lin\n\nSUMMARY\nSimplify recording and validate desktop and mobile layouts.\n\nDECISION\nKeep meeting selection in the sidebar.\n\nACTION ITEMS\n• Jordan Lee — document the workflow — Dec 8.\n• Maya Lin — review the mobile layout — Dec 8.\n\nPlease reply with corrections. Thank you.\n\nFictional example. No email has been sent.':'各位好，\n\n會議：產品設計週會\n時間：2026/12/03 10:00–10:12（Asia/Taipei）\n已記錄發言者：Alex Chen、Jordan Lee、Maya Lin\n\n【會議摘要】\n簡化錄音流程，完成桌面與手機版驗收。\n\n【已確認決議】\n會議切換統一放在左側清單。\n\n【後續待辦】\n• Jordan Lee：整理錄音操作流程，12/08。\n• Maya Lin：檢查手機版布局，12/08。\n\n如需修正，請回覆補充。謝謝！\n\n此為虛構範例，未寄出任何信件。',expectedRevision:null,sourceRevision:draft.sourceRevision},{actor:'agent'});
    const saved=readMailDraft(dir);
    saveMailDraft(dir,{subject:english?'[Meeting notes] Product design weekly | Dec 3':'[會議紀錄] 產品設計週會｜12/03',to:[],cc:[],bcc:[],body:english?'Hello team,\nMeeting: Product design weekly | Dec 3, 10:00–10:12 (Asia/Taipei)\nRecorded speakers: Alex Chen, Jordan Lee, Maya Lin\nSummary: simplify recording and review desktop/mobile.\nDecision: keep meeting selection in the sidebar.\nAction: Jordan Lee — document the workflow — Dec 8.\nAction: Maya Lin — review the mobile layout — Dec 8.\nPlease reply with corrections. Thank you.\nFictional example; no email has been sent.':'各位好，\n會議：產品設計週會｜12/03 10:00–10:12（Asia/Taipei）\n已記錄發言者：Alex Chen、Jordan Lee、Maya Lin\n摘要：簡化錄音流程，完成桌面與手機版驗收。\n決議：會議切換統一放在左側清單。\n待辦：Jordan Lee，整理操作流程，12/08。\n待辦：Maya Lin，檢查手機版布局，12/08。\n如需修正，請回覆補充。謝謝！\n此為虛構範例，未寄出任何信件。',expectedRevision:saved.revision,sourceRevision:saved.sourceRevision},{actor:'agent'});
  }
  directories[id]=dir;return {id,dir,records};
}
try{
  browser=await chromium.launch({channel:'chrome',headless:true});
  for(const language of ['zh-TW','en']){
    if(language==='en'){await app.close();app=await fixture();}
    const done=seed(language),live=seed(language,true),english=language==='en';
    app.seed(`readme-teams-${language}`,{state:'done',title:english?'Customer discovery':'客戶需求訪談',source:'teams',code:'teams-audio',url:'https://teams.live.com/meet/0000000000000?p=synthetic-example',startedAt:'2026-12-02T06:00:00Z',endedAt:'2026-12-02T06:30:00Z'},[]);
    app.seed(`readme-local-${language}`,{state:'done',title:english?'Team retrospective':'團隊回顧',source:'microphone',startedAt:'2026-12-01T07:00:00Z',endedAt:'2026-12-01T07:30:00Z'},[]);
    const context=await browser.newContext({viewport:{width:1280,height:960},locale:language,timezoneId:'Asia/Taipei'}),page=await context.newPage(),guard=consoleGuard(page);
    await context.addInitScript(({language})=>{localStorage.setItem('duck-meeting:theme','dark');localStorage.setItem('duck-meeting:ui-language',language);},{language});
    await context.route('**/favicon.ico',route=>route.fulfill({status:204}));
    await context.route('**/api/translate',route=>{const body=route.request().postDataJSON();return route.fulfill({json:{translations:body.texts.map(text=>(english?zh:en)[(english?en:zh).indexOf(text)]||text)}});});
    await context.route(url=>!['127.0.0.1','localhost'].includes(url.hostname),route=>route.abort());
    const open=async(id,notes='overview')=>{
      await page.goto(`${app.url}/?id=${id}&primary=${english?'en':'zh-TW'}&secondary=${english?'zh-TW':'en'}&notes=${notes}`);
      await page.getByRole('heading',{name:titles[language],exact:true}).waitFor();
      await page.getByText((english?zh:en)[0],{exact:true}).waitFor();
      await page.evaluate(()=>document.fonts.ready);
    };
    await open(done.id);
    await page.screenshot({path:path.join(output,`workspace-${language}.png`)});
    await page.setViewportSize({width:1080,height:1100});
    const view=async(name)=>{
      await page.getByRole('button',{name:english?'Settings':'設定',exact:true}).click();
      await page.getByRole('button',{name,exact:true}).click();
    };
    await view(english?'Notes view':'會議整理');
    await page.getByRole('region',{name:english?'Meeting notes':'會議記錄整理',exact:true}).screenshot({path:path.join(output,`notes-${language}.png`)});
    await open(done.id,'mail');
    await view(english?'Notes view':'會議整理');
    await page.getByRole('region',{name:english?'Mail draft':'郵件草稿',exact:true}).waitFor();
    await page.getByRole('region',{name:english?'Meeting notes':'會議記錄整理',exact:true}).screenshot({path:path.join(output,`mail-${language}.png`)});
    await open(live.id);
    await view(english?'Transcript view':'會議對話');
    await page.setViewportSize({width:1080,height:900});
    await page.getByRole('region',{name:english?'Transcript workspace':'逐字稿工作區',exact:true}).screenshot({path:path.join(output,`live-${language}.png`)});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    guard.assertClean();await context.close();
  }
  const active={id:'readme-zh-TW-live',dir:directories['readme-zh-TW-live']};
  const context=await browser.newContext({viewport:{width:600,height:520}}),page=await context.newPage(),guard=consoleGuard(page);
  await context.route('**/panel-preview',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="zh-Hant"><title>Synthetic panel fixture</title><body></body></html>'}));
  await page.goto(app.url+'/panel-preview');
  const panel=await attachMeetingPanel(page,{dir:active.dir,origins:[app.url],canPause:true,onAction:async action=>{assert.ok(['pause','start'].includes(action));writeStatus(active.dir,{recordingControl:{enabled:action==='start'}});}});
  const host=page.getByRole('complementary',{name:'meeting AI 控制面板'});
  await host.getByRole('status').filter({hasText:'記錄中'}).waitFor();
  await host.getByRole('button',{name:'暫停記錄',exact:true}).click();
  await host.getByRole('status').filter({hasText:'未記錄'}).waitFor();
  await host.getByRole('button',{name:'開始記錄',exact:true}).click();
  await host.getByRole('status').filter({hasText:'記錄中'}).waitFor();
  await host.screenshot({path:path.join(output,'floating-controls.png')});
  guard.assertClean();panel.dispose();await context.close();
  console.log(JSON.stringify({version:'0.3.11',files:fs.readdirSync(output),data:'fictional local fixture; translations supplied by fixture; synthetic tone, no private audio',consoleErrors:0},null,2));
}finally{await browser?.close();await app.close();}

