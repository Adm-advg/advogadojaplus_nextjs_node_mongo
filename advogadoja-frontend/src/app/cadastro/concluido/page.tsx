'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/registration_complete';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('registration_complete'); if(!draft.accountTypeInline)return <main><h1>Nenhum cadastro concluído nesta sessão</h1><a href="/entrar">Ir para o acesso</a></main>; return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes"/>
<section className={"registration registration--success"}>
<div className={"registration__shell success-shell"}>
<div className={"success-mark"} aria-hidden={"true"}>{"✓"}</div>
<p className={"eyebrow"}>{"Conta criada"}</p>
<h1 >{"Dados pessoais concluídos"}</h1>
<p >
<span className={"auth-text"}>{"O cadastro comum está pronto. A partir daqui começa o onboarding específico do perfil "}</span>
<strong >{(draft["accountTypeInline"] ? draft["accountTypeInline"] : "—")}</strong>
<span className={"auth-text"}>{"."}</span>
</p>
<div className={"form-note"}>{"O onboarding específico será implementado na próxima etapa."}</div>
<button className={"button"} type={"button"} onClick={e => {void act("go_to_login",e.currentTarget.form);}} disabled={busy}>{"Ir para o acesso"}</button>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</div>
</section>
</div>{busy && <Loading/>}</>; }
