import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useLocation } from 'react-router-dom';
import { ChakraProvider, Button, Box } from '@chakra-ui/react';
import { system } from './theme';
import React from 'react';
import {createRoot} from 'react-dom/client';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '../../assets/style.css';
import './site.css';
import {Dashboard} from './Dashboard';
const base = import.meta.env.BASE_URL;
const raw = import.meta.glob('../../docs/*/*.md',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
type RecordPage = {path:string; title:string; service:string; date:string; summary:string; status:string; body:string; learning:boolean};
const pages:RecordPage[] = Object.entries(raw).map(([file,source])=>{
  const match=source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta=Object.fromEntries((match?.[1]??'').split('\n').map(line=>{const i=line.indexOf(':');return i<0?['','']:[line.slice(0,i).trim(),line.slice(i+1).trim()]}));
  return {path:file.replace('../../','').replace(/\.md$/,'.html'),title:meta.title??file.split('/').at(-1)!,service:meta.service??'',date:meta.record_date??'',summary:meta.summary??'',status:meta.status??'',learning:meta.learning_record==='true',body:source.slice(match?.[0].length??0)};
});
const records=pages.filter(p=>p.learning).sort((a,b)=>b.date.localeCompare(a.date)||a.path.localeCompare(b.path));
const imagePath=base+'assets/images/mongodb-atlas-structure.png';
function Figure(){return <figure className="learning-figure"><img src={imagePath} alt="組織の中にプロジェクト、クラスター、データベース、コレクション、ドキュメントが順に含まれる階層図。右側に接続確認結果と学習キャラクター。" width={1448} height={1086} loading="lazy" decoding="async"/><figcaption>図1：Atlasの管理階層とデータ構造。接続確認結果は2026年12月4日時点。学習用の概念図です。</figcaption><a className="figure-link" href={imagePath}>構造図を原寸で表示する（PNG・約1.6 MB）</a></figure>}
function Nav(){const {pathname}=useLocation();const home=pathname==='/'||pathname==='/index.html';const current=pages.find(p=>'/'+p.path===pathname);return <nav className="learning-nav" aria-label="サービス別学習記録"><Link className="side-link" to="/" aria-current={home?'page':undefined}>学習ホーム{home&&<span className="current-label">現在のページ</span>}</Link><NavLink className="side-link dashboard-nav" to="/dashboard/">ダッシュボード</NavLink><NavLink className="side-link" to="/records/">学習記録一覧</NavLink>{[...new Set(records.map(r=>r.service))].sort().map(service=><section className="side-group" key={service}><p className="side-heading">{service}</p><ul>{records.filter(r=>r.service===service).map(r=><li key={r.path}><Link className="side-link" to={'/'+r.path} aria-current={current?.path===r.path?'page':undefined}>{r.title}{current?.path===r.path&&<span className="current-label">現在のページ</span>}</Link></li>)}</ul></section>)}</nav>}
function Home(){return <><section className="hero" aria-labelledby="hero-title"><p className="eyebrow">MCP 実践ノート</p><h1 id="hero-title">MCPを、使いながら学ぶ。</h1><p>AIと外部サービスをつなぐ仕組みを、実際の操作結果とともに振り返る学習ライブラリです。</p><Link className="button" to="/dashboard/">ダッシュボードを見る</Link><Link className="back" to="/records/">学習記録を見る</Link></section><NextLesson/></>}
function Records(){return <section id="records" tabIndex={-1} className="section" aria-labelledby="records-title"><h1 id="records-title" className="section-heading">実践記録</h1><p className="muted">{records.length} 件の記録。実行済みの結果と未確認事項を区別しています。</p><div className="cards">{records.map(r=><Box as="article" className="record" key={r.path}><p className="eyebrow">{r.service} · <time dateTime={r.date}>{r.date}</time></p><h3><Link className="record-link" to={'/'+r.path}>{r.title}</Link></h3><p>{r.summary}</p><p className="status">状態：{r.status}</p></Box>)}{!records.length&&<p>学習記録はまだありません。</p>}</div></section>}
function NextLesson(){return <section className="next" aria-labelledby="next-title"><h2 id="next-title" className="section-heading">次の学習</h2><p>MongoDB Atlas の無料環境と独自データベースを構築済み。次はドキュメントの登録・検索・更新・削除を学ぶ。</p><a href="https://github.com/mongodb-js/mongodb-mcp-server">MongoDB MCP Server 公式リポジトリ</a></section>}
function RecordDetail({page}:{page:RecordPage}){const parts=page.body.split(/<figure class="learning-figure">[\s\S]*?<\/figure>/g);return <article className="article"><p><Link className="back" to="/records/">← 学習記録一覧へ</Link></p>{!/^\s*# /m.test(page.body)&&<h1>{page.title}</h1>}{parts.map((part,i)=><React.Fragment key={i}>{i>0&&<Figure/>}<Markdown remarkPlugins={[remarkGfm]} skipHtml components={{a:({href,children})=><a href={href?.replace(/\.md(?=($|#))/,'.html')}>{children}</a>,table:({children})=><div className="table-wrap" role="region" aria-label="データ表" tabIndex={0}><table>{children}</table></div>}}>{part}</Markdown></React.Fragment>)}<p><Link className="back" to="/records/">学習記録一覧へ戻る</Link></p></article>}
function Header(){
 const [open,setOpen]=React.useState(false);
 const toggle=React.useRef<HTMLButtonElement>(null);
 const panel=React.useRef<HTMLDivElement>(null);
 const route=useLocation();
 React.useEffect(()=>setOpen(false),[route.key]);
 React.useEffect(()=>{const media=matchMedia('(min-width: 56rem)');const reset=()=>{if(media.matches)setOpen(false)};media.addEventListener('change',reset);return()=>media.removeEventListener('change',reset)},[]);
 function close(){setOpen(false);toggle.current?.focus()}
 return <header className="site-header" onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();close()}}}><div className="wrap header-row"><Link className="brand" to="/" lang="en">MCP <span>Learning Lab</span></Link><nav className="desktop-top-nav" aria-label="メインナビゲーション"><ul><li><NavLink className="nav-link" to="/dashboard/">ダッシュボード</NavLink></li><li><NavLink className="nav-link" to="/records/">学習記録</NavLink></li><li><a className="nav-link" href="https://github.com/iwasaki-hub/mcp">GitHub</a></li></ul></nav><Button unstyled ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(v=>!v)}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M3 6h18M3 12h18M3 18h18"/>}</svg>{open?'閉じる':'メニュー'}</Button></div><div ref={panel} id="mobile-menu" className="wrap mobile-menu" hidden={!open} onClick={e=>{const link=(e.target as HTMLElement).closest('a');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;setOpen(false)}}><Nav/><a className="side-link" href="https://github.com/iwasaki-hub/mcp">GitHub</a></div></header>
}
function HomeRoute(){const {hash}=useLocation();return hash==='#dashboard'?<Navigate to="/dashboard/" replace/>:hash==='#records'?<Navigate to="/records/" replace/>:<Home/>}
function Missing(){return <><h1>ページが見つかりません</h1><Link to="/">学習ホームへ戻る</Link></>}
function App(){
 const route=useLocation();
 const previous=React.useRef(route.key);
 React.useEffect(()=>{
 const path=route.pathname;
 const title=path==='/'||path==='/index.html'?'学習ホーム':path.replace(/\/$/,'')==='/dashboard'?'学習ダッシュボード':path.replace(/\/$/,'')==='/records'?'学習記録一覧':pages.find(p=>'/'+p.path===path)?.title??'ページが見つかりません';
 document.title=title+' | MCP Learning Lab';
 if(previous.current!==route.key){previous.current=route.key;window.scrollTo(0,0);document.getElementById('main')?.focus({preventScroll:true});}
 },[route.key,route.pathname]);
 return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();}}>本文へ移動</a><Header/><div className="wrap learning-shell"><aside className="learning-sidebar" aria-label="学習メニュー"><div className="desktop-learning-nav"><p className="sidebar-title">学習メニュー</p><Nav/></div></aside><main id="main" className="learning-main" tabIndex={-1}><Routes><Route path="/" element={<HomeRoute/>}/><Route path="/index.html" element={<HomeRoute/>}/><Route path="/dashboard/" element={<Dashboard records={records} base={base}/>}/><Route path="/records/" element={<Records/>}/>{pages.map(p=><Route key={p.path} path={'/'+p.path} element={<RecordDetail page={p}/>}/>)}<Route path="*" element={<Missing/>}/></Routes></main></div><footer className="wrap">MCP 実践・学習記録 · <a href="https://github.com/iwasaki-hub/mcp">ソースコード</a></footer></>
}
createRoot(document.getElementById('root')!).render(<ChakraProvider value={system}><BrowserRouter basename={base.replace(/\/$/,'')}><App/></BrowserRouter></ChakraProvider>);
