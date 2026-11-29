import {
  type AlertaAyuda,
  CITAS_DEMO_INICIALES,
  type CitaSimulada,
  PAQUETE_RUTA_INICIAL,
  type PaqueteRuta,
} from '../../shared/src';

const API_BASE = 'http://localhost:3001/api';
const CACHE_PAQUETE_KEY = 'ariadna_paquete_ruta_v1';
const CACHE_ALERTAS_KEY = 'ariadna_alertas_locales_v1';

export async function cargarPaqueteRuta(): Promise<{ paquete: PaqueteRuta; offline: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/paquete`);
    if (!res.ok) throw new Error('Error de red');
    const paquete: PaqueteRuta = await res.json();
    localStorage.setItem(CACHE_PAQUETE_KEY, JSON.stringify(paquete));
    return { paquete, offline: false };
  } catch {
    const guardado = localStorage.getItem(CACHE_PAQUETE_KEY);
    return {
      paquete: guardado ? JSON.parse(guardado) : PAQUETE_RUTA_INICIAL,
      offline: true,
    };
  }
}

export async function cargarCitas(): Promise<CitaSimulada[]> {
  try {
    const res = await fetch(`${API_BASE}/citas`);
    if (!res.ok) throw new Error('Error de red');
    return await res.json();
  } catch {
    return CITAS_DEMO_INICIALES;
  }
}

export async function provocarCambioSala(citaId: string, nuevoDestinoId: string): Promise<void> {
  await fetch(`${API_BASE}/demo/cambio-sala`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ citaId, nuevoDestinoId }),
  }).catch(() => undefined);
}

export async function alternarAscensorAveriado(averiado: boolean): Promise<void> {
  await fetch(`${API_BASE}/demo/ascensor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ averiado }),
  }).catch(() => undefined);
}

export async function reiniciarDemoServidor(): Promise<void> {
  await fetch(`${API_BASE}/demo/reiniciar`, { method: 'POST' }).catch(() => undefined);
}

export async function obtenerAlertas(): Promise<AlertaAyuda[]> {
  try {
    const res = await fetch(`${API_BASE}/alertas`);
    if (!res.ok) throw new Error('Error de red');
    return await res.json();
  } catch {
    const raw = localStorage.getItem(CACHE_ALERTAS_KEY);
    return raw ? JSON.parse(raw) : [];
  }
}

export async function enviarAlertaAyuda(
  hitoNumero: number,
  hitoLugar: string,
  destinoResumen: string
): Promise<AlertaAyuda> {
  try {
    const res = await fetch(`${API_BASE}/alertas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hitoNumero, hitoLugar, destinoResumen }),
    });
    if (!res.ok) throw new Error('Error de red');
    return await res.json();
  } catch {
    const local: AlertaAyuda = {
      id: `LOC-${Date.now().toString().slice(-4)}`,
      hitoNumero,
      hitoLugar,
      destinoResumen,
      estado: 'pendiente',
      creadaEn: Date.now(),
    };
    const prev = await obtenerAlertas();
    localStorage.setItem(CACHE_ALERTAS_KEY, JSON.stringify([local, ...prev]));
    return local;
  }
}

export async function gestionarAlerta(id: string, accion: 'aceptar' | 'cerrar'): Promise<void> {
  await fetch(`${API_BASE}/alertas/${id}/${accion}`, { method: 'POST' }).catch(() => undefined);
}