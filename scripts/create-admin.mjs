import dotenv from 'dotenv';
import { randomBytes } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { db } from '../lib/db.mjs';
import { hashPassword } from '../lib/password.mjs';
import { seedEntries } from '../lib/seed.mjs';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

async function seedAdmin({ email: suppliedEmail, password: suppliedPassword, reset = false }) {
  const email = suppliedEmail?.trim().toLowerCase();
  if (!email || email === 'replace@example.invalid' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error(suppliedPassword !== undefined
      ? 'Enter your real sign-in email in scripts/admin.local.mjs before running the script.'
      : 'Usage: npm run admin:create -- admin@example.com [--reset-password]');
  }
  const password = suppliedPassword ?? randomBytes(24).toString('base64url');
  if (password.trim().length < 12 || password.length > 128 || password === 'REPLACE_WITH_A_UNIQUE_PASSWORD') {
    throw new Error('Use a unique password between 12 and 128 characters.');
  }
  const database = await db();
  const entries = database.collection('entries');
  await entries.createIndex({ kind: 1, slug: 1 }, { unique: true });
  await entries.createIndex({ kind: 1, status: 1, publishedAt: -1 });
  await database.collection('loginAttempts').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await entries.bulkWrite(seedEntries.map(entry => ({
    updateOne: { filter: { kind: entry.kind, slug: entry.slug }, update: { $setOnInsert: entry }, upsert: true },
  })));
  const account = { passwordHash: await hashPassword(password), active: true, version: randomBytes(16).toString('hex') };
  const admins = database.collection('admins');
  if (reset) {
    const result = await admins.updateOne({ _id: email }, { $set: account });
    if (!result.matchedCount) throw new Error('Admin does not exist');
  } else {
    await admins.insertOne({ _id: email, ...account });
  }
  console.log('Admin ' + (reset ? 'password reset' : 'created') + ' for ' + email);
  if (suppliedPassword === undefined) console.log('Generated password (shown once): ' + password);
}

export async function runAdminSetup(options) {
  try {
    await seedAdmin(options);
    process.exit(0);
  } catch (error) {
    const safeMessages = [
      'Admin does not exist',
      'Enter your real sign-in email in scripts/admin.local.mjs before running the script.',
      'Use a unique password between 12 and 128 characters.',
    ];
    console.error(error.code === 11000 ? 'Admin already exists. Enable password reset to rotate it.' :
      error.message?.startsWith('Usage:') || safeMessages.includes(error.message) ? error.message :
        'Setup failed. Check MongoDB configuration, access and permissions.');
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runAdminSetup({ email: process.argv[2], reset: process.argv[3] === '--reset-password' });
}
