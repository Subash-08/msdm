import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const derive = promisify(scrypt);
export async function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = await derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
  return salt + ':' + hash.toString('hex');
}
export async function checkPassword(password, stored) {
  const valid = /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored || '');
  const target = valid ? stored : '0'.repeat(32) + ':' + '0'.repeat(128);
  const calculated = await hashPassword(password, target.split(':')[0]);
  return timingSafeEqual(Buffer.from(calculated), Buffer.from(target)) && valid;
}
