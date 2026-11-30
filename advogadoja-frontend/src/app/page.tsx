'use client';
import React from 'react';
import { ScreenStyle } from '@/app/styles/splash';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('splash'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"} aria-label={"Toque para continuar"} style={{"cursor": "pointer"} as React.CSSProperties} onClick={() => void act("continue")} role="button" tabIndex={0} onKeyDown={e => {if(e.key === "Enter" || e.key === " "){e.preventDefault();void act("continue");}}}>
<section className={"splash"}>
<div >
<div className={"mark"}>
<img src={"/identidade/3ca03e19ad338716.svg"} alt={"AdvogadoJáPlus"} />
</div>
<h1 >
<span className={"auth-text"}>{"AdvogadoJá"}</span>
<span className={"plus"}>{"Plus"}</span>
</h1>
</div>
</section>
</div>{busy && <Loading/>}{status && <div role="status" className="aj-screen-status">{status}</div>}</>; }
