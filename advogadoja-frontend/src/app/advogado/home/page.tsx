 'use client';
import {withRoleAuth} from '@/app/withAuth';import {HomeShell} from '@/app/styles/home';
function Home(){return <HomeShell>
<h1>Em construção</h1>
</HomeShell>}
export default withRoleAuth(Home,['advogado']);
