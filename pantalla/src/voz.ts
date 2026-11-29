import type { Idioma } from '../../shared/src';

const LOCALE_POR_IDIOMA: Record<Idioma, string> = {
  va: 'ca-ES',
  es: 'es-ES',
  en: 'en-GB',
  ar: 'ar-SA',
  ro: 'ro-RO',
};

export function hablarTexto(texto: string, idioma: Idioma, velocidad = 1): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = LOCALE_POR_IDIOMA[idioma] ?? 'es-ES';
  utterance.rate = Math.min(1.4, Math.max(0.7, velocidad));
  window.speechSynthesis.speak(utterance);
}

export function detenerVoz(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function vibrarConfirmacion(): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate([120, 60, 120]);
  }
}