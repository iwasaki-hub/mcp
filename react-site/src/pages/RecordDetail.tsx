import { Icon } from '../components/Icon';
import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import { Figure } from '../components/LearningFigure';
import type { RecordPage } from '../data/records';
export function RecordDetail({page}:{page:RecordPage}){const parts=page.body.split(/<figure class="learning-figure">[\s\S]*?<\/figure>/g);return <article className="article"><p><Link className="back" to="/records/">← 学習記録一覧へ</Link></p>{!/^\s*# /m.test(page.body)&&<h1>{page.title}</h1>}{parts.map((part,i)=><React.Fragment key={i}>{i>0&&<Figure/>}<Markdown remarkPlugins={[remarkGfm]} skipHtml components={{a:({href,children})=><a href={href?.replace(/\.md(?=($|#))/,'.html')}>{children}</a>,table:({children})=><div className="table-wrap" role="region" aria-label="データ表" tabIndex={0}><table>{children}</table></div>}}>{part}</Markdown></React.Fragment>)}<p><Link className="back" to="/records/"><Icon name="book"/>学習記録一覧へ戻る</Link></p></article>}
