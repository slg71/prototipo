export type Idioma = 'va' | 'es' | 'en' | 'ar' | 'ro';

export type SimboloHilo = 'triangulo' | 'circulo' | 'cuadrado' | 'rombo';

export type DireccionFlecha = 'recto' | 'izquierda' | 'derecha' | 'subir' | 'bajar';

export interface Hilo {
  id: string;
  simbolo: SimboloHilo;
  iconoTexto: string; // Nunca solo color: símbolo + color + nombre
  colorHex: string;
  colorFondoSuave: string;
  nombre: Record<Idioma, string>;
}

export interface HiloEnHito {
  hiloId: string;
  flecha: DireccionFlecha;
}

export interface Hito {
  id: string;
  numero: number;
  codigoCorto: string;
  lugar: Record<Idioma, string>;
  descripcionVisual: Record<Idioma, string>;
  pictograma: 'kiosco' | 'pasillo' | 'ascensor' | 'escaleras' | 'cafeteria' | 'consulta';
  esHitoAyuda: boolean;
  hilosPresentes: HiloEnHito[];
}

export interface PasoRuta {
  hitoId: string;
  numeroHito: number;
  lugar: Record<Idioma, string>;
  accion: Record<Idioma, string>; // Una sola acción en Lectura Fácil
  descripcionVisual: Record<Idioma, string>;
  pictograma: Hito['pictograma'];
  flecha: DireccionFlecha;
  usaAscensor?: boolean;
}

export interface Destino {
  id: string;
  codigoCorto: string; // Para introducir sin escanear QR
  edificio: string;
  bloque: string;
  planta: string;
  consulta: string;
  hiloId: string;
  pasosAccesibles: PasoRuta[]; // 4 a 6 hitos (por defecto, sin escaleras)
  pasosRapidos?: PasoRuta[];   // Opcional (con escaleras)
}

export interface CitaSimulada {
  id: string;
  sipEnmascarado: string; // Solo se usa en el kiosco, nunca viaja en el QR
  hora: string;
  destinoId: string;
  avisoCambio?: Record<Idioma, string>;
}

export interface PaqueteRuta {
  version: string;
  centro: string;
  hilos: Record<string, Hilo>;
  hitos: Record<string, Hito>;
  destinos: Record<string, Destino>;
  ascensorBloqueBAveriado: boolean;
}

export interface RecorridoCalculado {
  destino: Destino;
  hilo: Hilo;
  pasos: PasoRuta[]; // Máximo 6 hitos (regla de carga cognitiva)
  rutaAlternativaPorAveria: boolean;
}

export type EstadoAlerta = 'pendiente' | 'en_camino' | 'escalada_mostrador' | 'resuelta';

export interface AlertaAyuda {
  id: string;
  hitoNumero: number;
  hitoLugar: string;
  destinoResumen: string;
  estado: EstadoAlerta;
  atendidaPor?: string;
  creadaEn: number;
}