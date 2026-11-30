'use client';
import {useState,useCallback,useEffect,useRef,type ReactNode} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import AppHeader from '@/app/components/Headers/AppHeader';
import Loading from '@/app/Loading';
import {ScreenStyle} from '@/app/styles/area-cliente/shared';
import {useClientArea} from './ClientAreaProvider';
import {MenuDrawer} from './MenuDrawer';
import {routes} from '@/app/utils/routes';
const titles:Record<string,string>={ [routes.client_home]:'Início',[routes.professional_profile]:'Perfil profissional',[routes.client_requests]:'Minhas solicitações',[routes.client_request_detail]:'Detalhe da solicitação',[routes.client_contacts]:'Contatos liberados',[routes.external_contact_notice]:'Contato externo',[routes.request_close]:'Encerrar solicitação',[routes.experience_review]:'Avaliar atendimento',[routes.notifications]:'Notificações',[routes.client_profile]:'Meu perfil',[routes.client_settings]:'Configurações',[routes.legal_document]:'Documento legal',[routes.client_support]:'Suporte',[routes.support_help]:'Central de ajuda',[routes.support_contact]:'Falar com o suporte',[routes.support_tickets]:'Meus chamados'};
export function ClientPageLayout({children}:{children:ReactNode}){
 const path=usePathname(),router=useRouter(),{area,busy,error,notice,refresh,clear}=useClientArea();const [menu,setMenu]=useState(false);const scroll=useRef<HTMLDivElement>(null);const close=useCallback(()=>setMenu(false),[]);useEffect(()=>{close();if(scroll.current)scroll.current.scrollTop=0},[path,close]);
 return <><ScreenStyle/><div className="aj-client-runtime"><div className="screen-app"><div className="screen-scroll" ref={scroll}><div className="screen-header"><AppHeader variant="home" profile="Cliente" notifications={area?.notifications.filter(n=>!n.read).length||0} onMenu={()=>setMenu(true)} onNotifications={()=>router.push(routes.notifications)}/><div className="aj-layout-titlebar"><strong>{titles[path]||'Cliente'}</strong></div></div>{area?children:error?<main className="ajc-main" role="alert"><p>{error}</p><button className="ajc-btn" onClick={()=>void refresh()}>Tentar novamente</button></main>:<Loading/>}</div><div className="screen-layer">{menu&&<MenuDrawer close={close}/>}</div></div><span className="aj-client-preview">Ambiente simulado</span>{busy&&<Loading/>}{area&&(error||notice)&&<div className="aj-client-error" role={error?'alert':'status'}>{error||notice} <button onClick={clear}>Fechar</button></div>}</div></>;
}
