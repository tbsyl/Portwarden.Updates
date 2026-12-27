import { createPrivateKey, createPublicKey, sign, verify } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const key = createPrivateKey({
  key: Buffer.from(process.env.MANIFEST_SIGNING_KEY, 'base64'),
  format: 'der', type: 'pkcs8'
});
const pinned = createPublicKey(readFileSync('manifest-public.pem'));
const issued = new Date();
const expires = new Date(issued.getTime() + 30 * 86400000);
for (const channel of ['stable', 'beta']) {
  const versions = readFileSync('versions.txt', 'utf8').trim().split(/\s+/);
  const pattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-beta\.(0|[1-9]\d*))?$/;
  if (!versions.every(v => pattern.test(v))) throw Error('Ungültige Versionsnummer');
  const releases = [...new Set(versions)].filter(v => channel === 'beta' || !v.includes('-'))
    .map(version => ({ version, notes: 'https://github.com/tbsyl/Portwarden.Updates/releases/tag/v' + version }));
  if (!releases.length) throw Error('Kein Release verfügbar');
  const bytes = Buffer.from(JSON.stringify({
    schema: 1, product: 'Portwarden.Server', channel,
    issuedAt: issued.toISOString(), expiresAt: expires.toISOString(), releases
  }));
  const signature = sign('sha256', bytes, {key, dsaEncoding: 'ieee-p1363'});
  if (!verify('sha256', bytes, {key: pinned, dsaEncoding: 'ieee-p1363'}, signature))
    throw Error('Falscher Signaturschlüssel');
  writeFileSync(channel + '.json', JSON.stringify({
    payload: bytes.toString('base64'), signature: signature.toString('base64')
  }) + '\n');
}
