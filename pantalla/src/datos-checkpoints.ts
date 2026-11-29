export type Idioma = 'va' | 'es' | 'en' | 'ar' | 'ro';

export type SimboloHilo = 'triangulo' | 'circulo' | 'cuadrado';

export type TipoPictograma =
  | 'kiosco'
  | 'ascensor'
  | 'cafeteria'
  | 'pasillo'
  | 'consulta'
  | 'seguir-recto'
  | 'subir-ascensor'
  | 'girar-derecha'
  | 'girar-izquierda'
  | 'esperar-sentado';

export type DireccionFlecha = 'recto' | 'subir' | 'derecha' | 'izquierda';

export interface Hilo {
  id: string;
  simbolo: SimboloHilo;
  colorHex: string;
  colorFondo: string;
  nombre: Record<Idioma, string>;
}

export interface HiloEnCheckpoint {
  hiloId: string;
  flecha: DireccionFlecha;
  pictogramaAccion: TipoPictograma;
  indicacionCorta: Record<Idioma, string>;
}

export interface Checkpoint {
  id: string;
  numero: number;
  codigoCorto: string;
  lugar: Record<Idioma, string>;
  referenciaVisual: Record<Idioma, string>;
  pictogramaLugar: TipoPictograma;
  tieneBotonAyuda: boolean;
  hilosPresentes: HiloEnCheckpoint[];
}

export interface TicketSimulado {
  id: string;
  etiqueta: string;
  hiloId: string;
  destino: Record<Idioma, string>;
  siguientePaso: Record<Idioma, string>;
  pictogramaAccion: TipoPictograma;
  flecha: DireccionFlecha;
  avisoCambioSala?: Record<Idioma, string>;
}

export const ETIQUETAS_IDIOMA: Record<Idioma, string> = {
  va: 'Valencià',
  es: 'Castellano',
  en: 'English',
  ar: 'العربية',
  ro: 'Română',
};

export const TEXTOS_INTERFAZ: Record<
  Idioma,
  {
    estasAqui: string;
    reglaConfirmacion: string;
    reglaDesvio: string;
    acercarTicketTitulo: string;
    acercarTicketSub: string;
    tuSiguientePaso: string;
    cerrarTicket: string;
    botonAyuda: string;
    ayudaEnviadaTitulo: string;
    ayudaEnviadaSub: string;
    cancelarAyuda: string;
    escuchar: string;
    imprimir: string;
    brailleInfo: string;
  }
