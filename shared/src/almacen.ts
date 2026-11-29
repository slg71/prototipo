import { CITAS_DEMO_INICIALES, PAQUETE_RUTA_INICIAL } from './hospital-ficticio.ts';
import type { AlertaAyuda, CitaSimulada, PaqueteRuta } from './tipos.ts';

export class AlmacenAriadna {
  private paquete: PaqueteRuta = structuredClone(PAQUETE_RUTA_INICIAL);
  private citas: CitaSimulada[] = structuredClone(CITAS_DEMO_INICIALES);
  private alertas: AlertaAyuda[] = [];
  private tiempoEscaladoMs: number;

  constructor(tiempoEscaladoMs = 20_000) {
    // 20 s por defecto en modo demostrador para poder ver el escalado en directo
    this.tiempoEscaladoMs = tiempoEscaladoMs;
  }

  obtenerPaquete(): PaqueteRuta {
    return this.paquete;
  }

  alternarAscensorAveriado(averiado: boolean): PaqueteRuta {
    this.paquete.ascensorBloqueBAveriado = averiado;
    return this.paquete;
  }

  obtenerCitas(): CitaSimulada[] {
    return this.citas;
  }

  provocarCambioSala(citaId: string, nuevoDestinoId: string): CitaSimulada | undefined {
    const cita = this.citas.find((c) => c.id === citaId);
    const destino = this.paquete.destinos[nuevoDestinoId];
    if (!cita || !destino) return undefined;

    cita.destinoId = nuevoDestinoId;
    cita.avisoCambio = {
      va: `Canvi de sala: ara va a la CONSULTA ${destino.consulta} (Planta ${destino.planta}).`,
      es: `Cambio de sala: ahora va a la CONSULTA ${destino.consulta} (Planta ${destino.planta}).`,
      en: `Room change: now go to ROOM ${destino.consulta} (Floor ${destino.planta}).`,
      ar: `تغيير الغرفة: توجه الآن إلى عيادة ${destino.consulta} (الطابق ${destino.planta}).`,
      ro: `Schimbare cabinet: mergeți acum la CABINETUL ${destino.consulta} (Etajul ${destino.planta}).`,
    };
    return cita;
  }

  reiniciarDemo(): void {
    this.paquete = structuredClone(PAQUETE_RUTA_INICIAL);
    this.citas = structuredClone(CITAS_DEMO_INICIALES);
    this.alertas = [];
  }

  crearAlerta(hitoNumero: number, hitoLugar: string, destinoResumen: string): AlertaAyuda {
    // Privacidad RGPD: solo se registra el número de hito y el destino, nunca datos personales
    const alerta: AlertaAyuda = {
      id: `AL-${Date.now().toString().slice(-4)}`,
      hitoNumero,
      hitoLugar,
      destinoResumen,
      estado: 'pendiente',
      creadaEn: Date.now(),
    };
    this.alertas.unshift(alerta);
    return alerta;
  }

  listarAlertas(): AlertaAyuda[] {
    const ahora = Date.now();
    for (const alerta of this.alertas) {
      if (alerta.estado === 'pendiente' && ahora - alerta.creadaEn >= this.tiempoEscaladoMs) {
        alerta.estado = 'escalada_mostrador';
      }
    }
    return this.alertas;
  }

  aceptarAlerta(id: string, personal = 'Celador · Planta 2'): AlertaAyuda | undefined {
    const alerta = this.alertas.find((a) => a.id === id);
    if (!alerta) return undefined;
    alerta.estado = 'en_camino';
    alerta.atendidaPor = personal;
    return alerta;
  }

  cerrarAlerta(id: string): AlertaAyuda | undefined {
    const alerta = this.alertas.find((a) => a.id === id);
    if (!alerta) return undefined;
    alerta.estado = 'resuelta';
    return alerta;
  }
}