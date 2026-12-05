import { lazy, Suspense } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { pages, records } from '../data/records';
import { RouteErrorBoundary } from './RouteErrorBoundary';
import { Home } from '../pages/Home';
const Records=lazy(()=>import('../pages/Records').then(m=>({default:m.Records})));
const RecordDetail=lazy(()=>import('../pages/RecordDetail').then(m=>({default:m.RecordDetail})));
const Dashboard=lazy(()=>import('../Dashboard').then(m=>({default:m.Dashboard})));
const base=import.meta.env.BASE_URL;
function HomeRoute(){const {hash}=useLocation();return hash==='#dashboard'?<Navigate to="/dashboard/" replace/>:hash==='#records'?<Navigate to="/records/" replace/>:<Home/>}
function Missing(){return <><h1>ページが見つかりません</h1><Link to="/">学習ホームへ戻る</Link></>}
export function AppRoutes(){const {pathname}=useLocation();return <RouteErrorBoundary key={pathname}><Suspense fallback={<p role="status">ページを読み込んでいます…</p>}><Routes><Route path="/" element={<HomeRoute/>}/><Route path="/index.html" element={<HomeRoute/>}/><Route path="/dashboard/" element={<Dashboard records={records} base={base}/>}/><Route path="/records/" element={<Records/>}/>{pages.map(p=><Route key={p.path} path={'/'+p.path} element={<RecordDetail page={p}/>}/>)}<Route path="*" element={<Missing/>}/></Routes></Suspense></RouteErrorBoundary>}
