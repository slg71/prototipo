import type { Destino, PaqueteRuta, PasoRuta, RecorridoCalculado } from './tipos.ts';

export function calcularRecorrido(
  paquete: PaqueteRuta,
  destinoId: string,
  opciones: { rutaRapida?: boolean; desdeHitoNumero?: number } = {}
): RecorridoCalculado {
  const destino = paquete.destinos[destinoId];
  if (!destino) {
    throw new Error(`Destino no encontrado: ${destinoId}`);
  }

  const hilo = paquete.hilos[destino.hiloId];
  let rutaAlternativaPorAveria = false;
  let base: PasoRuta[];

  // Si el ascensor del Bloque B está averiado, desvía automáticamente a la ruta alternativa (RF-19)
  if (paquete.ascensorBloqueBAveriado && destino.pasosRapidos?.length) {
    base = destino.pasosRapidos;
    rutaAlternativaPorAveria = true;
  } else if (opciones.rutaRapida && destino.pasosRapidos?.length) {
    base = destino.pasosRapidos;
  } else {
    base = destino.pasosAccesibles;
  }

  let pasos = [...base];

  // Recálculo automático si la persona confirma estar en un hito concreto (RF-10)
  if (opciones.desdeHitoNumero !== undefined) {
    const idx = pasos.findIndex((p) => p.numeroHito === opciones.desdeHitoNumero);
    if (idx !== -1) {
      pasos = pasos.slice(idx);
    } else {
      const hitoActual = Object.values(paquete.hitos).find(
        (h) => h.numero === opciones.desdeHitoNumero
      );
      if (hitoActual) {
        pasos = [
          {
            hitoId: hitoActual.id,
            numeroHito: hitoActual.numero,
            lugar: hitoActual.lugar,
            accion: {
              va: 'Torne al passadís principal i busque el seu símbol.',
              es: 'Vuelva al pasillo principal y busque su símbolo.',
              en: 'Return to the main corridor and look for your symbol.',
              ar: 'عد إلى الممر الرئيسي وابحث عن رمزك.',
              ro: 'Întoarceți-vă pe coridorul principal și căutați simbolul.',
            },
            descripcionVisual: hitoActual.descripcionVisual,
            pictograma: hitoActual.pictograma,
            flecha: 'recto',
          },
          ...pasos,
        ];
      }
    }
  }

  return {
    destino,
    hilo,
    pasos: pasos.slice(0, 6), // Máximo 6 hitos por recorrido (6.2)
    rutaAlternativaPorAveria,
  };
}

export function buscarDestinoPorCodigo(paquete: PaqueteRuta, codigo: string): Destino | undefined {
  const limpio = codigo.trim();
  return Object.values(paquete.destinos).find(
    (d) => d.codigoCorto === limpio || d.id.toLowerCase() === limpio.toLowerCase()
  );
}