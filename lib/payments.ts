import { PRICE } from '@/lib/prices';

// Čistá logika plateb (bez sítě a databáze, jde testovat). Plány v databázi: matematika / cestina / komplet.
export type Plan = 'matematika' | 'cestina' | 'komplet';
export const PLAN_NAME: Record<Plan, string> = { matematika: 'Matematika', cestina: 'Čeština', komplet: 'Komplet' };
const FROM_QUERY: Record<string, Plan> = { ma: 'matematika', cz: 'cestina', komplet: 'komplet', matematika: 'matematika', cestina: 'cestina' };
export const parsePlan = (v: unknown): Plan | null => (typeof v === 'string' ? FROM_QUERY[v] ?? null : null);
/** Cena v Kč podle plánu. Cena se vždy bere na serveru, nikdy z prohlížeče. */
export const planPrice = (p: Plan): number => ({ matematika: PRICE.ma, cestina: PRICE.cz, komplet: PRICE.komplet })[p];
export const toHaler = (czk: number) => Math.round(czk * 100);
/** Přístup platí do konce června sezóny přijímaček (JPZ je v dubnu až květnu). Od července už jde o další sezónu. */
export const validUntilFor = (now: Date): string => `${now.getUTCMonth() <= 5 ? now.getUTCFullYear() : now.getUTCFullYear() + 1}-06-30`;
/** Peníze lze vrátit do 7 dní od zaplacení. */
export const GUARANTEE_DAYS = 7;
export const guaranteeUntilFor = (now: Date): string => new Date(now.getTime() + GUARANTEE_DAYS * 86400000).toISOString();
