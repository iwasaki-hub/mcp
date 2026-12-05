import { Icon } from './Icon';
export const serverDashboardUrl = 'https://mcp-learning-api.onrender.com/dashboard';
export function ServerDashboardLink({className='back'}:{className?:string}){
 return <a className={className} href={serverDashboardUrl}><Icon name="terminal"/>サーバーダッシュボード（EJS）</a>;
}
