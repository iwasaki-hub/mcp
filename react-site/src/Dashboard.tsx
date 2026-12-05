import { Link } from 'react-router-dom';
import { Box, NativeSelect } from '@chakra-ui/react';
import React from 'react';
type Lesson = {path:string; title:string; service:string; date:string};
const storageKey='mcp-learning-progress-v1';
type State='未学習'|'学習中'|'学習済み';
const states:State[]=['未学習','学習中','学習済み'];
function load():Record<string,State>{try{const data=JSON.parse(localStorage.getItem(storageKey)??'{}');return data && typeof data==='object' && !Array.isArray(data)?data:{}}catch{return {}}}
export function Dashboard({records,base}:{records:Lesson[];base:string}){
 const [progress,setProgress]=React.useState(load);
 const [notice,setNotice]=React.useState('');
 const state=(path:string):State=>states.includes(progress[path])?progress[path]:'未学習';
 const counts=states.map(s=>records.filter(r=>state(r.path)===s).length);
 const percent=records.length?Math.round(counts[2]/records.length*100):0;
 function change(path:string,value:State){const next={...progress,[path]:value};setProgress(next);try{localStorage.setItem(storageKey,JSON.stringify(next));setNotice('学習状態をこのブラウザに保存しました。')}catch{setNotice('保存できませんでした。この画面内だけで反映しています。ブラウザの保存設定を確認してください。')}}
 const services=[...new Set(records.map(r=>r.service))].sort();
 return <section id="dashboard" tabIndex={-1} className="dashboard" aria-labelledby="dashboard-title"><h1 id="dashboard-title">学習ダッシュボード</h1><p className="muted">記事ごとの自己学習状況です。実践記録の実行結果とは別に管理します。</p><dl className="dashboard-stats">{['登録記事','学習済み','学習中','未学習'].map((label,i)=><Box key={label}><dt>{label}</dt><dd>{[records.length,counts[2],counts[1],counts[0]][i]}<small> 件</small></dd></Box>)}</dl><div className="dashboard-progress"><p><strong>学習達成率 {percent}%</strong>（{counts[2]} / {records.length} 件）</p><progress aria-label="学習達成率" max={100} value={percent}/></div><h3>サービス別の学習状況</h3>{services.map(service=><section className="dashboard-service" key={service}><h4>{service}</h4><p className="muted">{records.filter(r=>r.service===service&&state(r.path)==='学習済み').length} / {records.filter(r=>r.service===service).length} 件 学習済み</p><ul>{records.filter(r=>r.service===service).map(r=><li key={r.path}><Link to={'/'+r.path}>{r.title}</Link><label>学習状態<span className="dashboard-sr">：{r.title}</span><NativeSelect.Root unstyled><NativeSelect.Field value={state(r.path)} onChange={e=>change(r.path,e.target.value as State)}>{states.map(s=><option key={s}>{s}</option>)}</NativeSelect.Field></NativeSelect.Root></label></li>)}</ul></section>)}{!records.length&&<p>登録された学習記事はまだありません。</p>}<p className="muted">進捗はこのブラウザにのみ保存されます。端末間同期はありません。</p><p role="status">{notice}</p></section>
}
