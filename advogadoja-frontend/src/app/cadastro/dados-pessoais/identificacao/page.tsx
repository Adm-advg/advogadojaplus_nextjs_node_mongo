'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/identification';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('identification'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<p className={"eyebrow"}>{"Dados pessoais"}</p>
<h1 >{"Identificação"}</h1>
<p >{"Este bloco é comum para Cliente e Advogado."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 2 de 7"}>
<span style={{"width": "28.57%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("continue", e.currentTarget); }}>
<div className={"field"}>
<input id={"reg-name"} name={"name"} type={"text"} placeholder={" "} autoComplete={"given-name"} required={true} value={String(draft["name"] ?? "")} onChange={e => change("name",e.target.value)} />
<label htmlFor={"reg-name"}>{"Nome"}</label>
</div>
<div className={"field"}>
<input id={"reg-surname"} name={"surname"} type={"text"} placeholder={" "} autoComplete={"family-name"} required={true} value={String(draft["surname"] ?? "")} onChange={e => change("surname",e.target.value)} />
<label htmlFor={"reg-surname"}>{"Sobrenome"}</label>
</div>
<div className={"field"}>
<input id={"reg-username"} name={"username"} type={"text"} placeholder={" "} autoComplete={"username"} required={true} value={String(draft["username"] ?? "")} onChange={e => change("username",e.target.value)} />
<label htmlFor={"reg-username"}>{"Nome de usuário"}</label>
</div>
<div className={"field"}>
<input id={"reg-cpf"} name={"cpf"} type={"text"} placeholder={" "} inputMode={"numeric"} autoComplete={"off"} required={true} value={String(draft["cpf"] ?? "")} onChange={e => change("cpf",e.target.value)} />
<label htmlFor={"reg-cpf"}>{"CPF"}</label>
</div>
<div className={"field"}>
<input id={"reg-birthday"} name={"birthday"} type={"date"} placeholder={" "} autoComplete={"bday"} required={true} value={String(draft["birthday"] ?? "")} onChange={e => change("birthday",e.target.value)} />
<label htmlFor={"reg-birthday"}>{"Data de nascimento"}</label>
</div>
<div className={"select-field"}>
<label htmlFor={"reg-gender"}>{"Gênero"}</label>
<select id={"reg-gender"} name={"gender"} required={true} value={String(draft["gender"] ?? "")} onChange={e => change("gender",e.target.value)}>
<option value={""}>{"Selecionar"}</option>
<option value={"feminino"}>{"Feminino"}</option>
<option value={"masculino"}>{"Masculino"}</option>
<option value={"nao-informar"}>{"Prefiro não informar"}</option>
</select>
</div>
<label className={"upload-field"}>
<span >
<strong >{"Foto de perfil"}</strong>
<small >{"Opcional · JPG ou PNG"}</small>
</span>
<span className={"upload-button"}>{"Escolher foto"}</span>
<input id={"reg-photo"} type={"file"} accept={"image/jpeg,image/png"} disabled={true} title="Armazenamento de foto ainda não configurado" />
<em >Foto opcional indisponível nesta etapa</em>
</label>
<div className={"form-actions"}>
<button className={"secondary-action"} type={"button"} onClick={e => {void act("back",e.currentTarget.form);}} disabled={busy}>{"Voltar"}</button>
<button className={"button"} type="submit" disabled={busy}>{"Continuar"}</button>
</div>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</form>
</div>
</section>
</div>{busy && <Loading/>}</>; }
