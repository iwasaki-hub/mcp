const base=import.meta.env.BASE_URL;
const imagePath=base+'assets/images/mongodb-atlas-structure.png';
export function Figure(){return <figure className="learning-figure"><img src={imagePath} alt="組織の中にプロジェクト、クラスター、データベース、コレクション、ドキュメントが順に含まれる階層図。右側に接続確認結果と学習キャラクター。" width={1448} height={1086} loading="lazy" decoding="async"/><figcaption>図1：Atlasの管理階層とデータ構造。接続確認結果は2026年12月4日時点。学習用の概念図です。</figcaption><a className="figure-link" href={imagePath}>構造図を原寸で表示する（PNG・約1.6 MB）</a></figure>}
