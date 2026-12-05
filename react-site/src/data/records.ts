const raw = import.meta.glob('../../../docs/*/*.md',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
export type RecordPage = {path:string; title:string; service:string; date:string; summary:string; status:string; body:string; learning:boolean};
export const pages:RecordPage[] = Object.entries(raw).map(([file,source])=>{
  const match=source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta=Object.fromEntries((match?.[1]??'').split('\n').map(line=>{const i=line.indexOf(':');return i<0?['','']:[line.slice(0,i).trim(),line.slice(i+1).trim()]}));
  return {path:file.replace('../../../','').replace(/\.md$/,'.html'),title:meta.title??file.split('/').at(-1)!,service:meta.service??'',date:meta.record_date??'',summary:meta.summary??'',status:meta.status??'',learning:meta.learning_record==='true',body:source.slice(match?.[0].length??0)};
});
export const records=pages.filter(p=>p.learning).sort((a,b)=>b.date.localeCompare(a.date)||a.path.localeCompare(b.path));
