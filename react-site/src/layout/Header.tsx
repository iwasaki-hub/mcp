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
 return <header className="site-header" onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();close()}}}><div className="wrap header-row"><Link className="brand" to="/" lang="en">MCP <span>Learning Lab</span></Link><nav className="desktop-top-nav" aria-label="メインナビゲーション"><ul><li><NavLink className="nav-link" to="/dashboard/">ダッシュボード</NavLink></li><li><NavLink className="nav-link" to="/records/">学習記録</NavLink></li><li><a className="nav-link" href="https://github.com/iwasaki-hub/mcp">GitHub</a></li></ul></nav><Button unstyled ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(v=>!v)}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M3 6h18M3 12h18M3 18h18"/>}</svg>{open?'閉じる':'メニュー'}</Button></div><div ref={panel} id="mobile-menu" className="wrap mobile-menu" hidden={!open} onClick={e=>{const link=(e.target as HTMLElement).closest('a');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;setOpen(false)}}><Nav/><a className="side-link" href="https://github.com/iwasaki-hub/mcp">GitHub</a></div></header>
}
