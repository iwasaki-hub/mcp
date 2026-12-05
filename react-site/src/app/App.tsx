import React from 'react';
import { useLocation } from 'react-router-dom';
import { pages } from '../data/records';
import { Header } from '../layout/Header';
import { Nav } from '../layout/Navigation';
import { AppRoutes } from './Routes';
export function App(){
 const route=useLocation();
 const previous=React.useRef(route.key);
 React.useEffect(()=>{
 const path=route.pathname;
 const title=path==='/'||path==='/index.html'?'学習ホーム':path.replace(/\/$/,'')==='/dashboard'?'学習ダッシュボード':path.replace(/\/$/,'')==='/records'?'学習記録一覧':pages.find(p=>'/'+p.path===path)?.title??'ページが見つかりません';
 document.title=title+' | MCP Learning Lab';
 if(previous.current!==route.key){previous.current=route.key;window.scrollTo(0,0);document.getElementById('main')?.focus({preventScroll:true});}
 },[route.key,route.pathname]);
 return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();}}>本文へ移動</a><Header/><div className="wrap learning-shell"><aside className="learning-sidebar" aria-label="学習メニュー"><div className="desktop-learning-nav"><p className="sidebar-title">学習メニュー</p><Nav/></div></aside><main id="main" className="learning-main" tabIndex={-1}><AppRoutes/></main></div><footer className="wrap">MCP 実践・学習記録 · <a href="https://github.com/iwasaki-hub/mcp">ソースコード</a></footer></>
}
