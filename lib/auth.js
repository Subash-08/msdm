import 'server-only';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { redirect } from 'next/navigation';
import { createHash } from 'node:crypto';
import { db } from './db.mjs';
import { checkPassword } from './password.mjs';

async function allowAttempt(database, key, limit) {
  const now = Date.now();
  const window = Math.floor(now / 900000);
  const bucket = database.collection('loginAttempts');
  const id = key + ':' + window;
  const update = { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((window + 1) * 900000) } };
  try {
    const entry = await bucket.findOneAndUpdate({ _id: id }, update, { upsert: true, returnDocument: 'after' });
    return entry.count <= limit;
  } catch (error) {
    if (error.code === 11000) return false;
    throw error;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  pages: { signIn: '/admin/login/' },
  session: { strategy: 'jwt', maxAge: 8 * 60 * 60 },
  providers: [Credentials({
    credentials: { email: {}, password: {} },
    async authorize(values) {
      const email = typeof values.email === 'string' ? values.email.trim().toLowerCase() : '';
      const password = values.password;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || typeof password !== 'string' || password.length > 128) return null;
      const database = await db();
      if (!await allowAttempt(database, 'admin', 60)) return null;
      const key = createHash('sha256').update(email).digest('hex');
      if (!await allowAttempt(database, key, 8)) return null;
      const user = await database.collection('admins').findOne({ _id: email });
      if (!await checkPassword(password, user?.passwordHash) || !user?.active) return null;
      return { id: email, email, version: user.version };
    },
  })],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.version = user.version;
      return token;
    },
    session({ session, token }) {
      session.version = token.version;
      return session;
    },
  },
});

export async function requireAdmin() {
  if (!process.env.AUTH_SECRET || !process.env.MONGODB_URI) redirect("/admin/login/");
  const session = await auth();
  if (!session?.user?.email || !session.version) redirect('/admin/login/');
  const database = await db();
  const admin = await database.collection('admins').findOne({
    _id: session.user.email, active: true, version: session.version,
  }, { projection: { _id: 1 } });
  if (!admin) redirect('/admin/login/');
  return database;
}
