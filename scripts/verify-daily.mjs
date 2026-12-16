// Ověřovací běh denních zadání: vygeneruje každou šablonu 200× (vitest) a nezávisle přepočítá v Pythonu.
import { execSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dump = join(tmpdir(), 'daily-dump.json');
execSync('npx vitest run tests/daily.test.ts', { stdio: 'inherit', env: { ...process.env, DAILY_DUMP: dump } });
execSync(`python3 -I scripts/verify-daily.py ${dump}`, { stdio: 'inherit' });
