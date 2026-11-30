import { createGlobalStyle } from 'styled-components';
export const ScreenStyle = createGlobalStyle`
a { color: inherit;
  text-decoration: none; }
button,
input { font: inherit; }
.eyebrow { margin: 0 0 10px;
  color: var(--gold);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase; }
.button { display: grid;
  width: 100%;
  min-height: 54px;
  place-items: center;
  border: 0;
  border-radius: 13px;
  padding: 14px 18px;
  background: var(--primary);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer; }
.app-header { position: sticky;
  top: 0;
  z-index: 12;
  min-height: 62px;
  display: grid;
  grid-template-columns: 42px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 8px 14px;
  background: var(--primary);
  color: #fff;
  box-shadow: 0 4px 14px rgba(16,35,63,.18); }
html,body { min-height:100%; }
#screen-root,.screen-runtime,[data-screen-root] { min-height:100dvh }
[data-studio-toolbar] { display:flex!important }
:host { display: block;
  width: 100%;
  color: var(--text, #172033);
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif; }
*, *::before, *::after { box-sizing: border-box; }
button, input, select, textarea { font: inherit; }
button { -webkit-tap-highlight-color: transparent; }
a { color: inherit; text-decoration: none; }
[hidden] { display: none !important; }
button { cursor:pointer }
button:disabled { opacity:.55;cursor:not-allowed }
.app-header { background:#10233f;color:white;padding:16px 20px;display:flex;align-items:center;gap:10px;font-weight:800 }
.app-header img { width:32px }
.plus { color:#d6ac60;font-style:italic }
.simple { max-width:520px;margin:32px auto;padding:24px;background:white;border-radius:16px }
.simple input { width:100%;padding:14px;border:1px solid #dbe3ee;border-radius:10px;margin:8px 0 16px }
.simple a { display:block;margin-top:16px }
.app-header { gap:0 }
.app-header img { margin-right:10px }
.button:focus-visible,a:focus-visible { outline:3px solid #b88932;outline-offset:3px }
.auth-root { height:100%;overflow:auto;overscroll-behavior:contain;background:var(--page,#eef2f6);color:var(--text,#172033);font-family:Arial,sans-serif }
.auth-text { display:contents }
.auth-root .splash { min-height:100%; }
`;