> = {
  va: {
    estasAqui: 'Vosté és ací · Compare aquest número amb el seu tiquet',
    reglaConfirmacion: 'Si veu el símbol del seu tiquet ací baix: VAS BÉ.',
    reglaDesvio: 'Si no apareix el seu símbol, no és el seu camí. Torne arrere o demane ajuda.',
    acercarTicketTitulo: 'Acoste el seu tiquet al lector',
    acercarTicketSub: 'Per a veure el seu següent pas o avisos de canvi (no llig la targeta SIP)',
    tuSiguientePaso: 'EL SEU SEGÜENT PAS',
    cerrarTicket: 'Tancar vista del tiquet',
    botonAyuda: 'NECESSITE AJUDA ACÍ',
    ayudaEnviadaTitulo: 'AVÍS ENVIAT · VÉNEN CAP A TU, QUEDA’T ACÍ',
    ayudaEnviadaSub: 'Hem avisat el personal més pròxim amb el número d’aquesta fita.',
    cancelarAyuda: 'Ja m’han atés',
    escuchar: 'Escoltar pantalla',
    imprimir: 'Imprimir cartell',
    brailleInfo: 'Relleu i Braille en senyal física',
  },
  es: {
    estasAqui: 'Usted está aquí · Compare este número con su ticket',
    reglaConfirmacion: 'Si ve el símbolo de su ticket aquí abajo: VAS BIEN.',
    reglaDesvio: 'Si no aparece su símbolo, no es su camino. Vuelva atrás o pida ayuda.',
    acercarTicketTitulo: 'Acerque su ticket al lector',
    acercarTicketSub: 'Para ver su siguiente paso o avisos de cambio (no lee la tarjeta SIP)',
    tuSiguientePaso: 'SU SIGUIENTE PASO',
    cerrarTicket: 'Cerrar vista del ticket',
    botonAyuda: 'NECESITO AYUDA AQUÍ',
    ayudaEnviadaTitulo: 'AVISO ENVIADO · VIENEN HACIA TI, QUÉDATE AQUÍ',
    ayudaEnviadaSub: 'Hemos avisado al personal más cercano con el número de este hito.',
    cancelarAyuda: 'Ya me han atendido',
    escuchar: 'Escuchar pantalla',
    imprimir: 'Imprimir cartel',
    brailleInfo: 'Relieve y Braille en señal física',
  },
  en: {
    estasAqui: 'You are here · Match this number with your ticket',
    reglaConfirmacion: 'If you see your ticket symbol below: YOU ARE ON THE RIGHT WAY.',
    reglaDesvio: 'If your symbol is not shown, go back to the previous point or ask for help.',
    acercarTicketTitulo: 'Hold your ticket near the reader',
    acercarTicketSub: 'To check your next step or room changes (does not read your health card)',
    tuSiguientePaso: 'YOUR NEXT STEP',
    cerrarTicket: 'Close ticket view',
    botonAyuda: 'I NEED HELP HERE',
    ayudaEnviadaTitulo: 'ALERT SENT · HELP IS ON THE WAY, STAY HERE',
    ayudaEnviadaSub: 'Nearest staff received this checkpoint number.',
    cancelarAyuda: 'Help arrived',
    escuchar: 'Listen to screen',
    imprimir: 'Print sign',
    brailleInfo: 'Raised print and Braille on physical sign',
  },
  ar: {
    estasAqui: 'أنت هنا · قارن هذا الرقم مع تذكرتك',
    reglaConfirmacion: 'إذا رأيت رمز تذكرتك في الأسفل: أنت في الطريق الصحيح.',
    reglaDesvio: 'إذا لم يظهر رمزك، فهذا ليس طريقك. ارجع أو اطلب المساعدة.',
    acercarTicketTitulo: 'قرّب تذكرتك من القارئ',
    acercarTicketSub: 'لمعرفة خطوتك التالية أو تغيير الغرفة (لا يقرأ البطاقة الصحية)',
    tuSiguientePaso: 'خطوتك التالية',
    cerrarTicket: 'إغلاق عرض التذكرة',
    botonAyuda: 'أحتاج إلى مساعدة هنا',
    ayudaEnviadaTitulo: 'تم إرسال التنبيه · المساعدة قادمة إليك، ابق هنا',
    ayudaEnviadaSub: 'تم إرسال رقم هذه النقطة إلى أقرب موظف.',
    cancelarAyuda: 'تمت مساعدتي',
    escuchar: 'استمع للشاشة',
    imprimir: 'طباعة اللافتة',
    brailleInfo: 'أرقام بارزة وبرايل على اللوحة',
  },
  ro: {
    estasAqui: 'Sunteți aici · Comparați acest număr cu biletul',
    reglaConfirmacion: 'Dacă vedeți simbolul biletului mai jos: MERGEȚI BINE.',
    reglaDesvio: 'Dacă simbolul nu apare, nu este drumul dvs. Întoarceți-vă sau cereți ajutor.',
    acercarTicketTitulo: 'Apropiați biletul de cititor',
    acercarTicketSub: 'Pentru pasul următor sau schimbări de cabinet (nu citește cardul SIP)',
    tuSiguientePaso: 'PASUL DUMNEAVOASTRĂ URMĂTOR',
    cerrarTicket: 'Închide vizualizarea biletului',
    botonAyuda: 'AM NEVOIE DE AJUTOR AICI',
    ayudaEnviadaTitulo: 'ALERTĂ TRIMISĂ · VINE CINEVA SPRE DVS., RĂMÂNEȚI AICI',
    ayudaEnviadaSub: 'Personalul cel mai apropiat a primit numărul acestui punct.',
    cancelarAyuda: 'Am primit ajutor',
    escuchar: 'Ascultă ecranul',
    imprimir: 'Tipărește semnul',
    brailleInfo: 'Relief și Braille pe panoul fizic',
  },
};

