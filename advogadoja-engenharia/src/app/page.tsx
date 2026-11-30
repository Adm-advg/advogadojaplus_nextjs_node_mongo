"use client";

import { useEffect, useRef, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { ErrorBoundary } from 'react-error-boundary';
import { GlobalStyle, Frame, Notice } from './styles/global';
import { theme } from './styles/theme';
import Loading from './Loading';

const workspacePath = '/workspace-legado/index.html';

export default function Page() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    function checkWorkspace() {
      const doc = element?.contentDocument;
      if (doc?.location.pathname === workspacePath && doc.readyState === 'complete') {
        setLoaded(true);
      }
    }

    element.addEventListener('load', checkWorkspace);
    checkWorkspace();
    return () => element.removeEventListener('load', checkWorkspace);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <ErrorBoundary fallback={<Notice>Erro na interface. Recarregue a página.</Notice>}>
        {!loaded && <Loading />}
        <Frame ref={frame} title="Workspace Projeto 11" src={workspacePath} />
      </ErrorBoundary>
    </ThemeProvider>
  );
}
