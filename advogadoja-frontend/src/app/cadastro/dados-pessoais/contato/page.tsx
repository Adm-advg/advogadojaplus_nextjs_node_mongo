'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/contact';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('contact'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<p className={"eyebrow"}>{"Dados pessoais"}</p>
<h1 >{"Contato"}</h1>
<p >{"Informações privadas usadas para identificação e comunicação da conta."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 3 de 7"}>
<span style={{"width": "42.855%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("continue", e.currentTarget); }}>
<div className={"field"}>
<input id={"reg-email"} name={"email"} type={"email"} placeholder={" "} autoComplete={"email"} required={true} value={String(draft["email"] ?? "")} onChange={e => change("email",e.target.value)} />
<label htmlFor={"reg-email"}>{"E-mail"}</label>
</div>
<div className={"field"}>
<input id={"reg-phone"} name={"phoneE164"} type={"tel"} placeholder={" "} autoComplete={"tel"} inputMode={"tel"} required={true} value={String(draft["phoneE164"] ?? "")} onChange={e => change("phoneE164",e.target.value)} />
<label htmlFor={"reg-phone"}>{"Telefone com DDI"}</label>
</div>
<div className={"form-note"}>
<strong >{"Privacidade"}</strong>
<span >{"Telefone e e-mail não são exibidos publicamente por padrão."}</span>
</div>
<div className={"form-actions"}>
<button className={"secondary-action"} type={"button"} onClick={e => {void act("back",e.currentTarget.form);}} disabled={busy}>{"Voltar"}</button>
<button className={"button"} type="submit" disabled={busy}>{"Continuar"}</button>
</div>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</form>
</div>
</section>
</div>{busy && <Loading/>}</>; }