export const HILOS: Record<string, Hilo> = {
  'triangulo-naranja': {
    id: 'triangulo-naranja',
    simbolo: 'triangulo',
    colorHex: '#C2410C',
    colorFondo: '#FFEDD5',
    nombre: {
      va: 'Triangle taronja',
      es: 'Triángulo naranja',
      en: 'Orange triangle',
      ar: 'المثلث البرتقالي',
      ro: 'Triunghiul portocaliu',
    },
  },
  'circulo-azul': {
    id: 'circulo-azul',
    simbolo: 'circulo',
    colorHex: '#1D4ED8',
    colorFondo: '#DBEAFE',
    nombre: {
      va: 'Cercle blau',
      es: 'Círculo azul',
      en: 'Blue circle',
      ar: 'الدائرة الزرقاء',
      ro: 'Cercul albastru',
    },
  },
  'cuadrado-verde': {
    id: 'cuadrado-verde',
    simbolo: 'cuadrado',
    colorHex: '#15803D',
    colorFondo: '#DCFCE7',
    nombre: {
      va: 'Quadrat verd',
      es: 'Cuadrado verde',
      en: 'Green square',
      ar: 'المربع الأخضر',
      ro: 'Pătratul verde',
    },
  },
};

export const CHECKPOINTS: Checkpoint[] = [
  {
    id: 'H0',
    numero: 0,
    codigoCorto: '100',
    lugar: {
      va: "Quiosc d'admissió",
      es: 'Kiosco de admisión',
      en: 'Check-in kiosk',
      ar: 'كشك التسجيل',
      ro: 'Chioșcul de înregistrare',
    },
    referenciaVisual: {
      va: 'Vestíbul principal, al costat del taulell blau.',
      es: 'Vestíbulo principal, junto al mostrador azul.',
      en: 'Main lobby, next to the blue desk.',
      ar: 'البهو الرئيسي، بجانب المكتب الأزرق.',
      ro: 'Holul principal, lângă ghișeul albastru.',
    },
    pictogramaLugar: 'kiosco',
    tieneBotonAyuda: true,
    hilosPresentes: [
      {
        hiloId: 'triangulo-naranja',
        flecha: 'recto',
        pictogramaAccion: 'seguir-recto',
        indicacionCorta: {
          va: 'Seguisca recte cap al Bloc B',
          es: 'Siga recto hacia el Bloque B',
          en: 'Go straight to Block B',
          ar: 'سر مباشرة نحو المبنى ب',
          ro: 'Mergeți drept spre Blocul B',
        },
      },
      {
        hiloId: 'circulo-azul',
        flecha: 'izquierda',
        pictogramaAccion: 'girar-izquierda',
        indicacionCorta: {
          va: 'Gire a l’esquerra cap al Bloc A',
          es: 'Gire a la izquierda hacia el Bloque A',
          en: 'Turn left to Block A',
          ar: 'انعطف يساراً نحو المبنى أ',
          ro: 'Virați la stânga spre Blocul A',
        },
      },
      {
        hiloId: 'cuadrado-verde',
        flecha: 'derecha',
        pictogramaAccion: 'girar-derecha',
        indicacionCorta: {
          va: 'Gire a la dreta cap a Analítiques',
          es: 'Gire a la derecha hacia Analíticas',
          en: 'Turn right to Lab Tests',
          ar: 'انعطف يميناً نحو المختبر',
          ro: 'Virați la dreapta spre Analize',
        },
      },
    ],
  },
  {
    id: 'H1',
    numero: 1,
    codigoCorto: '101',
    lugar: {
      va: 'Ascensors del Bloc B',
      es: 'Ascensores del Bloque B',
      en: 'Block B Elevators',
      ar: 'مصاعد المبنى ب',
      ro: 'Lifturile Blocului B',
    },
    referenciaVisual: {
      va: 'Dues portes metàl·liques grises amb cartell B.',
      es: 'Dos puertas metálicas grises con cartel B.',
      en: 'Two grey metal doors with sign B.',
      ar: 'بابان معدنيان رماديان مع لافتة B.',
      ro: 'Două uși metalice gri cu semnul B.',
    },
    pictogramaLugar: 'ascensor',
    tieneBotonAyuda: true,
    hilosPresentes: [
      {
        hiloId: 'triangulo-naranja',
        flecha: 'subir',
        pictogramaAccion: 'subir-ascensor',
        indicacionCorta: {
          va: 'Puge a la PLANTA 2',
          es: 'Suba a la PLANTA 2',
          en: 'Go up to FLOOR 2',
          ar: 'اصعد إلى الطابق 2',
          ro: 'Urcați la ETAJUL 2',
        },
      },
      {
        hiloId: 'cuadrado-verde',
        flecha: 'recto',
        pictogramaAccion: 'seguir-recto',
        indicacionCorta: {
          va: 'Seguisca recte per Planta Baixa',
          es: 'Siga recto por Planta Baja',
          en: 'Continue straight on Ground Floor',
          ar: 'تابع السير في الطابق الأرضي',
          ro: 'Continuați drept pe Parter',
        },
      },
    ],
  },
  {
    id: 'H2',
    numero: 2,
    codigoCorto: '102',
    lugar: {
      va: 'Planta 2 · Eixida ascensor',
      es: 'Planta 2 · Salida ascensor',
      en: 'Floor 2 · Elevator exit',
      ar: 'الطابق 2 · مخرج المصعد',
      ro: 'Etajul 2 · Ieșire lift',
    },
    referenciaVisual: {
      va: 'Passadís ampli amb la cafeteria al fons.',
      es: 'Pasillo amplio con la cafetería al fondo.',
      en: 'Wide corridor with the cafeteria ahead.',
      ar: 'ممر واسع مع الكافتيريا في الخلف.',
      ro: 'Coridor larg cu cafeneaua în față.',
    },
    pictogramaLugar: 'cafeteria',
    tieneBotonAyuda: false,
    hilosPresentes: [
      {
        hiloId: 'triangulo-naranja',
        flecha: 'derecha',
        pictogramaAccion: 'girar-derecha',
        indicacionCorta: {
          va: 'Gire a la DRETA (passe la cafeteria)',
          es: 'Gire a la DERECHA (pase la cafetería)',
          en: 'Turn RIGHT (pass the cafeteria)',
          ar: 'انعطف يميناً (مر بجانب الكافتيريا)',
          ro: 'Virați la DREAPTA (treceți de cafenea)',
        },
      },
    ],
  },
  {
    id: 'H3',
    numero: 3,
    codigoCorto: '103',
    lugar: {
      va: 'Passadís de consultes 10–20',
      es: 'Pasillo de consultas 10–20',
      en: 'Rooms 10–20 corridor',
      ar: 'ممر العيادات 10–20',
      ro: 'Coridorul cabinetelor 10–20',
    },
    referenciaVisual: {
      va: 'Cadires blaves a la dreta i números grans a les portes.',
      es: 'Sillas azules a la derecha y números grandes en las puertas.',
      en: 'Blue chairs on the right and large numbers on doors.',
      ar: 'كراسي زرقاء على اليمين وأرقام كبيرة على الأبواب.',
      ro: 'Scaune albastre pe dreapta și numere mari pe uși.',
    },
    pictogramaLugar: 'pasillo',
    tieneBotonAyuda: true,
    hilosPresentes: [
      {
        hiloId: 'triangulo-naranja',
        flecha: 'recto',
        pictogramaAccion: 'seguir-recto',
        indicacionCorta: {
          va: 'Seguisca recte fins al seu número de consulta',
          es: 'Siga recto hasta su número de consulta',
          en: 'Continue straight to your room number',
          ar: 'سر مباشرة حتى رقم عيادتك',
          ro: 'Mergeți drept până la numărul cabinetului',
        },
      },
    ],
  },
  {
    id: 'H4',
    numero: 4,
    codigoCorto: '104',
    lugar: {
      va: 'Consulta 14 · Sala d’espera',
      es: 'Consulta 14 · Sala de espera',
      en: 'Room 14 · Waiting area',
      ar: 'عيادة 14 · قاعة الانتظار',
      ro: 'Cabinetul 14 · Sala de așteptare',
    },
    referenciaVisual: {
      va: 'Porta taronja número 14 a l’esquerra.',
      es: 'Puerta naranja número 14 a la izquierda.',
      en: 'Orange door number 14 on the left.',
      ar: 'الباب البرتقالي رقم 14 على اليسار.',
      ro: 'Ușa portocalie numărul 14 pe stânga.',
    },
    pictogramaLugar: 'consulta',
    tieneBotonAyuda: false,
    hilosPresentes: [
      {
        hiloId: 'triangulo-naranja',
        flecha: 'izquierda',
        pictogramaAccion: 'esperar-sentado',
        indicacionCorta: {
          va: 'Ja ha arribat · Espere assegut',
          es: 'Ya ha llegado · Espere sentado',
          en: 'You have arrived · Please sit and wait',
          ar: 'لقد وصلت · انتظر جالساً',
          ro: 'Ați ajuns · Așteptați așezat',
        },
      },
    ],
  },
];

