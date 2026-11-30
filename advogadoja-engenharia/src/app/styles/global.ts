import styled,{createGlobalStyle} from 'styled-components';
export const GlobalStyle=createGlobalStyle`*{box-sizing:border-box}html,body{width:100%;height:100%;overflow:hidden;font-family:system-ui}`;
export const Frame=styled.iframe`width:100%;height:100dvh;border:0;display:block`;
export const Notice=styled.div`position:fixed;inset:0;display:grid;place-items:center;background:#f1f5f9;color:#142537;z-index:2`;
