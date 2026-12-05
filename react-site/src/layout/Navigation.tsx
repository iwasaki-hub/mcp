import { ServerDashboardLink } from '../components/ServerDashboardLink';
import { Icon } from '../components/Icon';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { pages, records } from '../data/records';
import { useProgress } from '../features/progress/useProgress';

export function Nav(){
 const {pathname}=useLocation();
 const home=pathname==='/'||pathname==='/index.html';
 const current=pages.find(p=>'/'+p.path===pathname);
 const {state}=useProgress(records);
 const visibleRecords=records.filter(r=>state(r.path)!=='未学習');
 const services=[...new Set(visibleRecords.map(r=>r.service))].sort();
 return <nav className="learning-nav" aria-label="サービス別学習記録">
  <ul className="side-list" role="list">
   <li><Link className="side-link" to="/" aria-current={home?'page':undefined}><Icon name="home"/><span>学習ホーム{home&&<span className="current-label">現在のページ</span>}</span></Link></li>
   <li><NavLink className="side-link dashboard-nav" to="/dashboard/"><Icon name="dashboard"/><span>ダッシュボード</span></NavLink></li>
   <li><NavLink className="side-link" to="/records/"><Icon name="book"/><span>学習記録一覧</span></NavLink></li>
   <li><ServerDashboardLink className="side-link"/></li>
   {services.length===0&&<li className="side-empty muted">学習中・学習済みの記事はまだありません。学習ダッシュボードで状態を変更できます。</li>}
   {services.map(service=><li className="side-group" key={service}><p className="side-heading"><Icon name="database"/>{service}</p><ul className="side-sublist" role="list" aria-label={service}>{visibleRecords.filter(r=>r.service===service).map(r=><li key={r.path}><Link className="side-link" to={'/'+r.path} aria-current={current?.path===r.path?'page':undefined}><Icon name="file"/><span>{r.title}{current?.path===r.path&&<span className="current-label">現在のページ</span>}</span></Link></li>)}</ul></li>)}
  </ul>
 </nav>
}
