import 'server-only';
// Texty lekcí z matematiky. Jen server: import z klientské komponenty shodí build, ať se výklad nedostane do prohlížeče.
import lessons from '@/content/data/lessons.json';

import type { Lesson } from '@/lib/content-meta';
export const LESSONS = lessons as unknown as Record<string, Lesson>;
