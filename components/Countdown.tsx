'use client';
import { useEffect, useState } from 'react';

const JPZ = new Date('2027-04-12T08:00:00+02:00').getTime(); // 1. termín JPZ 2027
export const dniText = (d: number) => (d === 1 ? 'den' : d < 5 ? 'dny' : 'dní');

export function useDaysToJpz(): number {
  const [d, setD] = useState(0); // 0 = nezobrazit (SSR i po termínu)
  useEffect(() => { const x = Math.ceil((JPZ - Date.now()) / 86400000); setD(x > 0 ? x : 0); }, []);
  return d;
}

export function Countdown() {
  const days = useDaysToJpz();
  if (!days) return null;
  return <p className="cdown"><span className="cd-n">{days}</span><span><b>{dniText(days)} do přijímaček</b> · 1. termín 12. 4. 2027</span></p>;
}
export function BandDays() {
  const days = useDaysToJpz();
  return <>{days ? `Do přijímaček zbývá ${days} ${dniText(days)}. ` : ''}</>;
}
