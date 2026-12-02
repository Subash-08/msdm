import { signIn } from '../../../lib/auth';
import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';

export default async function Page({ searchParams }) {
  const { error } = await searchParams;
  async function login(form) {
    'use server';
    try {
      await signIn('credentials', { email: form.get('email'), password: form.get('password'), redirectTo: '/admin/' });
    } catch (failure) {
      if (failure instanceof AuthError) redirect('/admin/login/?error=1');
      throw failure;
    }
  }
  const configured = Boolean(process.env.AUTH_SECRET && process.env.MONGODB_URI);
  return <section className="admin-panel admin-login">
    <h1>Sign in</h1>
    {!configured ? <p>Configure the database and authentication environment to enable sign-in.</p> :
      <form action={login} className="admin-form">
        {error && <p role="alert">Sign-in failed. Check your credentials or try again later.</p>}
        <label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" maxLength={128} required /></label>
        <button className="story-action">Sign in</button>
      </form>}
  </section>;
}
