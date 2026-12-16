// Vygeneruje supabase/migrations/0005_schools_data.sql z content/data/schools.json. Výstup je vždy stejný.
import { readFileSync, writeFileSync } from 'node:fs';
const { SDB } = JSON.parse(readFileSync(new URL('../content/data/schools.json', import.meta.url), 'utf8'));
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const n = (v) => (Number.isFinite(v) ? String(v) : 'null');
const lines = ['-- Generováno: node scripts/gen-schools-sql.mjs. Needitovat ručně.', 'begin;'];
lines.push('insert into public.schools (id, name, obec, kraj, ulice) values');
lines.push(SDB.s.map((s, i) => `(${i}, ${q(s[0])}, ${q(s[1])}, ${q(SDB.k[s[2]])}, ${q(s[3] ?? '')})`).join(',\n') + ';');
lines.push('insert into public.school_programs (id, school_id, obor, typ, min_body, avg_body, ma_body, kapacita, prihlasky, prijati) values');
lines.push(SDB.o.map((o, i) => `(${i}, ${o[0]}, ${q(o[1])}, ${q(SDB.t[o[2]])}, ${n(o[3])}, ${n(o[4])}, ${n(o[5])}, ${n(o[6])}, ${n(o[7])}, ${n(o[8])})`).join(',\n') + ';');
lines.push('commit;');
writeFileSync(new URL('../supabase/migrations/0005_schools_data.sql', import.meta.url), lines.join('\n') + '\n');
console.log(SDB.s.length, 'škol,', SDB.o.length, 'oborů');
