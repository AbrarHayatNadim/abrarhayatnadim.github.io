/* Local-only, dependency-free XLSX reader. It never sends workbook data over the network. */
(function (root) {
  'use strict';
  const decoder = new TextDecoder('utf-8');
  const u16 = (v, p) => v.getUint16(p, true);
  const u32 = (v, p) => v.getUint32(p, true);
  const MAX_FILE = 24 * 1024 * 1024, MAX_ENTRY = 64 * 1024 * 1024;
  function parseXml(bytes) {
    const x = new DOMParser().parseFromString(decoder.decode(bytes), 'application/xml');
    if (x.getElementsByTagName('parsererror').length) throw Error('Invalid workbook XML.');
    return x;
  }
  const all = (node, name) => Array.from(node.getElementsByTagNameNS('*', name));
  const first = (node, name) => all(node, name)[0] || null;
  function normalizePath(base, relative) {
    const result = [];
    for(const p of (relative.startsWith('/') ? relative.slice(1) : base + '/' + relative).split('/')) {
      if (p === '..') result.pop(); else if (p && p !== '.') result.push(p);
    }
    return result.join('/');
  }
  async function unpack(buffer) {
    if (buffer.byteLength > MAX_FILE) throw Error('The workbook is larger than 24 MB.');
    const v = new DataView(buffer);
    let eocd = -1;
    for(let p = buffer.byteLength - 22; p >= Math.max(0, buffer.byteLength - 65557); p--) {
      if (u32(v,p) === 0x06054b50 && p + 22 + u16(v,p+20) === buffer.byteLength) { eocd=p; break; }
    }
    if (eocd < 0) throw Error('This is not a supported XLSX file.');
    const count = u16(v,eocd+10), entries = new Map();
    let pos = u32(v,eocd+16);
    if(count > 5000) throw Error('Workbook contains too many archive entries.');
    for(let i=0;i<count;i++) {
      if (pos+46>buffer.byteLength || u32(v,pos)!==0x02014b50) throw Error('Workbook archive is damaged.');
      const method=u16(v,pos+10), compressed=u32(v,pos+20), size=u32(v,pos+24),
        nameLen=u16(v,pos+28), extra=u16(v,pos+30), comment=u16(v,pos+32), offset=u32(v,pos+42);
      if(pos+46+nameLen+extra+comment>buffer.byteLength) throw Error('Invalid archive member.');
      const name=decoder.decode(new Uint8Array(buffer,pos+46,nameLen));
      entries.set(name,{method,compressed,size,offset});
      pos+=46+nameLen+extra+comment;
    }
    const cache=new Map();
    let budget=0;
    return async function read(name) {
      if(cache.has(name)) return cache.get(name);
      const entry=entries.get(name);
      if(!entry) return null;
      const {offset,method,compressed,size}=entry;
      if(size>MAX_ENTRY || budget+size>128*1024*1024 || offset+30>buffer.byteLength ||
         u32(v,offset)!==0x04034b50) throw Error('Unsupported or oversized workbook entry.');
      budget+=size;
      const start=offset+30+u16(v,offset+26)+u16(v,offset+28);
      if(start+compressed>buffer.byteLength) throw Error('Workbook archive is truncated.');
      const chunk=new Uint8Array(buffer,start,compressed);
      let result;
      if(method===0) result=chunk;
      else if(method===8) {
        if(typeof DecompressionStream==='undefined') throw Error('Use a recent Chrome, Edge, or Firefox browser.');
        const reader=new Blob([chunk]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
        const pieces=[]; let total=0;
        try { while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>size||total>MAX_ENTRY)throw Error('Invalid expanded entry length.');pieces.push(value);} } finally { await reader.cancel().catch(()=>{}); }
        result=new Uint8Array(total);let at=0;for(const p of pieces){result.set(p,at);at+=p.length;}
      } else throw Error('Unsupported ZIP compression.');
      if(result.length!==size)throw Error('Invalid archive length.');
      cache.set(name,result);return result;
    };
  }
  function colIndex(reference) {
    const letters=String(reference||'').match(/^[A-Z]+/i)?.[0]||'A';
    let n=0;for(const c of letters.toUpperCase()) n=n*26+c.charCodeAt(0)-64;return n-1;
  }
  function textRun(node){return all(node,'t').map(t=>t.textContent||'').join('');}
  async function readWorkbook(buffer) {
    const read=await unpack(buffer), wbData=await read('xl/workbook.xml'), relData=await read('xl/_rels/workbook.xml.rels');
    if(!wbData||!relData) throw Error('Required workbook files are missing.');
    const wb=parseXml(wbData), rel=parseXml(relData);
    const relationships=new Map(all(rel,'Relationship').filter(n=>n.getAttribute('TargetMode')!=='External')
      .map(n=>[n.getAttribute('Id'),normalizePath('xl',n.getAttribute('Target')||'')]));
    const sharedData=await read('xl/sharedStrings.xml'), shared=sharedData?all(parseXml(sharedData),'si').map(textRun):[];
    const flag=first(wb,'workbookPr')?.getAttribute('date1904');
    const date1904=flag==='1'||flag==='true';
    const sheets=[];
    for(const s of all(wb,'sheet')) {
      const name=s.getAttribute('name')||'Sheet';
      if(!['sheet1','cdr','nid'].includes(name.toLowerCase())) continue;
      const id=s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id');
      const path=relationships.get(id), bytes=path&&await read(path);
      if(!bytes)throw Error('Worksheet data is missing.');
      const rows=[];
      for(const row of all(parseXml(bytes),'row')) {
        const cells=[];let fallback=0;
        for(const c of all(row,'c')) {
          const index=c.hasAttribute('r')?colIndex(c.getAttribute('r')):fallback;fallback=index+1;
          if(index>10000)throw Error('Unsupported worksheet column.');
          const type=c.getAttribute('t'), raw=first(c,'v')?.textContent;
          let value=null;
          if(type==='inlineStr')value=textRun(c);
          else if(type==='s'&&raw!=null)value=shared[Number(raw)]??'';
          else if(type==='b')value=raw==='1';
          else if(type==='str'||type==='d'||type==='e')value=raw??null;
          else if(raw!=null&&raw!=='')value=Number.isFinite(Number(raw))?Number(raw):raw;
          if(value!==null&&value!=='')cells[index]=value;
        }
        rows.push(cells);
      }
      sheets.push({name,rows});
    }
    if(!sheets.some(s=>s.name.toLowerCase()==='sheet1'))throw Error('Sheet1 is missing.');
    return {sheets,date1904};
  }
  root.LocalXlsx={readWorkbook};
})(globalThis);
