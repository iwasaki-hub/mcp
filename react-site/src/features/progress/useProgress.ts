import React from 'react';
const storageKey='mcp-learning-progress-v1';
export type State='未学習'|'学習中'|'学習済み';
export const states:State[]=['未学習','学習中','学習済み'];
function load():Record<string,State>{try{const data=JSON.parse(localStorage.getItem(storageKey)??'{}');return data && typeof data==='object' && !Array.isArray(data)?data:{}}catch{return {}}}
export function useProgress(records:{path:string}[]){
 const [progress,setProgress]=React.useState(load);
 const [notice,setNotice]=React.useState('');
 const state=(path:string):State=>states.includes(progress[path])?progress[path]:'未学習';
 const counts=states.map(s=>records.filter(r=>state(r.path)===s).length);
 const percent=records.length?Math.round(counts[2]/records.length*100):0;
 function change(path:string,value:State){const next={...progress,[path]:value};setProgress(next);try{localStorage.setItem(storageKey,JSON.stringify(next));setNotice('学習状態をこのブラウザに保存しました。')}catch{setNotice('保存できませんでした。この画面内だけで反映しています。ブラウザの保存設定を確認してください。')}}
 return {state,counts,percent,change,notice};
}
