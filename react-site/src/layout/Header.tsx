import { ServerDashboardLink } from '../components/ServerDashboardLink';
import { Icon } from '../components/Icon';
import React from 'react';
import { Button } from '@chakra-ui/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Nav } from './Navigation';
export function Header(){
 const [open,setOpen]=React.useState(false);
 const toggle=React.useRef<HTMLButtonElement>(null);
 const panel=React.useRef<HTMLDivElement>(null);
 const route=useLocation();
 React.useEffect(()=>setOpen(false),[route.key]);
 React.useEffect(()=>{const media=matchMedia('(min-width: 56rem)');const reset=()=>{if(media.matches)setOpen(false)};media.addEventListener('change',reset);return()=>media.removeEventListener('change',reset)},[]);
 function close(){setOpen(false);toggle.current?.focus()}
 return <header className="site-header" onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();close()}}}><div className="wrap header-row"><Link className="brand" to="/" lang="en"><Icon name="terminal" size={22}/>MCP <span>Learning Lab</span></Link><nav className="desktop-top-nav" aria-label="メインナビゲーション"><ul><li><NavLink className="nav-link" to="/dashboard/"><Icon name="dashboard"/>ダッシュボード</NavLink></li><li><NavLink className="nav-link" to="/records/"><Icon name="book"/>学習記録</NavLink></li><li><ServerDashboardLink className="nav-link"/></li><li><a className="nav-link" href="https://github.com/iwasaki-hub/mcp"><Icon name="github"/>GitHub</a></li></ul></nav><Button unstyled ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(v=>!v)}><Icon name={open?"close":"menu"} size={24}/>{open?'閉じる':'メニュー'}</Button></div><div ref={panel} id="mobile-menu" className="wrap mobile-menu" hidden={!open} onClick={e=>{const link=(e.target as HTMLElement).closest('a');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;setOpen(false)}}><Nav/><a className="side-link" href="https://github.com/iwasaki-hub/mcp"><Icon name="github"/>GitHub</a></div></header>
}
