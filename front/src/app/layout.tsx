import './styles/global.css';
import Provider from './store/Provider';
export const metadata={title:'AdvogadoJá Plus',description:'Acesso e cadastro'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><Provider>{children}</Provider></body></html>}
