import { Box } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { records } from '../data/records';
export function Records(){return <section id="records" tabIndex={-1} className="section" aria-labelledby="records-title"><h1 id="records-title" className="section-heading">実践記録</h1><p className="muted">{records.length} 件の記録。実行済みの結果と未確認事項を区別しています。</p><div className="cards">{records.map(r=><Box as="article" className="record" key={r.path}><p className="eyebrow">{r.service} · <time dateTime={r.date}>{r.date}</time></p><h3><Link className="record-link" to={'/'+r.path}>{r.title}</Link></h3><p>{r.summary}</p><p className="status">状態：{r.status}</p></Box>)}{!records.length&&<p>学習記録はまだありません。</p>}</div></section>}