export const TICKETS_SIMULADOS: TicketSimulado[] = [
  {
    id: 'T-14',
    etiqueta: '▲ Consulta 14 (Bloque B · P2)',
    hiloId: 'triangulo-naranja',
    destino: {
      va: 'CONSULTA 14 · BLOC B · PLANTA 2',
      es: 'CONSULTA 14 · BLOQUE B · PLANTA 2',
      en: 'ROOM 14 · BLOCK B · FLOOR 2',
      ar: 'عيادة 14 · المبنى ب · الطابق 2',
      ro: 'CABINETUL 14 · BLOCUL B · ETAJUL 2',
    },
    siguientePaso: {
      va: 'Puge a la PLANTA 2 amb l’ascensor i gire a la DRETA.',
      es: 'Suba a la PLANTA 2 en el ascensor y gire a la DERECHA.',
      en: 'Take the elevator up to FLOOR 2 and turn RIGHT.',
      ar: 'اصعد إلى الطابق 2 بالمصعد وانعطف يميناً.',
      ro: 'Urcați la ETAJUL 2 cu liftul și virați la DREAPTA.',
    },
    pictogramaAccion: 'subir-ascensor',
    flecha: 'subir',
  },
  {
    id: 'T-18-CAMBIO',
    etiqueta: '▲ Consulta 18 (con cambio de sala)',
    hiloId: 'triangulo-naranja',
    destino: {
      va: 'CONSULTA 18 · BLOC B · PLANTA 2',
      es: 'CONSULTA 18 · BLOQUE B · PLANTA 2',
      en: 'ROOM 18 · BLOCK B · FLOOR 2',
      ar: 'عيادة 18 · المبنى ب · الطابق 2',
      ro: 'CABINETUL 18 · BLOCUL B · ETAJUL 2',
    },
    siguientePaso: {
      va: 'Seguisca fins al final del passadís: quarta porta a la DRETA.',
      es: 'Siga hasta el final del pasillo: cuarta puerta a la DERECHA.',
      en: 'Continue to the end of the corridor: fourth door on the RIGHT.',
      ar: 'تابع السير حتى نهاية الممر: الباب الرابع على اليمين.',
      ro: 'Continuați până la capătul coridorului: a patra ușă pe DREAPTA.',
    },
    pictogramaAccion: 'seguir-recto',
    flecha: 'recto',
    avisoCambioSala: {
      va: 'AVÍS: La seua cita ha canviat de la Consulta 14 a la CONSULTA 18.',
      es: 'AVISO: Su cita ha cambiado de la Consulta 14 a la CONSULTA 18.',
      en: 'NOTICE: Your appointment moved from Room 14 to ROOM 18.',
      ar: 'تنبيه: تم نقل موعدك من عيادة 14 إلى عيادة 18.',
      ro: 'ANUNȚ: Programarea dvs. s-a mutat de la Cabinetul 14 la CABINETUL 18.',
    },
  },
];