import { createGlobalStyle } from 'styled-components';
export const ScreenStyle = createGlobalStyle`
.mark { display: grid;
  width: 76px;
  height: 76px;
  margin: auto;
  place-items: center;
  border-radius: 24px;
  background: var(--primary);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.18); }
.mark img { width: 54%;
  height: 54%;
  object-fit: contain; }
.splash { display: grid;
  width: 100%;
  min-height: 100dvh;
  padding: 28px;
  place-items: center;
  color: #fff;
  background: radial-gradient(
    circle at 50% 20%,
    #284e7d 0,
    var(--primary) 48%,
    #08172d 100%
  ); }
.splash > div { text-align: center; }
.splash button { border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: center; }
.splash h1 { margin: 22px 0 0;
  font-size: clamp(30px, 8vw, 46px);
  line-height: 1;
  letter-spacing: -0.04em; }
html,body { min-height:100%; }
#screen-root,.screen-runtime,[data-screen-root] { min-height:100dvh }
[data-studio-toolbar] { display:flex!important }
:host { display: block;
  width: 100%;
  color: var(--text, #172033);
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif; }
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
.plus { color:#d6ac60;font-style:italic }
.splash .mark { background:#10233f }
.auth-root { height:100%;overflow:auto;overscroll-behavior:contain;background:var(--page,#eef2f6);color:var(--text,#172033);font-family:Arial,sans-serif }
.auth-text { display:contents }
.auth-root .splash { min-height:100%; }
`;
