import modules from '@/content/data/modules.json';
import lessons from '@/content/data/lessons.json';

export type Module = { num: string; name: string; desc: string; c: string; t: string; les: [string, string][]; test: number };
export type Example = { typ: string; q: string; z: string; s: [string, string][]; r: string };
export type Step = { title: string; heading: string; html: string; examples: Example[] };
export type Lesson = { name: string; steps: Step[] };

export const MATH_MODULES = modules.math as Module[];
export const CZECH_MODULES = modules.czech as Module[];
export const LESSONS = lessons as unknown as Record<string, Lesson>;

export const moduleOf = (id: string) => MATH_MODULES.find((m) => m.les.some(([x]) => x === id));
export const slug = (id: string) => id; // /lekce/1.2
