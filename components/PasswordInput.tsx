'use client';
import { useState } from 'react';

/** Pole pro heslo s očíčkem (zobrazit / skrýt). */
export function PasswordInput({ name, autoComplete, minLength, value, onChange }: {
  name: string; autoComplete: string; minLength?: number; value?: string; onChange?: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <span className="pwrap">
      <input className="gin" name={name} type={show ? 'text' : 'password'} required minLength={minLength} autoComplete={autoComplete}
        value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
      <button type="button" className="pweye" onClick={() => setShow(!show)} aria-label={show ? 'Skrýt heslo' : 'Zobrazit heslo'} aria-pressed={show} title={show ? 'Skrýt heslo' : 'Zobrazit heslo'}>
        {show
          ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.9 10.9 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A10.9 10.9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>
          : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
      </button>
    </span>
  );
}

/** Točící kolečko na tlačítku při čekání. */
export function Spinner() { return <span className="spin" role="status" aria-label="Načítá se" />; }

export type PwCheck = { len: boolean; letter: boolean; digit: boolean; ok: boolean };
export const checkPassword = (p: string): PwCheck => {
  const len = p.length >= 8, letter = /[A-Za-zÀ-ž]/.test(p), digit = /\d/.test(p);
  return { len, letter, digit, ok: len && letter && digit };
};
