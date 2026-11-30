'use client';
import {useEffect,useRef} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {routes} from '@/app/utils/routes';
import {clientMenu} from '@/app/lib/area-cliente/menu';
import {logout} from '@/app/auth/usuarios';
import {useStore} from '@/app/store/Context';
import {apiError} from '@/app/services/api';
import {useClientArea} from './ClientAreaProvider';
export function MenuDrawer({close}:{close:()=>void}){
 const router=useRouter(),path=usePathname(),store=useStore(),{area,report}=useClientArea(),panel=useRef<HTMLDivElement>(null);
 const name=area?.profile.name||store.user?.name||'Cliente';const initials=name.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();
 useEffect(()=>{const prev=document.activeElement as HTMLElement|null;panel.current?.focus();function key(e:KeyboardEvent){if(e.key==='Escape')close();if(e.key==='Tab'){const buttons=Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not([disabled])')||[]);const first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===panel.current)){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}}document.addEventListener('keydown',key);return()=>{document.removeEventListener('keydown',key);prev?.focus()}},[close]);
 async function signOut(){try{await logout();store.setUser(null);router.replace(routes.login)}catch(e){report(apiError(e));}}
 return <aside className="aj-layout-drawer"><button className="aj-layout-backdrop" aria-label="Fechar menu" tabIndex={-1} onClick={close}/><div className="aj-layout-panel" role="dialog" aria-modal="true" aria-label="Menu Cliente" tabIndex={-1} ref={panel}><div className="aj-layout-identity"><div className="aj-layout-avatar">{initials}</div><div><strong>{name}</strong><small>MINHA CONTA</small></div></div><nav className="drawer-nav" aria-label="Menu principal">{clientMenu.map(item=><button key={item.path} aria-current={path===item.path?'page':undefined} onClick={()=>{close();router.push(item.path)}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.icon}/></svg><strong>{item.label}</strong></button>)}</nav><div className="aj-layout-footer"><div className="aj-layout-footer-row"><button onClick={()=>void signOut()}>Sair</button><small>Versão: 1.0.55</small></div><button className="aj-layout-emergency" onClick={()=>{close();report('Demonstração: nenhuma ligação de emergência foi realizada.')}}>Disque 190</button></div></div></aside>;
}
