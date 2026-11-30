'use client';
import type {ReactNode} from 'react';
import {withRoleAuth} from '@/app/withAuth';
import {ClientAreaProvider} from '@/app/components/AreaCliente/ClientAreaProvider';
import {ClientPageLayout} from '@/app/components/AreaCliente/ClientPageLayout';
function Layout({children}:{children:ReactNode}){return <ClientAreaProvider><ClientPageLayout>{children}</ClientPageLayout></ClientAreaProvider>}
export default withRoleAuth(Layout,['cliente']);
