'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/security';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('security'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<p className={"eyebrow"}>{"Criar conta"}</p>
<h1 >{"Acesso e segurança"}</h1>
<p >{"Defina a senha da conta vinculada ao e-mail informado."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 5 de 7"}>
<span style={{"width": "71.425%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("continue", e.currentTarget); }}>
<div className={"field"}>
<input id={"reg-password"} name={"password"} type={"password"} placeholder={" "} autoComplete={"new-password"} minLength={8} required={true} value={String(draft["password"] ?? "")} onChange={e => change("password",e.target.value)} />
<label htmlFor={"reg-password"}>{"Senha"}</label>
</div>
<div className={"field"}>
<input id={"reg-password-confirm"} name={"passwordConfirmation"} type={"password"} placeholder={" "} autoComplete={"new-password"} minLength={8} required={true} value={String(draft["passwordConfirmation"] ?? "")} onChange={e => change("passwordConfirmation",e.target.value)} />
<label htmlFor={"reg-password-confirm"}>{"Confirmar senha"}</label>
</div>
<div className={"form-note"}>
<strong >{"Conta"}</strong>
<span >{"O tipo escolhido no início do cadastro será salvo junto à conta para orientar os próximos acessos e o onboarding correto."}</span>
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
