import React from 'react';
import { Link } from 'react-router-dom';

export class RouteErrorBoundary extends React.Component<React.PropsWithChildren,{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){
  if(this.state.failed)return <section className="article" aria-labelledby="route-error-title"><h1 id="route-error-title">ページを読み込めませんでした</h1><p role="alert">通信またはサイト更新の影響でページを読み込めない場合があります。再読み込みしてください。学習進捗は削除されません。</p><button className="button" type="button" onClick={()=>window.location.reload()}>ページを再読み込み</button><p><Link className="back" to="/">学習ホームへ戻る</Link></p></section>;
  return this.props.children;
 }
}
