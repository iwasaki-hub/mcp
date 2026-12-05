import { ServerDashboardLink } from '../components/ServerDashboardLink';
import { Icon } from '../components/Icon';
import { Link } from 'react-router-dom';
import { records } from '../data/records';
export function Home(){return <><section className="hero" aria-labelledby="hero-title"><p className="eyebrow">MCP 実践ノート</p><h1 id="hero-title">MCPを、使いながら学ぶ。</h1><p>AIと外部サービスをつなぐ仕組みを、実際の操作結果とともに振り返る学習ライブラリです。</p><Link className="button" to="/dashboard/"><Icon name="dashboard"/>ダッシュボードを見る</Link><Link className="back" to="/records/"><Icon name="book"/>学習記録を見る</Link></section><RenderCourse/><NextLesson/></>}
function NextLesson(){return <section className="next" aria-labelledby="next-title"><h2 id="next-title" className="section-heading"><Icon name="arrow"/>次の学習</h2><p>Render の Express 起動と Atlas 初期接続を確認済み。次は HTTP ヘルスチェックの実測と、安全な CRUD API の学習へ進む。</p><a href="https://github.com/mongodb-js/mongodb-mcp-server">MongoDB MCP Server 公式リポジトリ</a></section>}


function RenderCourse(){
 const lessons=records.filter(r=>r.service==='Render').sort((a,b)=>a.path.localeCompare(b.path));
 return <section id="render-course" className="section" aria-labelledby="render-course-title"><p className="eyebrow">バックエンド実践コース</p><h2 id="render-course-title" className="section-heading"><Icon name="terminal" size={24}/>Render</h2><div className="record"><p className="status">実践結果：デプロイ成功・Atlas 初期接続確認済み</p><h3>GitHub から MongoDB Atlas まで</h3><p>GitHub → Render（Express）→ MongoDB Atlas。React との API 連携は今後の課題です。</p><p className="muted">HTTP 実測・DB 実クエリ・無料枠残量は未確認。これは2026年12月5日の実践記録であり、現在の稼働監視ではありません。</p><ServerDashboardLink className="button"/><p className="muted">Render の別サイトへ移動します。無料サービスの休止後は起動に時間がかかる場合があります。</p><h3>学習ロードマップ（{lessons.length}件）</h3><ol className="render-lessons">{lessons.map(r=><li key={r.path}><Link className="record-link" to={'/'+r.path}>{r.title}</Link><p className="muted">{r.summary}</p></li>)}</ol><Link className="back" to="/dashboard/"><Icon name="dashboard"/>学習状況を管理する</Link></div></section>
}
