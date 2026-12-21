(function(){
  'use strict';
  const M=DashboardModel,$=id=>document.getElementById(id),fmt=n=>Number(n).toLocaleString('en-US');
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const dataControls=['query','category','from','to','reset','undated','grain','topics','useQuery','zoomOut','zoomIn','fit'];
  let dataset=null, filtered=[], graphData=null, page=0, selected=null, job=0;
  const perPage=15, canvas=$('graphCanvas'),ctx=canvas.getContext('2d');
  let positions=new Map(), viewport={x:0,y:0,scale:1},drag=null,graphWidth=0,graphHeight=0;
  function authActive(){return !!window.AHNAuth?.signedIn?.();}
  function syncAuth(){
    const on=authActive();
    $('workspace').hidden=!on;$('loginView').hidden=on;
    if(!on&&dataset)clear();
    if(on){requestAnimationFrame(resizeGraph);}
  }
  $('loginButton').addEventListener('click',()=>window.AHNAuth?.open?.());
  document.addEventListener('ahn-signed-in',syncAuth);
  window.addEventListener('storage',syncAuth);
  window.addEventListener('focus',syncAuth);
  // Sign-out in another tab or session expiration should clear imported data.
  setInterval(syncAuth,30000);
  function status(text,error=false){$('status').classList.toggle('error',error);$('status').lastElementChild.textContent=text;}
  function enable(on){dataControls.forEach(k=>$(k).disabled=!on);$('clearData').disabled=!on;}
  function resetControls(){
    $('query').value='';$('category').value='All';$('from').value='';$('to').value='';$('undated').checked=true;page=0;
  }
  function clear(){
    job++;dataset=null;filtered=[];graphData=null;positions.clear();selected=null;page=0;viewport={x:0,y:0,scale:1};
    $('file').value='';$('topics').value='';resetControls();
    $('sourceList').replaceChildren(el('p','', 'No workbook loaded.'));
    for(const id of ['mTotal','mPost','mComment','mRows','donutTotal'])$(id).textContent='—';
    $('donut').style.background='#e4e9ee';$('trendNote').textContent='';$('filterSummary').textContent='Waiting for source data';
    $('timelineChart').replaceChildren(el('div','empty','Load a workbook to see time-series data'));
    $('categoryList').replaceChildren(el('div','empty small','Awaiting data'));
    $('tableBody').replaceChildren(emptyRow('Load your workbook to begin'));
    $('tableCount').textContent='0 records';$('pageLabel').textContent='No records';$('previous').disabled=$('next').disabled=true;
    $('graphEmpty').hidden=false;$('graphSummary').textContent='No graph loaded.';$('graphDetails').replaceChildren();drawGraph();enable(false);
    status('Choose your original .xlsx workbook to begin. Data is processed in this tab only.');
  }
  $('clearData').addEventListener('click',clear);
  $('file').addEventListener('change',async e=>{
    if(!authActive()){clear();syncAuth();return;}
    const file=e.target.files?.[0];if(!file)return;
    const id=++job;status('Reading the workbook locally…');enable(false);
    try{
      const wb=await LocalXlsx.readWorkbook(await file.arrayBuffer());
      const projected=M.project(wb);
      if(id!==job||!authActive())return;
      dataset=projected;resetControls();$('topics').value='';positions.clear();selected=null;
      const rows=dataset.rowsBySheet.map(s=>{let row=el('div','source-row');row.append(el('span','',s.sheet+' · '+s.kind.replace(' rows','')),el('b','',fmt(s.count)));return row;});
      $('sourceList').replaceChildren(...rows);
      status('Workbook loaded locally · '+fmt(dataset.totalRows)+' nonempty source rows · '+fmt(dataset.docs.length)+' text-bearing content records'+(dataset.undated?' · '+fmt(dataset.undated)+' undated':'')+'.');
      enable(true);$('file').value='';render();
    }catch(err){if(id!==job)return;clear();status('Could not read workbook: '+(err?.message||'invalid XLSX file'),true);}
  });
  const filters=()=>({query:$('query').value,category:$('category').value,from:$('from').value,to:$('to').value,includeUndated:$('undated').checked});
  function rerender(){if(!dataset||!authActive())return;page=0;render();}
  for(const id of ['query','category','from','to','undated'])$(id).addEventListener(id==='query'?'input':'change',rerender);
  $('reset').addEventListener('click',()=>{resetControls();rerender();});
  $('grain').addEventListener('change',()=>dataset&&renderTimeline());
  $('topics').addEventListener('input',()=>dataset&&renderGraph());
  $('useQuery').addEventListener('click',()=>{$('topics').value=$('query').value;renderGraph();});
  function chooseCategory(cat){$('category').value=$('category').value===cat?'All':cat;rerender();}
  function render(){
    const f=filters();filtered=M.filter(dataset.docs,f);
    const o=M.overview(filtered);
    $('mTotal').textContent=fmt(o.total);$('mPost').textContent=fmt(o.Post);$('mComment').textContent=fmt(o.Comment);$('mRows').textContent=fmt(dataset.totalRows);
    $('filterSummary').textContent=fmt(filtered.length)+' of '+fmt(dataset.docs.length)+' content records'+(f.query?' · Keyword: '+f.query:'')+(f.category!=='All'?' · '+f.category:'')+(f.from||f.to?' · Date range':'')+(o.undated?' · '+fmt(o.undated)+' undated':'');
    renderTimeline();renderComposition(o);renderGraph();renderTable();
  }
  function setDateBucket(key,grain){
    let start=grain==='month'?key+'-01':key,end=start;
    if(grain==='week'){const d=new Date(start+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+6);end=d.toISOString().slice(0,10);}
    if(grain==='month'){const d=new Date(start+'T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+1);d.setUTCDate(0);end=d.toISOString().slice(0,10);}
    $('from').value=start;$('to').value=end;rerender();
  }
  function renderTimeline(){
    const grain=$('grain').value,bins=M.trend(filtered,grain);
    $('timelineChart').replaceChildren();
    $('trendNote').textContent=bins.length?fmt(filtered.filter(x=>x.date).length)+' dated · '+bins.length+' periods':'No dated results';
    if(!bins.length){$('timelineChart').append(el('div','empty','No dated records for the current filters.'));return;}
    const max=Math.max(...bins.map(b=>b.Post+b.Comment),1),wrap=el('div','bars');
    wrap.style.minWidth=Math.max(100,bins.length*32/$('timelineChart').clientWidth*100)+'%';
    bins.forEach((b,i)=>{
      const total=b.Post+b.Comment,button=el('button','bar-col');
      button.type='button';button.title=b.key+' · '+fmt(total)+' records';button.setAttribute('aria-label','Filter '+b.key+', '+fmt(total)+' records');
      const stack=el('span','bar-stack');stack.style.height=(total/max*93)+'%';
      const post=el('span','bar-post'),comment=el('span','bar-comment');post.style.height=(b.Post/total*100)+'%';comment.style.height=(b.Comment/total*100)+'%';
      stack.append(post,comment);button.append(stack);if(bins.length<=15||i%Math.ceil(bins.length/15)===0)button.append(el('span','bar-label',grain==='month'?b.key:b.key.slice(5)));
      button.addEventListener('click',()=>setDateBucket(b.key,grain));wrap.append(button);
    });$('timelineChart').append(wrap);
  }
  function renderComposition(o){
    $('donutTotal').textContent=fmt(o.total);
    $('donut').style.background=o.total?'conic-gradient(var(--post) 0 '+o.Post/o.total*100+'%, var(--comment) 0 100%)':'#e4e9ee';
    $('categoryList').replaceChildren(...['Post','Comment'].map(cat=>{
      const button=el('button','category-row');const title=el('span');title.append(el('i','swatch '+cat.toLowerCase()),el('span','',cat+'s'));
      button.append(title,el('strong','',fmt(o[cat])));button.addEventListener('click',()=>chooseCategory(cat));return button;
    }));
  }
  function emptyRow(text){const row=el('tr'),td=el('td','empty',text);td.colSpan=4;row.append(td);return row;}
  function renderTable(){
    const maxPage=Math.max(0,Math.ceil(filtered.length/perPage)-1);page=Math.min(page,maxPage);
    const rows=filtered.slice(page*perPage,(page+1)*perPage).map(d=>{
      const tr=el('tr');const cat=el('td');cat.append(el('span','tag '+d.category.toLowerCase(),d.category));
      tr.append(el('td','',d.id),el('td','',d.date||'Undated'),cat,el('td','',d.text));return tr;
    });
    $('tableBody').replaceChildren(...(rows.length?rows:[emptyRow('No content records match the current filters.')]));
    $('tableCount').textContent=fmt(filtered.length)+' records';
    $('pageLabel').textContent=filtered.length?'Showing '+fmt(page*perPage+1)+'–'+fmt(Math.min((page+1)*perPage,filtered.length))+' of '+fmt(filtered.length):'No matching records';
    $('previous').disabled=page===0;$('next').disabled=page===maxPage;
  }
  $('previous').addEventListener('click',()=>{if(page>0){page--;renderTable();}});
  $('next').addEventListener('click',()=>{if((page+1)*perPage<filtered.length){page++;renderTable();}});
  function resizeGraph(){
    const rect=canvas.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    graphWidth=rect.width;graphHeight=rect.height;
    const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(graphWidth*dpr);canvas.height=Math.round(graphHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);drawGraph();
  }
  new ResizeObserver(resizeGraph).observe(canvas);
  function renderGraph(){
    const newGraph=M.graph(filtered,$('topics').value||$('query').value);
    const oldIds=graphData?.nodes.map(n=>n.id+':'+n.label).join('|')||'';
    const newIds=newGraph.nodes.map(n=>n.id+':'+n.label).join('|');
    graphData=newGraph;
    if(oldIds!==newIds||!positions.size){positions.clear();selected=null;fitGraph();}
    if(selected&&!graphData.nodes.some(n=>n.id===selected))selected=null;
    $('graphEmpty').hidden=true;drawGraph();renderInspector();
  }
  function fitGraph(){
    if(!graphData)return;
    const nodes=graphData.nodes;viewport={x:0,y:0,scale:1};positions.clear();
    const w=graphWidth||600,h=graphHeight||325;
    const categories=nodes.filter(n=>n.kind==='category'),topics=nodes.filter(n=>n.kind==='topic');
    categories.forEach((n,i)=>positions.set(n.id,{x:w*(i===0?.28:.72),y:topics.length?h*.34:h*.48}));
    topics.forEach((n,i)=>positions.set(n.id,{x:w*(.13+.74*(i+.5)/topics.length),y:h*(i%2?.76:.68)}));
    drawGraph();
  }
  function nodeRadius(n){return n.kind==='category'?31:23;}
  function drawGraph(){
    if(!ctx||!graphWidth)return;ctx.clearRect(0,0,graphWidth,graphHeight);
    if(!graphData)return;
    ctx.save();ctx.translate(viewport.x,viewport.y);ctx.scale(viewport.scale,viewport.scale);
    const max=Math.max(1,...graphData.edges.map(e=>e.count));
    for(const e of graphData.edges){
      const a=positions.get(e.a),b=positions.get(e.b);if(!a||!b)continue;
      ctx.strokeStyle=selected&&(e.a===selected||e.b===selected)?'#126d86':'#9bb5c2';ctx.globalAlpha=selected&&e.a!==selected&&e.b!==selected?.25:.85;
      ctx.lineWidth=1.25+6*Math.sqrt(e.count/max);
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.globalAlpha=1;
      const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
      ctx.font='600 10px system-ui';const value=fmt(e.count);const ww=ctx.measureText(value).width+12;
      ctx.fillStyle='#fff';ctx.fillRect(x-ww/2,y-9,ww,18);ctx.fillStyle='#4f6f7e';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,x,y);
    }
    for(const n of graphData.nodes){
      const p=positions.get(n.id);if(!p)continue;
      const r=nodeRadius(n);
      if(selected===n.id){ctx.beginPath();ctx.arc(p.x,p.y,r+5,0,Math.PI*2);ctx.strokeStyle='#238999';ctx.lineWidth=2;ctx.stroke();}
      ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);
      ctx.fillStyle=n.id==='Post'?'#247b9f':n.id==='Comment'?'#d28f45':'#f1c489';ctx.fill();
      ctx.fillStyle=n.kind==='category'?'#fff':'#574520';ctx.font='700 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(n.kind==='category'?fmt(graphData.counts[n.id]):'●',p.x,p.y);
      const label=n.label.length>22?n.label.slice(0,20)+'…':n.label;
      ctx.font='600 11px system-ui';ctx.fillStyle='#34505e';ctx.fillText(label,p.x,p.y+r+13);
    }
    ctx.restore();
  }
  function renderInspector(){
    const nodes=graphData.nodes,edges=graphData.edges,lookup=new Map(nodes.map(n=>[n.id,n]));
    const focus=lookup.get(selected);
    const visible=focus?edges.filter(e=>e.a===selected||e.b===selected):edges;
    $('graphSummary').textContent=focus?focus.label+' · '+visible.length+' linked topics/categories':nodes.length+' nodes · '+edges.length+' evidence links';
    const rows=visible.map(e=>{
      const a=lookup.get(e.a),b=lookup.get(e.b),item=el('div','link-item');const left=el('span','',a.label+' ↔ '+b.label);
      left.title=e.label;item.append(left,el('b','',fmt(e.count)));return item;
    });
    $('graphDetails').replaceChildren(...(rows.length?rows:[el('p','', 'No matching evidence links in this view.')]));
    if(focus?.kind==='category'){const button=el('button','button secondary','Filter '+focus.label);button.addEventListener('click',()=>chooseCategory(focus.id));$('graphDetails').append(button);}
  }
  function point(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
  function world(p){return{x:(p.x-viewport.x)/viewport.scale,y:(p.y-viewport.y)/viewport.scale};}
  function nodeAt(p){if(!graphData)return null;const w=world(p);return [...graphData.nodes].reverse().find(n=>{const v=positions.get(n.id);return v&&Math.hypot(w.x-v.x,w.y-v.y)<nodeRadius(n)+5;})||null;}
  canvas.addEventListener('pointerdown',e=>{if(!graphData)return;const p=point(e),node=nodeAt(p);drag={start:p,last:p,node,moved:false};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing';});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;const p=point(e),dx=p.x-drag.last.x,dy=p.y-drag.last.y;drag.moved=drag.moved||Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>4;
    if(drag.node){const pos=positions.get(drag.node.id);pos.x+=dx/viewport.scale;pos.y+=dy/viewport.scale;}else{viewport.x+=dx;viewport.y+=dy;}
    drag.last=p;drawGraph();});
  function endDrag(){if(!drag)return;if(!drag.moved){selected=drag.node?.id||null;renderInspector();}drag=null;canvas.style.cursor='grab';drawGraph();}
  canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
  function zoom(factor,p={x:graphWidth/2,y:graphHeight/2}){if(!graphData)return;const w=world(p),scale=Math.min(3,Math.max(.35,viewport.scale*factor));viewport={scale,x:p.x-w.x*scale,y:p.y-w.y*scale};drawGraph();}
  canvas.addEventListener('wheel',e=>{if(!graphData)return;e.preventDefault();zoom(e.deltaY<0?1.1:1/1.1,point(e));},{passive:false});
  $('zoomIn').addEventListener('click',()=>zoom(1.2));$('zoomOut').addEventListener('click',()=>zoom(1/1.2));$('fit').addEventListener('click',fitGraph);
  document.querySelectorAll('[data-section]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-section]').forEach(b=>b.classList.toggle('active',b===button));$(button.dataset.section).scrollIntoView({behavior:'smooth',block:'start'});}));
  syncAuth();enable(false);
})();
