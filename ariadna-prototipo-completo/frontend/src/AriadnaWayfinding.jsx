import React, { useState, useEffect } from 'react';
import {
  Volume2,
  QrCode,
  AlertTriangle,
  CheckCircle2,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  Accessibility,
  Smartphone,
  Monitor,
  Columns,
  RotateCcw,
  Bell,
  HelpCircle,
  WifiOff,
  Sliders,
  ChevronDown,
  ChevronUp,
  Printer,
  Eye,
  Compass,
  ShieldAlert,
  UserCheck
} from 'lucide-react';

const IDIOMAS = {
  va: { label: 'Valencià', locale: 'ca-ES', dir: 'ltr' },
  es: { label: 'Castellano', locale: 'es-ES', dir: 'ltr' },
  en: { label: 'English', locale: 'en-GB', dir: 'ltr' },
  ar: { label: 'العربية', locale: 'ar-SA', dir: 'rtl' },
  ro: { label: 'Română', locale: 'ro-RO', dir: 'ltr' }
};

const TEXTOS = {
  va: {
    estasAqui: 'Vosté és ací · Compare aquest número amb el seu tiquet',
    reglaOk: 'Si veu el símbol ▲ del seu tiquet ací baix: VAS BÉ.',
    reglaDesvio: 'Si no apareix el seu símbol, no és el seu camí. Torne arrere o demane ajuda.',
    tuSiguientePaso: 'EL SEU SEGÜENT PAS PERSONALITZAT',
    cerrarTicket: 'Tornar a vista general del cartell',
    acercarTicketBtn: 'Acostar / Escanear tiquet en aquesta pantalla',
    quitarTicketBtn: 'Retirar tiquet (vista en repòs)',
    botonAyuda: 'NECESSITE AJUDA ACÍ',
    ayudaEnviadaTitulo: 'AVÍS ENVIAT · VÉNEN CAP A TU, QUEDA’T ACÍ',
    ayudaEnviadaSub: 'Hem avisat el personal més pròxim amb el número d’aquesta fita (sense dades personals).',
    cancelarAyuda: 'Ja m’han atés',
    escuchar: 'Escoltar indicació en veu alta',
    imprimir: 'Imprimir tiquet-guia',
    brailleLabel: 'Placa física tàctil amb relleu i Braille',
    pwaTitulo: 'Guia mòbil pas a pas (Mode sense connexió)',
    pwaSub: 'Camine fins a veure a la paret el cartell amb el mateix número.',
    pwaConfirmarBtn: 'Ja vec el cartell {n} · Següent pas',
    pwaLlegadaBtn: 'Ja he arribat a la meua consulta',
    offlineBadge: 'Funciona sense internet',
    destinoLabel: 'DESTÍ',
    sigueCamino: 'SEGUEIX AQUEST CAMÍ',
    trianguloNaranja: 'Triangle taronja',
    circuloAzul: 'Cercle blau',
    cuadradoVerde: 'Quadrat verd',
    dirRecto: 'Recte',
    dirSubir: 'Pujar',
    dirDerecha: 'Dreta',
    dirIzquierda: 'Esquerra',
    dirLlegada: 'Arribada',
    avisoCambioSala: 'AVÍS IMPORTANT: La seua cita ha canviat de la Consulta 14 a la CONSULTA 18 (Planta 2).',
    avisoAveriaPmr: 'RUTA ADAPTADA (PMR): Ascensor Bloc B avariat. Segueix ruta accessible sense escales per l’Ascensor Bloc C.',
    avisoAveriaGeneral: 'INCIDÈNCIA ASCENSOR BLOC B: Desviament automàtic per escales centrals (sense ascensor).'
  },
  es: {
    estasAqui: 'Usted está aquí · Compare este número con su ticket',
    reglaOk: 'Si ve el símbolo ▲ de su ticket aquí abajo: VAS BIEN.',
    reglaDesvio: 'Si no aparece su símbolo, no es su camino. Vuelva atrás o pida ayuda.',
    tuSiguientePaso: 'SU SIGUIENTE PASO PERSONALIZADO',
    cerrarTicket: 'Volver a vista general del cartel',
    acercarTicketBtn: 'Acercar / Escanear ticket en esta pantalla',
    quitarTicketBtn: 'Retirar ticket (vista en reposo)',
    botonAyuda: 'NECESITO AYUDA AQUÍ',
    ayudaEnviadaTitulo: 'AVISO ENVIADO · VIENEN HACIA TI, QUÉDATE AQUÍ',
    ayudaEnviadaSub: 'Hemos avisado al personal más cercano con el número de este hito (sin datos personales).',
    cancelarAyuda: 'Ya me han atendido',
    escuchar: 'Escuchar indicación en voz alta',
    imprimir: 'Imprimir ticket-guía',
    brailleLabel: 'Placa física táctil con relieve y Braille',
    pwaTitulo: 'Guía móvil paso a paso (Modo sin conexión)',
    pwaSub: 'Camine hasta ver en la pared el cartel con el mismo número.',
    pwaConfirmarBtn: 'Ya veo el cartel {n} · Siguiente paso',
    pwaLlegadaBtn: 'Ya he llegado a mi consulta',
    offlineBadge: 'Funciona sin internet',
    destinoLabel: 'DESTINO',
    sigueCamino: 'SIGUE ESTE CAMINO',
    trianguloNaranja: 'Triángulo naranja',
    circuloAzul: 'Círculo azul',
    cuadradoVerde: 'Cuadrado verde',
    dirRecto: 'Recto',
    dirSubir: 'Subir',
    dirDerecha: 'Derecha',
    dirIzquierda: 'Izquierda',
    dirLlegada: 'Llegada',
    avisoCambioSala: 'AVISO IMPORTANTE: Su cita ha cambiado de la Consulta 14 a la CONSULTA 18 (Planta 2).',
    avisoAveriaPmr: 'RUTA ADAPTADA (PMR): Ascensor Bloque B averiado. Siga ruta accesible sin escaleras por Ascensor Bloque C.',
    avisoAveriaGeneral: 'INCIDENCIA ASCENSOR BLOQUE B: Desvío automático por escaleras centrales (sin ascensor).'
  },
  en: {
    estasAqui: 'You are here · Match this number with your ticket',
    reglaOk: 'If you see your ticket symbol ▲ below: YOU ARE ON THE RIGHT WAY.',
    reglaDesvio: 'If your symbol is not shown, this is not your route. Go back or ask for help.',
    tuSiguientePaso: 'YOUR PERSONALIZED NEXT STEP',
    cerrarTicket: 'Back to general checkpoint view',
    acercarTicketBtn: 'Scan / Hold ticket near this screen',
    quitarTicketBtn: 'Remove ticket (idle view)',
    botonAyuda: 'I NEED HELP HERE',
    ayudaEnviadaTitulo: 'ALERT SENT · HELP IS ON THE WAY, STAY HERE',
    ayudaEnviadaSub: 'Nearest staff received this checkpoint number (zero personal data shared).',
    cancelarAyuda: 'Help arrived',
    escuchar: 'Read instruction aloud',
    imprimir: 'Print guide ticket',
    brailleLabel: 'Tactile physical wall plate with raised print & Braille',
    pwaTitulo: 'Step-by-step mobile guide (Offline mode)',
    pwaSub: 'Walk until you see the wall sign with the matching number.',
    pwaConfirmarBtn: 'I see sign {n} · Next step',
    pwaLlegadaBtn: 'I have arrived at my room',
    offlineBadge: 'Works offline',
    destinoLabel: 'DESTINATION',
    sigueCamino: 'FOLLOW THIS PATH',
    trianguloNaranja: 'Orange triangle',
    circuloAzul: 'Blue circle',
    cuadradoVerde: 'Green square',
    dirRecto: 'Straight',
    dirSubir: 'Go up',
    dirDerecha: 'Right',
    dirIzquierda: 'Left',
    dirLlegada: 'Arrived',
    avisoCambioSala: 'IMPORTANT NOTICE: Your appointment moved from Room 14 to ROOM 18 (Floor 2).',
    avisoAveriaPmr: 'ACCESSIBLE REROUTE (PMR): Block B lift out of order. Follow step-free route via Block C Lift.',
    avisoAveriaGeneral: 'BLOCK B LIFT OUTAGE: Automatic reroute via central stairs.'
  },
  ar: {
    estasAqui: 'أنت هنا · قارن هذا الرقم مع تذكرتك',
    reglaOk: 'إذا رأيت رمز تذكرتك ▲ في الأسفل: أنت في الطريق الصحيح.',
    reglaDesvio: 'إذا لم يظهر رمزك، فهذا ليس طريقك. ارجع أو اطلب المساعدة.',
    tuSiguientePaso: 'خطوتك التالية المخصصة',
    cerrarTicket: 'العودة إلى العرض العام للوحة',
    acercarTicketBtn: 'قرّب التذكرة لمسحها على هذه الشاشة',
    quitarTicketBtn: 'إزالة التذكرة (وضع الاستعداد)',
    botonAyuda: 'أحتاج إلى مساعدة هنا',
    ayudaEnviadaTitulo: 'تم إرسال التنبيه · المساعدة قادمة إليك، ابق هنا',
    ayudaEnviadaSub: 'تم إرسال رقم هذه النقطة إلى أقرب موظف دون أي بيانات شخصية.',
    cancelarAyuda: 'تمت مساعدتي',
    escuchar: 'استمع للتوجيه بصوت عالٍ',
    imprimir: 'طباعة التذكرة الإرشادية',
    brailleLabel: 'لوحة جدارية لمسية بأرقام بارزة وبرايل',
    pwaTitulo: 'دليل الهاتف خطوة بخطوة (يعمل بدون إنترنت)',
    pwaSub: 'امشِ حتى ترى على الجدار اللوحة التي تحمل نفس الرقم.',
    pwaConfirmarBtn: 'أرى اللوحة {n} · الخطوة التالية',
    pwaLlegadaBtn: 'لقد وصلت إلى العيادة',
    offlineBadge: 'يعمل بدون إنترنت',
    destinoLabel: 'الوجهة',
    sigueCamino: 'اتبع هذا المسار',
    trianguloNaranja: 'المثلث البرتقالي',
    circuloAzul: 'الدائرة الزرقاء',
    cuadradoVerde: 'المربع الأخضر',
    dirRecto: 'مباشرة',
    dirSubir: 'اصعد',
    dirDerecha: 'يمين',
    dirIzquierda: 'يسار',
    dirLlegada: 'الوصول',
    avisoCambioSala: 'تنبيه هام: تم نقل موعدك من عيادة 14 إلى عيادة 18 (الطابق 2).',
    avisoAveriaPmr: 'مسار ميسر بدون درج: مصعد المبنى ب متعطل. اتبع المسار الخالي من الدرج عبر مصعد المبنى ج.',
    avisoAveriaGeneral: 'عطل في مصعد المبنى ب: تحويل تلقائي عبر الدرج المركزي.'
  },
  ro: {
    estasAqui: 'Sunteți aici · Comparați acest număr cu biletul',
    reglaOk: 'Dacă vedeți simbolul ▲ al biletului mai jos: MERGEȚI BINE.',
    reglaDesvio: 'Dacă simbolul nu apare, nu este drumul dvs. Întoarceți-vă sau cereți ajutor.',
    tuSiguientePaso: 'PASUL DUMNEAVOASTRĂ URMĂTOR PERSONALIZAT',
    cerrarTicket: 'Înapoi la afișajul general',
    acercarTicketBtn: 'Apropiați / Scanați biletul pe acest ecran',
    quitarTicketBtn: 'Scoateți biletul (stare de repaus)',
    botonAyuda: 'AM NEVOIE DE AJUTOR AICI',
    ayudaEnviadaTitulo: 'ALERTĂ TRIMISĂ · VINE CINEVA SPRE DVS., RĂMÂNEȚI AICI',
    ayudaEnviadaSub: 'Personalul cel mai apropiat a primit numărul acestui punct (fără date personale).',
    cancelarAyuda: 'Am primit ajutor',
    escuchar: 'Ascultă indicația cu voce tare',
    imprimir: 'Tipărește biletul-ghid',
    brailleLabel: 'Placă fizică tactilă cu relief și Braille',
    pwaTitulo: 'Ghid mobil pas cu pas (Mod offline)',
    pwaSub: 'Mergeți până vedeți pe perete panoul cu același număr.',
    pwaConfirmarBtn: 'Văd panoul {n} · Pasul următor',
    pwaLlegadaBtn: 'Am ajuns la cabinet',
    offlineBadge: 'Funcționează fără internet',
    destinoLabel: 'DESTINAȚIE',
    sigueCamino: 'URMAȚI ACEST DRUM',
    trianguloNaranja: 'Triunghiul portocaliu',
    circuloAzul: 'Cercul albastru',
    cuadradoVerde: 'Pătratul verde',
    dirRecto: 'Înainte',
    dirSubir: 'Urcați',
    dirDerecha: 'Dreapta',
    dirIzquierda: 'Stânga',
    dirLlegada: 'Sosire',
    avisoCambioSala: 'ANUNȚ IMPORTANT: Programarea dvs. s-a mutat de la Cabinetul 14 la CABINETUL 18 (Etajul 2).',
    avisoAveriaPmr: 'RUTĂ ADAPTATĂ (PMR): Liftul Blocului B este defect. Urmați ruta fără scări prin Liftul Blocului C.',
    avisoAveriaGeneral: 'DEFECȚIUNE LIFT BLOC B: Redirecționare automată pe scările centrale.'
  }
};

