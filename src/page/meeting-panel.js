/** Serialized into the dedicated meeting page. No extension, external assets or HTML injection. */
export function installMeetingPanel({binding, origins, openShadow}) {
  if (window.top !== window || !origins.includes(location.origin) || window.__omMeetingPanel) return;
  const boot = () => {
    if (!document.body || window.__omMeetingPanel) return;
    const host = document.createElement('aside');
    host.setAttribute('aria-label','meeting AI 控制面板');
    host.style.cssText='all:initial!important;position:fixed!important;right:12px!important;bottom:80px!important;width:min(280px,calc(100vw - 24px))!important;z-index:2147483000!important;display:block!important;';
    const root = host.attachShadow({mode:openShadow ? 'open' : 'closed'});
    const style = document.createElement('style');
    style.textContent=':host{color-scheme:dark}*{box-sizing:border-box}section{font:13px/1.5 system-ui,sans-serif;color:#edf5ff;background:#142136;border:1px solid #526681;border-radius:12px;padding:10px;box-shadow:0 8px 28px #0008}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}h2{font-size:14px;margin:0}button{font:inherit;border:1px solid #657b97;border-radius:7px;padding:6px;color:#fff;background:#253d59;cursor:pointer}button:focus-visible{outline:3px solid #86d4ff;outline-offset:2px}button:disabled{opacity:.5;cursor:default}nav{display:flex;gap:8px;padding-top:10px;margin-top:10px;border-top:1px solid #ffffff18}nav button{flex:1;min-height:34px;padding:6px 10px}p{margin:0 0 4px;overflow-wrap:anywhere}small{display:block;color:#aabbd0;font-size:11px;line-height:1.6}div[role=log]{max-height:min(120px,20vh);overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;background:#0c1524;padding:8px;border-radius:6px;margin-top:6px}div[role=alert]{color:#ffc7b4} [hidden]{display:none!important}';
    const sheet=new CSSStyleSheet();sheet.replaceSync(style.textContent);root.adoptedStyleSheets=[sheet];
    const section=document.createElement('section'), header=document.createElement('header');
    const title=document.createElement('h2'); title.textContent='meeting AI';
    const toggle=document.createElement('button');toggle.textContent='收合';toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','收合 meeting AI 面板');
    const content=document.createElement('div'), status=document.createElement('p'); status.setAttribute('role','status');status.textContent='正在連接本機記錄程序…';
    const health=document.createElement('small'), nav=document.createElement('nav');nav.setAttribute('aria-label','會議記錄控制');
    const makeButton=label=>{const b=document.createElement('button');b.textContent=label;b.disabled=true;nav.append(b);return b;};
    const start=makeButton('開始'), pause=makeButton('暫停'), end=makeButton('結束');
    for (const [button, label] of [[start,'開始記錄'],[pause,'暫停記錄'],[end,'結束記錄']]) {
      button.setAttribute('aria-label',label);
      button.title=label;
    }
    const log=document.createElement('div');log.setAttribute('role','log');log.setAttribute('aria-label','即時逐字稿');log.setAttribute('aria-live','polite');log.textContent='尚未收到字幕；錄音與字幕狀態會分別顯示。';
    const error=document.createElement('div');error.setAttribute('role','alert');
    log.hidden=true;
    let position=null, initialized=false;
    let collapsed=false, drag=null, suppressClick=false;
    const positionPanel=position=>{
      const bounds=host.getBoundingClientRect();
      const left=Math.max(8,Math.min(position.left,innerWidth-bounds.width-8));
      const top=Math.max(8,Math.min(position.top,innerHeight-bounds.height-8));
      host.style.setProperty('left',left+'px','important');
      host.style.setProperty('top',top+'px','important');
      host.style.setProperty('right','auto','important');
      host.style.setProperty('bottom','auto','important');
      return {left,top};
    };
    header.style.cssText='cursor:grab;touch-action:none;user-select:none';
    section.style.maxHeight='calc(100dvh - 16px)';
    section.style.overflow='auto';
    const dragStart=event=>{
      if(event.button!==0 || (!collapsed && event.target.closest('button')))return;
      const bounds=host.getBoundingClientRect();
      drag={pointerId:event.pointerId,x:event.clientX,y:event.clientY,left:bounds.left,top:bounds.top,moved:false};
      suppressClick=false;
      (collapsed?toggle:header).setPointerCapture(event.pointerId);
    };
    header.addEventListener('pointerdown',dragStart);
    header.addEventListener('pointermove',event=>{
      if(!drag || event.pointerId!==drag.pointerId)return;
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
      if(!drag.moved && Math.hypot(dx,dy)<5)return;
      drag.moved=true;
      header.style.cursor='grabbing';
      position=positionPanel({left:drag.left+dx,top:drag.top+dy});
    });
    const finishDrag=event=>{
      if(!drag || event.pointerId!==drag.pointerId)return;
      suppressClick=drag.moved && event.type==='pointerup';
      drag=null;
      header.style.cursor='grab';
      if(header.hasPointerCapture(event.pointerId))header.releasePointerCapture(event.pointerId);
    };
    header.addEventListener('pointerup',finishDrag);
    header.addEventListener('pointercancel',finishDrag);
    header.addEventListener('lostpointercapture',()=>{drag=null;header.style.cursor='grab';});
    const constrainPosition=()=>{
      if(position)position=positionPanel(position);
    };
    window.addEventListener('resize',constrainPosition);
    const resizeObserver=new ResizeObserver(constrainPosition);
    resizeObserver.observe(host);
    const setCollapsed=nextCollapsed=>{
      const anchor=initialized?toggle.getBoundingClientRect():null;
      collapsed=nextCollapsed;
      content.hidden=collapsed;
      title.hidden=collapsed;
      const label=collapsed?'展開':'收合';
      toggle.replaceChildren();
      const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
      icon.setAttribute('viewBox','0 0 24 24');
      icon.setAttribute('width','18');
      icon.setAttribute('height','18');
      icon.setAttribute('aria-hidden','true');
      const arrows=document.createElementNS('http://www.w3.org/2000/svg','path');
      arrows.setAttribute('d',collapsed?'M14 10 20 4M15 4h5v5M10 14 4 20M4 15v5h5':'M20 4 14 10M14 5v5h5M4 20 10 14M5 14h5v5');
      arrows.setAttribute('fill','none');
      arrows.setAttribute('stroke','currentColor');
      arrows.setAttribute('stroke-width','1.7');
      arrows.setAttribute('stroke-linecap','round');
      arrows.setAttribute('stroke-linejoin','round');
      icon.append(arrows);
      toggle.append(icon);
      toggle.style.cssText='display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;padding:6px';
      header.style.marginBottom=collapsed?'0':'12px';
      toggle.title=collapsed?'展開（可拖曳移動）':'收合';
      toggle.setAttribute('aria-expanded',String(!collapsed));
      toggle.setAttribute('aria-label',label+' meeting AI 面板');
      section.style.padding=collapsed?'0':'12px';
      section.style.border=collapsed?'0':'';
      section.style.background=collapsed?'transparent':'';
      section.style.borderRadius=collapsed?'8px':'';
      host.style.setProperty('width',collapsed?'40px':'min(280px,calc(100vw - 24px))','important');
      if(anchor){
        // Keep the same toggle under the pointer. Only viewport clamping may move it.
        const panel=host.getBoundingClientRect(), button=toggle.getBoundingClientRect();
        position=positionPanel({left:anchor.left-(button.left-panel.left),top:anchor.top-(button.top-panel.top)});
      } else {
        const panel=host.getBoundingClientRect();
        position=positionPanel({left:panel.left,top:panel.top});
      }
      initialized=true;
    };
    header.append(title,toggle);content.append(status,health,nav,error,log);section.append(header,content);root.append(section);document.body.append(host);
    let busy=false, stopped=false, signature='', model, actionError='';
    let serial = 0;
    const requests = new Map();
    window.__omPanelReply = (id, result) => requests.get(id)?.(result);
    const request = action => new Promise((resolve, reject) => {
      const id = ++serial;
      const finish = result => {
        clearTimeout(timeout);
        requests.delete(id);
        if (result.error) reject(new Error(result.error));
        else resolve(result.state);
      };
      const timeout = setTimeout(() => finish({error:'本機記錄程序未回應'}), 3500);
      requests.set(id, finish);
      try { window[binding](JSON.stringify({id,action})); }
      catch (error) { finish({error:error.message}); }
    });
    const render=m=>{
      model=m;
      const labels={starting:'準備中',selecting_account:'請在 Google 原生頁選帳號',waiting_login:'等待登入',needs_login:'等待登入',joining:'正在加入',waiting_admission:'等待主持人放行',in_call:'已入會',leaving:'正在結束',transcribing:'正在轉錄',done:'已結束',failed:'記錄失敗'};
      status.textContent=`${labels[m.state] || '準備中'}｜${m.recording ? '記錄中' : '未記錄'}`;
      health.textContent=`${Math.floor(Number(m.audioSeconds || 0)/60)}:${String(Math.floor(Number(m.audioSeconds || 0)%60)).padStart(2,'0')}｜${m.audioPeak > 0 ? '有音訊' : '等待音訊'}｜${m.captionsOn ? '字幕開啟' : '等待字幕'}`;
      start.hidden=!m.canPause;
      start.disabled=busy || m.state!=='in_call' || m.recording || m.ending;
      pause.hidden=!m.canPause; pause.disabled=busy || !m.recording || m.state!=='in_call' || m.ending;
      end.disabled=busy || m.ending || ['done','failed','leaving','transcribing'].includes(m.state);
      const rows=Array.isArray(m.rows)?m.rows:[], next=JSON.stringify(rows);
      log.hidden=rows.length===0;
      if(next!==signature){const nearBottom=log.scrollHeight-log.scrollTop-log.clientHeight<50;log.textContent=rows.map(r=>`${r.speaker || '未知發言者'}${r.pending?'（即時）':''}：${String(r.text || '').slice(0,10000)}`).join('\n\n') || '等待字幕…';signature=next;if(nearBottom)log.scrollTop=log.scrollHeight;}
      error.textContent=m.error || actionError;
    };
    const call=async action=>{
      if(busy)return;busy=true;actionError='';if(model)render(model);error.textContent='';
      try {render(await request(action));}catch(e){actionError='操作失敗：'+String(e.message || e);error.textContent=actionError;}
      finally{busy=false;if(model){const message=error.textContent;render(model);if(message)error.textContent=message;}}
    };
    for(const [button,action] of [[start,'start'],[pause,'pause'],[end,'stop']])button.addEventListener('click',event=>{if(event.isTrusted)void call(action);});
    header.addEventListener('click',event=>{
      if(suppressClick){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}
    },true);
    toggle.addEventListener('click',()=>setCollapsed(!content.hidden));
    setCollapsed(false);
    const tick=async()=>{
      if(stopped)return;
      if(!busy)try {const next=await request('state');if(!busy&&!stopped)render(next);}catch{error.textContent='本機記錄連線中斷，請檢查程序狀態。';start.disabled=pause.disabled=end.disabled=true;}
      if(!stopped)setTimeout(tick,1000);
    };
    window.__omMeetingPanel={host,destroy:()=>{stopped=true;resizeObserver.disconnect();window.removeEventListener('resize',constrainPosition);host.remove();delete window.__omMeetingPanel;}};
    window.addEventListener('pagehide',()=>{stopped=true;},{once:true});void tick();
  };
  if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot,{once:true});
}
