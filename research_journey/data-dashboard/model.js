/* A privacy-conscious projection of locally loaded source records, no identity graph. */
(function(root){
  'use strict';
  const present=v=>v!==null&&v!==undefined&&String(v).trim()!=='';
  function dateOnly(value,date1904=false){
    if(typeof value==='number'){
      if(!Number.isFinite(value)||value<1||value>100000)return null;
      // Excel's 1900 leap-year bug is accounted for after February 1900.
      let offset=date1904?Date.UTC(1904,0,1):Date.UTC(1899,11,31);
      let days=Math.floor(value);if(!date1904&&days>=60)days--;
      return new Date(offset+days*86400000).toISOString().slice(0,10);
    }
    if(typeof value!=='string')return null;
    const s=value.trim(), d=s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/),
      iso=s.match(/^(\d{4})-(\d\d)-(\d\d)(?:T.*|\s.*)?$/);
    if(!d&&!iso)return null;
    const [y,m,day]=d?[Number(d[3]),Number(d[2]),Number(d[1])]:[Number(iso[1]),Number(iso[2]),Number(iso[3])];
    if(y<1900||y>2100)return null;
    const test=new Date(Date.UTC(y,m-1,day));
    if(test.getUTCFullYear()!==y||test.getUTCMonth()!==m-1||test.getUTCDate()!==day)return null;
    return test.toISOString().slice(0,10);
  }
  function project(workbook){
    const rowsBySheet=[], docs=[];let totalRows=0,seq=0,pairSeq=0;
    for(const sheet of workbook.sheets){
      const header=sheet.rows[0]||[], cols=new Map(Array.from(header,(v,i)=>[String(v??'').trim().toLowerCase(),i]));
      const content=sheet.name.toLowerCase()==='sheet1';
      const kind=content?'Content rows':sheet.name.toLowerCase()==='cdr'?'Contact rows':'Registry rows';
      let count=0;
      if(content)for(const required of ['post text','date of post','comments','commenter date of comment']){
        if(!cols.has(required))throw Error('Sheet1 is missing '+required+'.');
      }
      for(const row of sheet.rows.slice(1)){
        if(!row.some(present))continue;count++;
        if(!content)continue;
        const pair=++pairSeq;
        for(const [category,textCol,dateCol] of [['Post','post text','date of post'],['Comment','comments','commenter date of comment']]){
          const value=row[cols.get(textCol)];if(!present(value))continue;
          const text=String(value);
          docs.push({id:'R-'+String(++seq).padStart(4,'0'),category,pair,date:dateOnly(row[cols.get(dateCol)],workbook.date1904),text});
        }
      }
      totalRows+=count;rowsBySheet.push({sheet:sheet.name,kind,count});
    }
    let dates=docs.map(d=>d.date).filter(Boolean).sort();
    return {docs,rowsBySheet,totalRows,firstDate:dates[0]||'',lastDate:dates.at(-1)||'',undated:docs.length-dates.length};
  }
  // Quoted phrases and terms use AND; no hidden inference, scoring, or person labels.
  function terms(q){
    return Array.from(new Set((String(q||'').match(/"[^"]+"|[^\s,]+/gu)||[])
      .map(x=>x.replace(/^"|"$/g,'').normalize('NFKC').trim().toLocaleLowerCase()).filter(Boolean))).slice(0,12);
  }
  const normalized=s=>String(s||'').normalize('NFKC').toLocaleLowerCase();
  function filter(docs,{query='',category='All',from='',to='',includeUndated=true}={}){
    const ts=terms(query);
    return docs.filter(d=>{
      if(category!=='All'&&d.category!==category)return false;
      if(!d.date){if(!includeUndated||from||to)return false;}
      else if((from&&d.date<from)||(to&&d.date>to))return false;
      if(!ts.length)return true;
      const body=normalized(d.text);
      return ts.every(t=>body.includes(t));
    });
  }
  function bucket(date,granularity){
    if(granularity==='month')return date.slice(0,7);
    if(granularity==='week'){const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
    return date;
  }
  function trend(docs,granularity='day'){
    const m=new Map();
    for(const d of docs){if(!d.date)continue;const key=bucket(d.date,granularity);if(!m.has(key))m.set(key,{key,Post:0,Comment:0});m.get(key)[d.category]++;}
    return Array.from(m.values()).sort((a,b)=>a.key.localeCompare(b.key));
  }
  function overview(docs){return {total:docs.length,Post:docs.filter(d=>d.category==='Post').length,Comment:docs.filter(d=>d.category==='Comment').length,undated:docs.filter(d=>!d.date).length};}
  // Edges describe topic/category co-occurrence in content records, never
  // subject identities, contact pairs, or personal relationships.
  function graph(docs,query){
    const selected=terms(query).slice(0,6);
    const nodes=[{id:'Post',label:'Posts',kind:'category'},{id:'Comment',label:'Comments',kind:'category'}];
    selected.forEach((t,i)=>nodes.push({id:'term'+i,label:t,kind:'topic'}));
    const edges=[];const counts=overview(docs);
    const paired=new Map();for(const d of docs){if(!paired.has(d.pair))paired.set(d.pair,new Set());paired.get(d.pair).add(d.category);}
    const sameRow=Array.from(paired.values()).filter(v=>v.size===2).length;
    if(sameRow)edges.push({a:'Post',b:'Comment',count:sameRow,kind:'source',label:'Spreadsheet rows with both matching post and comment content'});
    for(let i=0;i<selected.length;i++){
      for(const cat of ['Post','Comment']){
        const n=docs.filter(d=>d.category===cat&&normalized(d.text).includes(selected[i])).length;
        if(n)edges.push({a:'term'+i,b:cat,count:n,kind:'match',label:'Records containing topic'});
      }
      for(let j=i+1;j<selected.length;j++){
        const n=docs.filter(d=>{const t=normalized(d.text);return t.includes(selected[i])&&t.includes(selected[j]);}).length;
        if(n)edges.push({a:'term'+i,b:'term'+j,count:n,kind:'cooccurrence',label:'Topics found in the same record'});
      }
    }
    return {nodes,edges,counts};
  }
  root.DashboardModel={project,dateOnly,terms,filter,trend,overview,graph};
})(globalThis);