const HITOS_CATALOGO = {
  H0: {
    id: 'H0',
    numero: '0',
    braille: '⠼⠚',
    codigoCorto: '100',
    tipo: 'ruta',
    lugar: {
      va: "Quiosc d'admissió · Vestíbul",
      es: 'Kiosco de admisión · Vestíbulo',
      en: 'Check-in kiosk · Main lobby',
      ar: 'كشك التسجيل · البهو الرئيسي',
      ro: 'Chioșc înregistrare · Hol principal'
    },
    refVisual: {
      va: 'Vestíbul principal, al costat del taulell blau.',
      es: 'Vestíbulo principal, junto al mostrador azul.',
      en: 'Main lobby, next to the blue reception desk.',
      ar: 'البهو الرئيسي، بجانب مكتب الاستقبال الأزرق.',
      ro: 'Holul principal, lângă ghișeul albastru.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'recto', texto: { va: 'Recte cap al Bloc B', es: 'Recto hacia Bloque B', en: 'Straight to Block B', ar: 'مباشرة نحو المبنى ب', ro: 'Înainte spre Blocul B' } },
      { id: 'circulo', flecha: 'izquierda', texto: { va: 'Esquerra cap al Bloc A', es: 'Izquierda hacia Bloque A', en: 'Left to Block A', ar: 'يساراً نحو المبنى أ', ro: 'Stânga spre Blocul A' } },
      { id: 'cuadrado', flecha: 'derecha', texto: { va: 'Dreta cap a Analítiques', es: 'Derecha hacia Analíticas', en: 'Right to Lab Tests', ar: 'يميناً نحو المختبر', ro: 'Dreapta spre Analize' } }
    ]
  },
  H1: {
    id: 'H1',
    numero: '1',
    braille: '⠼⠁',
    codigoCorto: '101',
    tipo: 'ruta',
    lugar: {
      va: 'Ascensors del Bloc B',
      es: 'Ascensores del Bloque B',
      en: 'Block B Elevators',
      ar: 'مصاعد المبنى ب',
      ro: 'Lifturile Blocului B'
    },
    refVisual: {
      va: 'Dues portes metàl·liques grises amb cartell B.',
      es: 'Dos puertas metálicas grises con cartel B.',
      en: 'Two grey metal doors with sign B.',
      ar: 'بابان معدنيان رماديان مع لافتة B.',
      ro: 'Două uși metalice gri cu semnul B.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'subir', texto: { va: 'Puge a la PLANTA 2', es: 'Suba a la PLANTA 2', en: 'Go up to FLOOR 2', ar: 'اصعد إلى الطابق 2', ro: 'Urcați la ETAJUL 2' } },
      { id: 'cuadrado', flecha: 'recto', texto: { va: 'Recte per Planta Baixa', es: 'Recto por Planta Baja', en: 'Straight on Ground Floor', ar: 'مباشرة في الطابق الأرضي', ro: 'Înainte pe Parter' } }
    ]
  },
  H2: {
    id: 'H2',
    numero: '2',
    braille: '⠼⠃',
    codigoCorto: '102',
    tipo: 'ruta',
    lugar: {
      va: 'Planta 2 · Eixida ascensor',
      es: 'Planta 2 · Salida ascensor',
      en: 'Floor 2 · Elevator exit',
      ar: 'الطابق 2 · مخرج المصعد',
      ro: 'Etajul 2 · Ieșire lift'
    },
    refVisual: {
      va: 'Passadís ampli amb la cafeteria al fons.',
      es: 'Pasillo amplio con la cafetería al fondo.',
      en: 'Wide corridor with the cafeteria ahead.',
      ar: 'ممر واسع مع الكافتيريا في الخلف.',
      ro: 'Coridor larg cu cafeneaua în față.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'derecha', texto: { va: 'Gire a la DRETA (passe la cafeteria)', es: 'Gire a la DERECHA (pase la cafetería)', en: 'Turn RIGHT (pass the cafeteria)', ar: 'انعطف يميناً (مر بجانب الكافتيريا)', ro: 'Virați la DREAPTA (treceți de cafenea)' } }
    ]
  },
  H3: {
    id: 'H3',
    numero: '3',
    braille: '⠼⠉',
    codigoCorto: '103',
    tipo: 'ruta',
    lugar: {
      va: 'Passadís de consultes 10–20',
      es: 'Pasillo de consultas 10–20',
      en: 'Rooms 10–20 corridor',
      ar: 'ممر العيادات 10–20',
      ro: 'Coridorul cabinetelor 10–20'
    },
    refVisual: {
      va: 'Cadires blaves a la dreta i números grans a les portes.',
      es: 'Sillas azules a la derecha y números grans en las puertas.',
      en: 'Blue chairs on the right and large numbers on doors.',
      ar: 'كراسي زرقاء على اليمين وأرقام كبيرة على الأبواب.',
      ro: 'Scaune albastre pe dreapta și numere mari pe uși.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'recto', texto: { va: 'Seguisca recte fins a la seua consulta', es: 'Siga recto hasta su consulta', en: 'Continue straight to your room', ar: 'سر مباشرة حتى عيادتك', ro: 'Mergeți drept până la cabinet' } }
    ]
  },
  H4: {
    id: 'H4',
    numero: '4',
    braille: '⠼⠙',
    codigoCorto: '104',
    tipo: 'ruta',
    lugar: {
      va: 'Consulta 14 · Sala d’espera',
      es: 'Consulta 14 · Sala de espera',
      en: 'Room 14 · Waiting area',
      ar: 'عيادة 14 · قاعة الانتظار',
      ro: 'Cabinetul 14 · Sala de așteptare'
    },
    refVisual: {
      va: 'Segona porta a l’esquerra amb número 14 en taronja.',
      es: 'Segunda puerta a la izquierda con número 14 en naranja.',
      en: 'Second door on the left with orange number 14.',
      ar: 'الباب الثاني على اليسار برقم 14 باللون البرتقالي.',
      ro: 'A doua ușă pe stânga cu numărul 14 în portocaliu.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'izquierda', texto: { va: 'Ja ha arribat · Espere assegut', es: 'Ya ha llegado · Espere sentado', en: 'Arrived · Please sit and wait', ar: 'لقد وصلت · انتظر جالساً', ro: 'Ați ajuns · Așteptați așezat' } }
    ]
  },
  H5: {
    id: 'H5',
    numero: '5',
    braille: '⠼⠑',
    codigoCorto: '105',
    tipo: 'ruta',
    lugar: {
      va: 'Consulta 18 · Sala d’espera',
      es: 'Consulta 18 · Sala de espera',
      en: 'Room 18 · Waiting area',
      ar: 'عيادة 18 · قاعة الانتظار',
      ro: 'Cabinetul 18 · Sala de așteptare'
    },
    refVisual: {
      va: 'Quarta porta a la dreta, al final del passadís.',
      es: 'Cuarta puerta a la derecha, al final del pasillo.',
      en: 'Fourth door on the right, at the end of the corridor.',
      ar: 'الباب الرابع على اليمين، في نهاية الممر.',
      ro: 'A patra ușă pe dreapta, la capătul coridorului.'
    },
    hilosPresentes: [
      { id: 'triangulo', flecha: 'derecha', texto: { va: 'Ja ha arribat · Espere assegut', es: 'Ya ha llegado · Espere sentado', en: 'Arrived · Please sit and wait', ar: 'لقد وصلت · انتظر جالساً', ro: 'Ați ajuns · Așteptați așezat' } }
    ]
  },
  DESVIO_A: {
    id: 'DESVIO_A',
    numero: 'A1',
    braille: '⠁⠼⠁',
    codigoCorto: '901',
    tipo: 'desvio',
    lugar: {
      va: 'Passadís Bloc A · Radiologia (Zona Cercle Blau)',
      es: 'Pasillo Bloque A · Radiología (Zona Círculo Azul)',
      en: 'Block A Corridor · Radiology (Blue Circle Zone)',
      ar: 'ممر المبنى أ · الأشعة (منطقة الدائرة الزرقاء)',
      ro: 'Coridor Bloc A · Radiologie (Zona Cercul Albastru)'
    },
    refVisual: {
      va: 'Passadís amb senyalització blava. No apareix el Triangle Taronja.',
      es: 'Pasillo con señalización azul. No aparece el Triángulo Naranja.',
      en: 'Corridor with blue signage. Orange Triangle is not present here.',
      ar: 'ممر بلوحات زرقاء. المثلث البرتقالي غير موجود هنا.',
      ro: 'Coridor cu semnalizare albastră. Triunghiul Portocaliu nu apare aici.'
    },
    hilosPresentes: [
      { id: 'circulo', flecha: 'recto', texto: { va: 'Recte cap a Radiologia', es: 'Recto hacia Radiología', en: 'Straight to Radiology', ar: 'مباشرة نحو الأشعة', ro: 'Înainte spre Radiologie' } }
    ]
  },
  ESCALERAS: {
    id: 'ESCALERAS',
    numero: 'ESC',
    braille: '⠑⠎⠉',
    codigoCorto: '902',
    tipo: 'barrera',
    lugar: {
      va: 'Escales Centrals · Accés sense ascensor',
      es: 'Escaleras Centrales · Acceso sin ascensor',
      en: 'Central Stairs · Step-only access',
      ar: 'الدرج المركزي · وصول بدون مصعد',
      ro: 'Scările Centrale · Acces fără lift'
    },
    refVisual: {
      va: 'Tram de 24 graons amb passamà doble.',
      es: 'Tramo de 24 peldaños con pasamanos doble.',
      en: 'Flight of 24 steps with double handrail.',
      ar: 'درج من 24 درجة بدرابزين مزدوج.',
      ro: 'Scări cu 24 de trepte și balustradă dublă.'
    },
    hilosPresentes: []
  }
};

