import { cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const staging = await mkdtemp(path.join(root, '.build-'));
try {
  for (const entry of ['index.html', 'src', 'vendor', 'public', 'licenses']) {
    await cp(path.join(root, entry), path.join(staging, entry), { recursive: true });
  }
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
  console.log('Built Blue Hogs to dist/');
} finally {
  await rm(staging, { recursive: true, force: true });
}
