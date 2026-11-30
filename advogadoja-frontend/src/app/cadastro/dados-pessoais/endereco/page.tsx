'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/address';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('address'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<p className={"eyebrow"}>{"Dados pessoais"}</p>
<h1 >{"Endereço"}</h1>
<p >{"Endereço residencial associado à conta. Localização precisa continua sendo tratada separadamente."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 4 de 7"}>
<span style={{"width": "57.14%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("continue", e.currentTarget); }}>
<div className={"field"}>
<input id={"reg-zip"} name={"zipCode"} type={"text"} placeholder={" "} autoComplete={"postal-code"} inputMode={"numeric"} required={true} value={String(draft["zipCode"] ?? "")} onChange={e => change("zipCode",e.target.value)} />
<label htmlFor={"reg-zip"}>{"CEP"}</label>
</div>
<div className={"field"}>
<input id={"reg-address"} name={"address"} type={"text"} placeholder={" "} autoComplete={"address-line1"} required={true} value={String(draft["address"] ?? "")} onChange={e => change("address",e.target.value)} />
<label htmlFor={"reg-address"}>{"Logradouro"}</label>
</div>
<div className={"field-grid"}>
<div className={"field"}>
<input id={"reg-number"} name={"addressNumber"} type={"text"} placeholder={" "} autoComplete={"address-line2"} required={true} value={String(draft["addressNumber"] ?? "")} onChange={e => change("addressNumber",e.target.value)} />
<label htmlFor={"reg-number"}>{"Número"}</label>
</div>
<div className={"field"}>
<input id={"reg-complement"} name={"complement"} type={"text"} placeholder={" "} value={String(draft["complement"] ?? "")} onChange={e => change("complement",e.target.value)} />
<label htmlFor={"reg-complement"}>{"Complemento"}</label>
</div>
</div>
<div className={"field-grid"}>
<div className={"field"}>
<input id={"reg-neighborhood"} name={"neighborhood"} type={"text"} placeholder={" "} required={true} value={String(draft["neighborhood"] ?? "")} onChange={e => change("neighborhood",e.target.value)} />
<label htmlFor={"reg-neighborhood"}>{"Bairro"}</label>
</div>
<div className={"field"}>
<input id={"reg-district"} name={"district"} type={"text"} placeholder={" "} value={String(draft["district"] ?? "")} onChange={e => change("district",e.target.value)} />
<label htmlFor={"reg-district"}>{"Distrito"}</label>
</div>
</div>
<div className={"field"}>
<input id={"reg-city"} name={"city"} type={"text"} placeholder={" "} autoComplete={"address-level2"} required={true} value={String(draft["city"] ?? "")} onChange={e => change("city",e.target.value)} />
<label htmlFor={"reg-city"}>{"Cidade"}</label>
</div>
<div className={"field-grid"}>
<div className={"select-field"}>
<label htmlFor={"reg-uf"}>{"UF"}</label>
<select id={"reg-uf"} name={"uf"} autoComplete={"address-level1"} required={true} value={String(draft["uf"] ?? "")} onChange={e => change("uf",e.target.value)}>
<option value={""}>{"Selecionar"}</option>
<option >{"AC"}</option>
<option >{"AL"}</option>
<option >{"AP"}</option>
<option >{"AM"}</option>
<option >{"BA"}</option>
<option >{"CE"}</option>
<option >{"DF"}</option>
<option >{"ES"}</option>
<option >{"GO"}</option>
<option >{"MA"}</option>
<option >{"MT"}</option>
<option >{"MS"}</option>
<option >{"MG"}</option>
<option >{"PA"}</option>
<option >{"PB"}</option>
<option >{"PR"}</option>
<option >{"PE"}</option>
<option >{"PI"}</option>
<option >{"RJ"}</option>
<option >{"RN"}</option>
<option >{"RS"}</option>
<option >{"RO"}</option>
<option >{"RR"}</option>
<option >{"SC"}</option>
<option >{"SP"}</option>
<option >{"SE"}</option>
<option >{"TO"}</option>
</select>
</div>
<div className={"select-field"}>
<label htmlFor={"reg-country"}>{"País"}</label>
<select id={"reg-country"} name={"country"} value={String(draft["country"] ?? "BR")} onChange={e => change("country",e.target.value)}>
<option value={"BR"}>{"Brasil"}</option>
</select>
</div>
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