function SimboloHilo({ tipo = 'triangulo', size = 36 }) {
  if (tipo === 'circulo') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#1D4ED8" />
      </svg>
    );
  }
  if (tipo === 'cuadrado') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="4" fill="#15803D" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,4 44,42 4,42" fill="#C2410C" />
    </svg>
  );
}

function FlechaIcono({ direccion, className = 'w-8 h-8' }) {
  if (direccion === 'subir') return <ArrowUp className={className} strokeWidth={3} />;
  if (direccion === 'derecha') return <ArrowRight className={className} strokeWidth={3} />;
  if (direccion === 'izquierda') return <ArrowLeft className={className} strokeWidth={3} />;
  if (direccion === 'llegada') return <CheckCircle2 className={className} strokeWidth={3} />;
  return <ArrowUp className={className} strokeWidth={3} />;
}

export default function AriadnaWayfinding() {
  // Estado del Panel de Simulación para Desarrolladores
  const [vista, setVista] = useState('ambas'); // 'checkpoint' | 'pwa' | 'ambas'
  const [hitoActualId, setHitoActualId] = useState('H1');
  const [movilidad, setMovilidad] = useState('pmr'); // 'pmr' | 'general'
  const [ascensorBAveriado, setAscensorBAveriado] = useState(false);
  const [cambioSala18, setCambioSala18] = useState(false);
  const [ticketEscaneado, setTicketEscaneado] = useState(true);
  const [guiaDevAbierta, setGuiaDevAbierta] = useState(false);

  // Estado de Accesibilidad e Interacción del Paciente
  const [idioma, setIdioma] = useState('es');
  const [escalaTexto, setEscalaTexto] = useState('normal'); // 'normal' | 'grande' | 'muy-grande'
  const [altoContraste, setAltoContraste] = useState(false);
  const [ayudaSolicitada, setAyudaSolicitada] = useState(false);
  const [velocidadVoz, setVelocidadVoz] = useState(0.95);
  const [codigoManual, setCodigoManual] = useState('');

  const t = TEXTOS[idioma];
  const hitoActual = HITOS_CATALOGO[hitoActualId] || HITOS_CATALOGO.H0;
  const consultaDestino = cambioSala18 ? '18' : '14';
  const codigoTicket = cambioSala18 ? '4825' : '4821';

  // Construcción dinámica de los pasos de la ruta según perfil PMR / General, avería y cambio de sala
  const construirPasosRuta = () => {
    const pasoFinal = cambioSala18
      ? {
          hitoId: 'H5',
          numero: '5',
          lugar: HITOS_CATALOGO.H5.lugar[idioma],
          accion: {
            va: 'Quarta porta a la DRETA (Consulta 18). Espere assegut.',
            es: 'Cuarta puerta a la DERECHA (Consulta 18). Espere sentado.',
            en: 'Fourth door on the RIGHT (Room 18). Please sit and wait.',
            ar: 'الباب الرابع على اليمين (عيادة 18). انتظر جالساً.',
            ro: 'A patra ușă pe DREAPTA (Cabinetul 18). Așteptați așezat.'
          }[idioma],
          flecha: 'llegada'
        }
      : {
          hitoId: 'H4',
          numero: '4',
          lugar: HITOS_CATALOGO.H4.lugar[idioma],
          accion: {
            va: 'Segona porta a l’ESQUERRA (Consulta 14). Espere assegut.',
            es: 'Segunda puerta a la IZQUIERDA (Consulta 14). Espere sentado.',
            en: 'Second door on the LEFT (Room 14). Please sit and wait.',
            ar: 'الباب الثاني على اليسار (عيادة 14). انتظر جالساً.',
            ro: 'A doua ușă pe STÂNGA (Cabinetul 14). Așteptați așezat.'
          }[idioma],
          flecha: 'llegada'
        };

    // Caso 1: Ascensor Bloque B averiado + Paciente PMR -> NUNCA usar escaleras, usar Ascensor Bloque C
    if (ascensorBAveriado && movilidad === 'pmr') {
      return [
        {
          hitoId: 'H0',
          numero: '0',
          lugar: HITOS_CATALOGO.H0.lugar[idioma],
          accion: {
            va: 'Desviament accessible: gire a la DRETA cap a l’Ascensor del Bloc C (sense escales).',
            es: 'Desvío accesible: gire a la DERECHA hacia el Ascensor del Bloque C (sin escaleras).',
            en: 'Accessible detour: turn RIGHT toward Block C Elevator (step-free).',
            ar: 'تحويل ميسر: انعطف يميناً نحو مصعد المبنى ج (بدون درج).',
            ro: 'Ocolire accesibilă: virați la DREAPTA spre Liftul Blocului C (fără scări).'
          }[idioma],
          flecha: 'derecha'
        },
        {
          hitoId: 'H1',
          numero: '1C',
          lugar: {
            va: 'Ascensor Accessible Bloc C',
            es: 'Ascensor Accesible Bloque C',
            en: 'Accessible Lift Block C',
            ar: 'المصعد الميسر المبنى ج',
            ro: 'Lift Accesibil Bloc C'
          }[idioma],
          accion: {
            va: 'Puge a la PLANTA 2 amb l’ascensor accessible.',
            es: 'Suba a la PLANTA 2 en el ascensor accesible.',
            en: 'Take the accessible lift up to FLOOR 2.',
            ar: 'اصعد إلى الطابق 2 بالمصعد الميسر.',
            ro: 'Urcați la ETAJUL 2 cu liftul accesibil.'
          }[idioma],
          flecha: 'subir'
        },
        {
          hitoId: 'H3',
          numero: '3',
          lugar: HITOS_CATALOGO.H3.lugar[idioma],
          accion: {
            va: `Seguisca recte pel passadís sense barreres fins a la consulta ${consultaDestino}.`,
            es: `Siga recto por el pasillo sin barreras hasta la consulta ${consultaDestino}.`,
            en: `Continue straight along the step-free corridor to room ${consultaDestino}.`,
            ar: `تابع السير مباشرة في الممر الخالي من العوائق حتى عيادة ${consultaDestino}.`,
            ro: `Continuați drept pe coridorul fără bariere până la cabinetul ${consultaDestino}.`
          }[idioma],
          flecha: 'recto'
        },
        pasoFinal
      ];
    }

    // Caso 2: Ascensor Bloque B averiado + Perfil General -> Desvío automático por escaleras centrales
    if (ascensorBAveriado && movilidad === 'general') {
      return [
        {
          hitoId: 'H0',
          numero: '0',
          lugar: HITOS_CATALOGO.H0.lugar[idioma],
          accion: {
            va: 'Ascensor en revisió: puge per les ESCALES CENTRALS (passamà doble a la dreta).',
            es: 'Ascensor en revisión: suba por las ESCALERAS CENTRALES (pasamanos doble a la derecha).',
            en: 'Elevator out of order: go up via CENTRAL STAIRS (double handrail on right).',
            ar: 'المصعد قيد الصيانة: اصعد عبر الدرج المركزي.',
            ro: 'Lift în revizie: urcați pe SCĂRILE CENTRALE.'
          }[idioma],
          flecha: 'subir'
        },
        {
          hitoId: 'H3',
          numero: '3',
          lugar: HITOS_CATALOGO.H3.lugar[idioma],
          accion: {
            va: `Seguisca recte fins a la consulta ${consultaDestino}.`,
            es: `Siga recto hasta la consulta ${consultaDestino}.`,
            en: `Continue straight to room ${consultaDestino}.`,
            ar: `سر مباشرة حتى عيادة ${consultaDestino}.`,
            ro: `Mergeți drept până la cabinetul ${consultaDestino}.`
          }[idioma],
          flecha: 'recto'
        },
        pasoFinal
      ];
    }

    // Caso 3: Ruta estándar accesible (por defecto sin escaleras)
    return [
      {
        hitoId: 'H0',
        numero: '0',
        lugar: HITOS_CATALOGO.H0.lugar[idioma],
        accion: {
          va: 'Vosté és ací. Seguisca recte cap als ascensors del Bloc B.',
          es: 'Usted está aquí. Siga recto hacia los ascensores del Bloque B.',
          en: 'You are here. Go straight toward Block B elevators.',
          ar: 'أنت هنا. سر مباشرة نحو مصاعد المبنى ب.',
          ro: 'Sunteți aici. Mergeți drept spre lifturile Blocului B.'
        }[idioma],
        flecha: 'recto'
      },
      {
        hitoId: 'H1',
        numero: '1',
        lugar: HITOS_CATALOGO.H1.lugar[idioma],
        accion: {
          va: 'Puge a la PLANTA 2 amb l’ascensor.',
          es: 'Suba a la PLANTA 2 en el ascensor.',
          en: 'Take the elevator up to FLOOR 2.',
          ar: 'اصعد إلى الطابق 2 بالمصعد.',
          ro: 'Urcați la ETAJUL 2 cu liftul.'
        }[idioma],
        flecha: 'subir'
      },
      {
        hitoId: 'H2',
        numero: '2',
        lugar: HITOS_CATALOGO.H2.lugar[idioma],
        accion: {
          va: 'Gire a la DRETA i passe pel costat de la cafeteria.',
          es: 'Gire a la DERECHA y pase junto a la cafetería.',
          en: 'Turn RIGHT and pass next to the cafeteria.',
          ar: 'انعطف يميناً ومر بجانب الكافتيريا.',
          ro: 'Virați la DREAPTA și treceți pe lângă cafenea.'
        }[idioma],
        flecha: 'derecha'
      },
      {
        hitoId: 'H3',
        numero: '3',
        lugar: HITOS_CATALOGO.H3.lugar[idioma],
        accion: {
          va: `Seguisca recte fins a la consulta ${consultaDestino}.`,
          es: `Siga recto hasta la consulta ${consultaDestino}.`,
          en: `Continue straight to room ${consultaDestino}.`,
          ar: `تابع السير حتى عيادة ${consultaDestino}.`,
          ro: `Continuați drept până la cabinetul ${consultaDestino}.`
        }[idioma],
        flecha: 'recto'
      },
      pasoFinal
    ];
  };

  const pasosRuta = construirPasosRuta();

  // Determinar qué paso mostrar según dónde esté físicamente el paciente ahora mismo
  const obtenerPasoActualDesdeUbicacion = () => {
    if (hitoActualId === 'DESVIO_A') {
      return {
        esError: true,
        tituloError: {
          va: 'ATENCIÓ: S’ha desviat al Bloc A (Zona Cercle Blau)',
          es: 'ATENCIÓN: Se ha desviado al Bloque A (Zona Círculo Azul)',
          en: 'ATTENTION: You took a wrong turn into Block A (Blue Circle Zone)',
          ar: 'تنبيه: لقد انحرفت إلى المبنى أ (منطقة الدائرة الزرقاء)',
          ro: 'ATENȚIE: Ați deviat în Blocul A (Zona Cercul Albastru)'
        }[idioma],
        accion: {
          va: 'Done mitja volta, torne al vestíbul (Cartell 0) i seguisca el Triangle Taronja ▲.',
          es: 'Dé media vuelta, vuelva al vestíbulo (Cartel 0) y siga el Triángulo Naranja ▲.',
          en: 'Turn around, return to the lobby (Sign 0) and follow the Orange Triangle ▲.',
          ar: 'استدر، عد إلى البهو (اللوحة 0) واتبع المثلث البرتقالي ▲.',
          ro: 'Întoarceți-vă în hol (Panoul 0) și urmați Triunghiul Portocaliu ▲.'
        }[idioma],
        flecha: 'izquierda',
        indice: 0
      };
    }

    if (hitoActualId === 'ESCALERAS') {
      if (movilidad === 'pmr') {
        return {
          esError: true,
          tituloError: {
            va: 'BARRERA ARQUITECTÒNICA DETECTADA (Perfil PMR)',
            es: 'BARRERA ARQUITECTÓNICA DETECTADA (Perfil PMR)',
            en: 'ARCHITECTURAL BARRIER DETECTED (PMR Profile)',
            ar: 'تم اكتشاف حاجز معماري (مسار ميسر)',
            ro: 'BARIERĂ ARHITECTURALĂ DETECTATĂ (Profil PMR)'
          }[idioma],
          accion: {
            va: 'Aquest camí té escales. Torne arrere 10 metres cap als Ascensors (Cartell 1) per a pujar sense barreres.',
            es: 'Este camino tiene escaleras. Retroceda 10 metros hacia los Ascensores (Cartel 1) para subir sin barreras.',
            en: 'This path has stairs. Go back 10 meters to the Elevators (Sign 1) for step-free access.',
            ar: 'هذا الطريق يحتوي على درج. ارجع 10 أمتار نحو المصاعد (اللوحة 1) للصعود بدون عوائق.',
            ro: 'Acest drum are scări. Întoarceți-vă 10 metri spre Lifturi (Panoul 1) pentru acces fără bariere.'
          }[idioma],
          flecha: 'izquierda',
          indice: 1
        };
      }
      return {
        esError: false,
        accion: {
          va: 'Puge a la Planta 2 per aquestes escales i busque el Cartell 3.',
          es: 'Suba a la Planta 2 por estas escaleras y busque el Cartel 3.',
          en: 'Go up to Floor 2 via these stairs and look for Sign 3.',
          ar: 'اصعد إلى الطابق 2 عبر هذا الدرج وابحث عن اللوحة 3.',
          ro: 'Urcați la Etajul 2 pe aceste scări și căutați Panoul 3.'
        }[idioma],
        flecha: 'subir',
        indice: 1
      };
    }

    const idx = pasosRuta.findIndex((p) => p.hitoId === hitoActualId);
    if (idx !== -1) {
      return {
        esError: false,
        accion: pasosRuta[idx].accion,
        flecha: pasosRuta[idx].flecha,
        indice: idx
      };
    }

    return {
      esError: false,
      accion: pasosRuta[0].accion,
      flecha: pasosRuta[0].flecha,
      indice: 0
    };
  };

  const estadoPaso = obtenerPasoActualDesdeUbicacion();

  const hablar = (texto) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = IDIOMAS[idioma].locale;
    u.rate = velocidadVoz;
    window.speechSynthesis.speak(u);
  };

  const reiniciarTodo = () => {
    setHitoActualId('H1');
    setMovilidad('pmr');
    setAscensorBAveriado(false);
    setCambioSala18(false);
    setTicketEscaneado(true);
    setAyudaSolicitada(false);
    setAltoContraste(false);
    setEscalaTexto('normal');
  };

  const avanzarSiguienteHito = () => {
    const siguienteIdx = Math.min(estadoPaso.indice + 1, pasosRuta.length - 1);
    const siguienteHito = pasosRuta[siguienteIdx].hitoId;
    setHitoActualId(siguienteHito);
    hablar(pasosRuta[siguienteIdx].accion);
  };

  const aplicarCodigoManual = (e) => {
    e.preventDefault();
    const limpio = codigoManual.trim();
    if (limpio === '4825') {
      setCambioSala18(true);
      setTicketEscaneado(true);
      setCodigoManual('');
    } else if (limpio === '4821') {
      setCambioSala18(false);
      setTicketEscaneado(true);
      setCodigoManual('');
    }
  };

  // Clases dinámicas para accesibilidad visual
  const textScaleClass =
    escalaTexto === 'muy-grande'
      ? 'text-xl'
      : escalaTexto === 'grande'
      ? 'text-lg'
      : 'text-base';

  const cardBg = altoContraste
    ? 'bg-neutral-950 text-white border-yellow-400'
    : 'bg-white text-slate-900 border-slate-900';

  const softBg = altoContraste
    ? 'bg-neutral-900 text-yellow-100 border-yellow-400'
    : 'bg-slate-50 text-slate-800 border-slate-300';

  return (
    <div className={`min-h-screen ${altoContraste ? 'bg-black text-white' : 'bg-slate-100 text-slate-900'} ${textScaleClass}`}>
      {/* =====================================================================
          1. PANEL DE SIMULACIÓN PARA DESARROLLADORES (Claramente separado)
         ===================================================================== */}
      <aside className="no-imprimir bg-slate-900 text-slate-100 border-b-4 border-amber-400 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider px-2.5 py-1 rounded">
                <Sliders className="w-3.5 h-3.5" />
                Entorno Dev / Simulador
              </span>
              <h1 className="font-bold text-sm sm:text-base text-white">
                Prototipo Ariadna · HGU Castelló
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setGuiaDevAbierta(!guiaDevAbierta)}
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                Guía de pruebas (4 puntos)
                {guiaDevAbierta ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={reiniciarTodo}
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
              >
                <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                Reiniciar
              </button>
            </div>
          </div>

          {/* Guía técnica desplegable en 4 puntos */}
          {guiaDevAbierta && (
            <div className="mt-3 p-3.5 bg-slate-800/90 border border-slate-700 rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-200">
              <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-700">
                <strong className="text-amber-400 block mb-1">1. Capa Física Sin Tecnología</strong>
                Ticket impreso en admisión (color + forma ▲ + Lectura Fácil) + Placa táctil pasiva con Braille en relieve en cada cruce.
              </div>
              <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-700">
                <strong className="text-amber-400 block mb-1">2. Checkpoint en Pasillo</strong>
                En reposo muestra los hilos del cruce. Al acercar/escanear el ticket cambia a una única instrucción personalizada.
              </div>
              <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-700">
                <strong className="text-amber-400 block mb-1">3. Móvil PWA + Recálculo</strong>
                Funciona offline. Prueba cambiar la ubicación a <em>Desvío Bloque A</em> o <em>Escaleras</em> para ver la corrección automática.
              </div>
              <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-700">
                <strong className="text-amber-400 block mb-1">4. Accesibilidad PMR e Incidencias</strong>
                Activa <em>Avería Ascensor B</em> con perfil <em>PMR</em>: el sistema jamás envía por escaleras y desvía al ascensor accesible C.
              </div>
            </div>
          )}

          {/* Controles rápidos de simulación */}
          <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {/* Selector de vista */}
            <div>
              <span className="block text-slate-400 font-semibold mb-1">Vista de pantalla:</span>
              <div className="inline-flex rounded-lg bg-slate-800 p-1 border border-slate-700 w-full">
                <button
                  type="button"
                  onClick={() => setVista('checkpoint')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md font-bold transition ${
                    vista === 'checkpoint' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Checkpoint
                </button>
                <button
                  type="button"
                  onClick={() => setVista('pwa')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md font-bold transition ${
                    vista === 'pwa' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> PWA
                </button>
                <button
                  type="button"
                  onClick={() => setVista('ambas')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md font-bold transition ${
                    vista === 'ambas' ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Columns className="w-3.5 h-3.5" /> Ambas
                </button>
              </div>
            </div>

            {/* Ubicación física del paciente */}
            <div>
              <label htmlFor="sim-ubicacion" className="block text-slate-400 font-semibold mb-1">
                Ubicación física actual:
              </label>
              <select
                id="sim-ubicacion"
                value={hitoActualId}
                onChange={(e) => setHitoActualId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-2.5 py-2 text-white font-semibold"
              >
                <option value="H0">Cartel 0 · Kiosco Admisión</option>
                <option value="H1">Cartel 1 · Ascensores Bloque B</option>
                <option value="H2">Cartel 2 · Planta 2 Salida Ascensor</option>
                <option value="H3">Cartel 3 · Pasillo Consultas 10–20</option>
                <option value="H4">Cartel 4 · Consulta 14 (Destino inicial)</option>
                <option value="H5">Cartel 5 · Consulta 18 (Nueva sala)</option>
                <option value="DESVIO_A">⚠️ DESVÍO: Bloque A (Círculo Azul)</option>
                <option value="ESCALERAS">🚧 BARRERA: Escaleras Centrales</option>
              </select>
            </div>

            {/* Perfil de movilidad */}
            <div>
              <span className="block text-slate-400 font-semibold mb-1">Perfil de movilidad:</span>
              <div className="inline-flex rounded-lg bg-slate-800 p-1 border border-slate-700 w-full">
                <button
                  type="button"
                  onClick={() => setMovilidad('pmr')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md font-bold transition ${
                    movilidad === 'pmr' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Accessibility className="w-3.5 h-3.5" /> PMR (Sin escaleras)
                </button>
                <button
                  type="button"
                  onClick={() => setMovilidad('general')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-md font-bold transition ${
                    movilidad === 'general' ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  General
                </button>
              </div>
            </div>

            {/* Incidencias en directo */}
            <div>
              <span className="block text-slate-400 font-semibold mb-1">Incidencias en directo:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAscensorBAveriado(!ascensorBAveriado)}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg border font-bold transition ${
                    ascensorBAveriado
                      ? 'bg-red-600 border-red-400 text-white'
                      : 'bg-slate-800 border-slate-600 text-slate-300 hover:text-white'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Avería Ascensor B
                </button>
                <button
                  type="button"
                  onClick={() => setCambioSala18(!cambioSala18)}
                  className={`flex-1 inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg border font-bold transition ${
                    cambioSala18
                      ? 'bg-amber-500 border-amber-300 text-slate-950'
                      : 'bg-slate-800 border-slate-600 text-slate-300 hover:text-white'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5 shrink-0" />
                  Sala 14 → 18
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* =====================================================================
          CONTENIDO PRINCIPAL DE EXPERIENCIA DEL PACIENTE
         ===================================================================== */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6" dir={IDIOMAS[idioma].dir}>
        {/* Barra de comodidad visual e idioma del paciente */}
        <div className={`no-imprimir rounded-2xl border-2 p-3.5 flex flex-wrap items-center justify-between gap-4 ${cardBg}`}>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Idioma">
            {Object.entries(IDIOMAS).map(([code, info]) => (
              <button
                key={code}
                type="button"
                onClick={() => setIdioma(code)}
                className={`px-3.5 py-2 rounded-xl font-extrabold text-sm border-2 transition ${
                  idioma === code
                    ? altoContraste
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-blue-700 text-white border-blue-900'
                    : altoContraste
                    ? 'bg-neutral-900 text-white border-neutral-600'
                    : 'bg-slate-100 text-slate-900 border-slate-300 hover:border-slate-500'
                }`}
              >
                {info.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-75">Letra:</span>
            {['normal', 'grande', 'muy-grande'].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setEscalaTexto(sz)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 ${
                  escalaTexto === sz
                    ? altoContraste
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-slate-900 text-white border-slate-900'
                    : 'border-slate-400'
                }`}
              >
                {sz === 'normal' ? 'Normal' : sz === 'grande' ? 'Grande' : 'Muy grande'}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAltoContraste(!altoContraste)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border-2 ${
                altoContraste ? 'bg-yellow-400 text-black border-yellow-400' : 'border-slate-900'
              }`}
            >
              <Eye className="w-4 h-4" />
              {altoContraste ? 'Contraste normal' : 'Alto contraste'}
            </button>
          </div>
        </div>

        {/* ===================================================================
            2. CAPA FÍSICA DEL PACIENTE (SIN TECNOLOGÍA)
           =================================================================== */}
        <section aria-label="Capa física sin tecnología" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Ticket-Guía Impreso en Papel (7 columnas) */}
          <article className={`lg:col-span-7 rounded-2xl border-4 p-5 shadow-sm flex flex-col justify-between ${cardBg}`}>
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-current">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider opacity-75 block">
                    Hospital General Universitario de Castellón · Consultas Externas
                  </span>
                  <h2 className="text-2xl font-black mt-0.5">
                    CONSULTA {consultaDestino} · BLOQUE B · PLANTA 2
                  </h2>
                  <p className="text-sm font-semibold opacity-80 mt-0.5">
                    Cita: 10:30 h · Ticket anónimo (sin datos personales RGPD)
                  </p>
                </div>

                <div
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-3 ${
                    altoContraste ? 'bg-neutral-900 border-yellow-400' : 'bg-orange-50 border-orange-700'
                  }`}
                >
                  <SimboloHilo tipo="triangulo" size={40} />
                  <div>
                    <span className="text-[11px] font-black uppercase block opacity-80">{t.sigueCamino}</span>
                    <strong className={`text-lg font-black ${altoContraste ? 'text-yellow-300' : 'text-orange-800'}`}>
                      {t.trianguloNaranja}
                    </strong>
                  </div>
                </div>
              </div>

              {cambioSala18 && (
                <div className="mt-3 p-3 rounded-xl bg-amber-100 border-2 border-amber-700 text-amber-950 font-extrabold text-sm flex items-center gap-2">
                  <Bell className="w-5 h-5 shrink-0 text-amber-800" />
                  <span>{t.avisoCambioSala}</span>
                </div>
              )}

              <ol className="mt-4 space-y-2">
                {pasosRuta.map((p) => (
                  <li
                    key={p.hitoId}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border ${
                      p.hitoId === hitoActualId
                        ? altoContraste
                          ? 'border-yellow-400 bg-neutral-800'
                          : 'border-orange-600 bg-orange-50/70'
                        : softBg
                    }`}
                  >
                    <span className="px-2.5 py-1 rounded-lg bg-orange-700 text-white font-black text-xs shrink-0">
                      CARTEL {p.numero}
                    </span>
                    <span className="font-bold text-sm flex-1">{p.accion}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 pt-4 border-t-2 border-current flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white border-2 border-slate-900 rounded-lg text-slate-900">
                  <QrCode className="w-11 h-11" />
                </div>
                <div className="text-xs">
                  <span className="block font-bold">Código corto sin cámara:</span>
                  <strong className="text-lg font-black tracking-widest">{codigoTicket}</strong>
                </div>
              </div>

              <div className="no-imprimir flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTicketEscaneado(!ticketEscaneado)}
                  className={`px-3.5 py-2.5 rounded-xl font-extrabold text-xs border-2 transition ${
                    ticketEscaneado
                      ? 'bg-emerald-700 text-white border-emerald-950'
                      : 'bg-blue-700 text-white border-blue-950'
                  }`}
                >
                  {ticketEscaneado ? t.quitarTicketBtn : t.acercarTicketBtn}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs border-2 border-current"
                >
                  <Printer className="w-4 h-4" />
                  {t.imprimir}
                </button>
              </div>
            </div>
          </article>

          {/* Placa Física Pasiva de Pared con Braille en Relieve (5 columnas) */}
          <article className={`lg:col-span-5 rounded-2xl border-4 p-5 shadow-sm flex flex-col justify-between ${cardBg}`}>
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-current">
                <span className="text-xs font-black uppercase tracking-wider opacity-75">
                  {t.brailleLabel}
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                  Cód. {hitoActual.codigoCorto}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="bg-slate-950 text-white rounded-2xl px-4 py-3 text-center min-w-[96px] border-2 border-amber-400">
                  <span className="text-[10px] font-extrabold tracking-widest uppercase block text-slate-300">
                    CARTEL
                  </span>
                  <strong className="text-4xl font-black block leading-none my-1">
                    {hitoActual.numero}
                  </strong>
                  <span
                    className="inline-block bg-slate-800 text-amber-300 font-bold text-sm px-2 py-0.5 rounded tracking-widest"
                    title="Lectura táctil Braille"
                  >
                    {hitoActual.braille}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black leading-tight">{hitoActual.lugar[idioma]}</h3>
                  <p className="text-sm opacity-80 mt-1">{hitoActual.refVisual[idioma]}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {hitoActual.hilosPresentes.length === 0 ? (
                  <div className="p-3 rounded-xl bg-red-100 border-2 border-red-700 text-red-950 font-bold text-sm">
                    ⚠️ Zona de escaleras sin itinerario accesible.
                  </div>
                ) : (
                  hitoActual.hilosPresentes.map((hp) => (
                    <div
                      key={hp.id}
                      className={`flex items-center justify-between p-2.5 rounded-xl border-2 ${softBg}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <SimboloHilo tipo={hp.id} size={28} />
                        <span className="font-extrabold text-sm">{hp.texto[idioma]}</span>
                      </div>
                      <FlechaIcono direccion={hp.flecha} className="w-6 h-6 shrink-0" />
                    </div>
                  ))
                )}
              </div>
            </div>

            <p className="mt-4 pt-3 border-t border-current text-xs opacity-80">
              Funciona 100% sin electricidad ni pantalla: relieve táctil a 1,20 m de altura para bastón y lectura Braille.
            </p>
          </article>
        </section>

        {/* ===================================================================
            3. PANTALLAS DIGITALES (CHECKPOINT Y/O MÓVIL PWA OFFLINE)
           =================================================================== */}
        <section
          className={`grid gap-6 ${
            vista === 'ambas' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* VISTA A: PANTALLA DE CHECKPOINT EN PASILLO */}
          {(vista === 'checkpoint' || vista === 'ambas') && (
            <article className={`rounded-3xl border-4 p-6 shadow-md flex flex-col justify-between ${cardBg}`}>
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-current">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-blue-700 text-white">
                    <Monitor className="w-3.5 h-3.5" /> Pantalla Checkpoint Pasillo
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      hablar(
                        ticketEscaneado
                          ? estadoPaso.accion
                          : `${hitoActual.lugar[idioma]}. ${t.reglaOk}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-extrabold text-xs bg-blue-700 text-white"
                  >
                    <Volume2 className="w-4 h-4" />
                    {t.escuchar}
                  </button>
                </div>

                {/* Cabecera de ubicación */}
                <div className="mt-4 flex items-center gap-4">
                  <div className="bg-slate-900 text-white rounded-2xl px-4 py-2.5 text-center shrink-0">
                    <span className="text-[10px] font-bold uppercase block">CARTEL</span>
                    <strong className="text-4xl font-black">{hitoActual.numero}</strong>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded bg-amber-200 text-slate-950 mb-1">
                      {t.estasAqui}
                    </span>
                    <h2 className="text-2xl font-black leading-tight">{hitoActual.lugar[idioma]}</h2>
                  </div>
                </div>

                {/* Alertas activas */}
                {ascensorBAveriado && (
                  <div className="mt-4 p-3.5 rounded-2xl bg-amber-100 border-2 border-amber-700 text-amber-950 font-extrabold text-sm flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-800" />
                    <span>{movilidad === 'pmr' ? t.avisoAveriaPmr : t.avisoAveriaGeneral}</span>
                  </div>
                )}

                {/* Cuerpo: Ruta personalizada si ticket escaneado, o estado en reposo */}
                {ticketEscaneado ? (
                  <div
                    className={`mt-5 p-5 rounded-2xl border-4 ${
                      estadoPaso.esError
                        ? 'bg-red-50 border-red-700 text-red-950'
                        : altoContraste
                        ? 'bg-neutral-900 border-yellow-400'
                        : 'bg-orange-50 border-orange-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <SimboloHilo tipo="triangulo" size={38} />
                        <div>
                          <span className="text-xs font-black uppercase block opacity-80">
                            {t.tuSiguientePaso}
                          </span>
                          <strong className="text-base font-black">
                            CONSULTA {consultaDestino} · BLOQUE B · PLANTA 2
                          </strong>
                        </div>
                      </div>
                      <div className="p-3 rounded-full bg-orange-700 text-white">
                        <FlechaIcono direccion={estadoPaso.flecha} className="w-8 h-8" />
                      </div>
                    </div>

                    {estadoPaso.esError && (
                      <div className="mb-2 font-black text-red-800 flex items-center gap-1.5 text-sm">
                        <ShieldAlert className="w-5 h-5 shrink-0" />
                        <span>{estadoPaso.tituloError}</span>
                      </div>
                    )}

                    <p className="text-xl font-black leading-snug">{estadoPaso.accion}</p>

                    <button
                      type="button"
                      onClick={() => setTicketEscaneado(false)}
                      className="mt-4 px-4 py-2 rounded-xl border-2 border-current text-xs font-extrabold"
                    >
                      ← {t.cerrarTicket}
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    <div className={`p-3.5 rounded-xl border-2 ${softBg}`}>
                      <strong className="block font-black text-sm">{t.reglaOk}</strong>
                      <span className="text-xs opacity-85">{t.reglaDesvio}</span>
                    </div>

                    {hitoActual.hilosPresentes.map((hp) => (
                      <div
                        key={hp.id}
                        className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${softBg}`}
                      >
                        <div className="flex items-center gap-3">
                          <SimboloHilo tipo={hp.id} size={36} />
                          <strong className="text-base font-black">{hp.texto[idioma]}</strong>
                        </div>
                        <FlechaIcono direccion={hp.flecha} className="w-7 h-7 shrink-0" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pie con botón verde de ayuda humana */}
              <div className="mt-6 pt-4 border-t-2 border-current">
                {ayudaSolicitada ? (
                  <div className="p-4 rounded-2xl bg-emerald-100 border-3 border-emerald-700 text-emerald-950 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <strong className="block font-black text-sm">🟢 {t.ayudaEnviadaTitulo}</strong>
                      <span className="text-xs">{t.ayudaEnviadaSub}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAyudaSolicitada(false)}
                      className="px-3 py-1.5 rounded-lg bg-white border-2 border-emerald-900 text-xs font-extrabold"
                    >
                      {t.cancelarAyuda}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAyudaSolicitada(true);
                      hablar(`${t.ayudaEnviadaTitulo}. ${t.ayudaEnviadaSub}`);
                    }}
                    className="w-full py-4 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base border-3 border-slate-950 flex items-center justify-center gap-2.5 shadow"
                  >
                    <UserCheck className="w-6 h-6" />
                    <span>{t.botonAyuda} (Cartel {hitoActual.numero})</span>
                  </button>
                )}
              </div>
            </article>
          )}

          {/* VISTA B: MÓVIL PWA OFFLINE PASO A PASO */}
          {(vista === 'pwa' || vista === 'ambas') && (
            <article className={`rounded-3xl border-4 p-6 shadow-md flex flex-col justify-between ${cardBg}`}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-current">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white">
                    <Smartphone className="w-3.5 h-3.5" /> Móvil PWA
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-700">
                    <WifiOff className="w-3.5 h-3.5" /> {t.offlineBadge}
                  </span>
                </div>

                <div className="mt-4">
                  <h2 className="text-xl font-black">{t.pwaTitulo}</h2>
                  <p className="text-sm opacity-80">{t.pwaSub}</p>
                </div>

                {/* Barra de progreso calmada */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs font-extrabold mb-1">
                    <span>
                      Paso {estadoPaso.indice + 1} de {pasosRuta.length}
                    </span>
                    <span>Consulta {consultaDestino}</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden border border-slate-400">
                    <div
                      className="h-full bg-orange-600 transition-all duration-300"
                      style={{
                        width: `${Math.round(((estadoPaso.indice + 1) / pasosRuta.length) * 100)}%`
                      }}
                    />
                  </div>
                </div>

                {/* Tarjeta única de decisión */}
                <div
                  className={`mt-4 p-5 rounded-2xl border-3 ${
                    estadoPaso.esError
                      ? 'bg-red-50 border-red-700 text-red-950'
                      : softBg
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-lg bg-orange-700 text-white font-black text-xs">
                      CARTEL Nº {hitoActual.numero}
                    </span>
                    <div className="flex items-center gap-1.5 text-orange-700 font-black text-sm">
                      <Compass className="w-4 h-4" />
                      <FlechaIcono direccion={estadoPaso.flecha} className="w-6 h-6" />
                    </div>
                  </div>

                  {estadoPaso.esError && (
                    <p className="text-xs font-black text-red-800 mb-2">⚠️ {estadoPaso.tituloError}</p>
                  )}

                  <p className="text-xl font-black leading-snug">{estadoPaso.accion}</p>

                  {/* Controles de audio y velocidad */}
                  <div className="mt-4 pt-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => hablar(estadoPaso.accion)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 text-white font-extrabold text-xs"
                    >
                      <Volume2 className="w-4 h-4" /> {t.escuchar}
                    </button>

                    <div className="flex items-center gap-1 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setVelocidadVoz(0.75)}
                        className={`px-2.5 py-1 rounded-lg border ${
                          velocidadVoz === 0.75 ? 'bg-slate-900 text-white' : 'border-slate-400'
                        }`}
                      >
                        Despacio
                      </button>
                      <button
                        type="button"
                        onClick={() => setVelocidadVoz(0.95)}
                        className={`px-2.5 py-1 rounded-lg border ${
                          velocidadVoz === 0.95 ? 'bg-slate-900 text-white' : 'border-slate-400'
                        }`}
                      >
                        Normal
                      </button>
                    </div>
                  </div>
                </div>

                {/* Botón principal de avance */}
                <button
                  type="button"
                  onClick={avanzarSiguienteHito}
                  className="mt-4 w-full py-4 px-5 rounded-2xl bg-blue-700 hover:bg-blue-800 text-white font-black text-base border-3 border-slate-950 shadow"
                >
                  {estadoPaso.indice >= pasosRuta.length - 1
                    ? `✅ ${t.pwaLlegadaBtn}`
                    : `👉 ${t.pwaConfirmarBtn.replace('{n}', hitoActual.numero)}`}
                </button>

                {/* Entrada de código corto sin cámara */}
                <form onSubmit={aplicarCodigoManual} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={codigoManual}
                    onChange={(e) => setCodigoManual(e.target.value)}
                    placeholder={`Código papel (ej. ${codigoTicket})`}
                    className={`flex-1 px-3 py-2 rounded-xl border-2 text-xs font-bold ${
                      altoContraste ? 'bg-neutral-900 border-yellow-400 text-white' : 'bg-white border-slate-400'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl border-2 border-current font-extrabold text-xs"
                  >
                    Cargar
                  </button>
                </form>
              </div>

              {/* Botón verde de ayuda también en móvil */}
              <div className="mt-5 pt-4 border-t-2 border-current">
                <button
                  type="button"
                  onClick={() => {
                    setAyudaSolicitada(true);
                    hablar(`${t.ayudaEnviadaTitulo}. ${t.ayudaEnviadaSub}`);
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm border-2 border-slate-950 flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-5 h-5" />
                  <span>{t.botonAyuda}</span>
                </button>
              </div>
            </article>
          )}
        </section>
      </main>
    </div>
  );
}
