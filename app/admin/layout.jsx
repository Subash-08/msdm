import { signOut } from '../../lib/auth';
import AdminShell from '../../components/admin/admin-shell';
import '../../styles/admin.css';

export const metadata = { title: 'Editorial admin', robots: { index: false, follow: false } };

export default function Layout({ children }) {
  async function logout() {
    'use server';
    await signOut({ redirectTo: '/admin/login/' });
  }

  return <AdminShell logout={logout}>{children}</AdminShell>;
}
