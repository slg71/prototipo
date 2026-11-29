import React, { useEffect, useState } from 'react';
import {
  CHECKPOINTS,
  ETIQUETAS_IDIOMA,
  HILOS,
  type Idioma,
  TEXTOS_INTERFAZ,
  TICKETS_SIMULADOS,
  type TicketSimulado,
} from './datos-checkpoints';
import {
  IconoFlecha,
  IconoSimboloHilo,
  Pictograma,
  PictogramaAyuda,
  QrSimulado,
} from './iconos';
import { hablarTexto, vibrarConfirmacion } from './voz';

const ETIQUETA_FLECHA: Record<string, string> = {
  subir: 'Subir',
  recto: 'Recto',
  derecha: 'Derecha',
  izquierda: 'Izquierda',
};

export function Demo() {
  const [idioma, setIdioma] = useState<Idioma>('es');
  const [checkpointIndex, setCheckpointIndex] = useState(1);
  const [ticketActivo, setTicketActivo] = useState<TicketSimulado | null>(null);
  const [ayudaSolicitada, setAyudaSolicitada] = useState(false);
  const [escalaTexto, setEscalaTexto] = useState<'normal' | 'grande' | 'muy-grande'>('normal');
  const [altoContraste, setAltoContraste] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.escala = escalaTexto;
  }, [escalaTexto]);

  useEffect(() => {
    document.documentElement.dataset.contraste = altoContraste ? 'alto' : 'normal';
  }, [altoContraste]);

  const checkpoint = CHECKPOINTS[checkpointIndex];
  const t = TEXTOS_INTERFAZ[idioma];

  const cambiarCheckpoint = (nuevoIdx: number) => {
    setCheckpointIndex(nuevoIdx);
    setTicketActivo(null);
    setAyudaSolicitada(false);
  };

  const simularLecturaTicket = (ticket: TicketSimulado) => {
    setTicketActivo(ticket);
    vibrarConfirmacion();
    const aviso = ticket.avisoCambioSala ? `${ticket.avisoCambioSala[idioma]}. ` : '';
    hablarTexto(`${aviso}${ticket.siguientePaso[idioma]}`, idioma, 0.95);
  };

  const activarAyuda = () => {
    setAyudaSolicitada(true);
    vibrarConfirmacion();
    hablarTexto(`${t.ayudaEnviadaTitulo}. ${t.ayudaEnviadaSub}`, idioma, 0.95);
  };

  const leerCheckpointEnVozAlta = () => {
    if (ticketActivo) {
      const aviso = ticketActivo.avisoCambioSala ? `${ticketActivo.avisoCambioSala[idioma]}. ` : '';
      hablarTexto(`${aviso}${ticketActivo.siguientePaso[idioma]}`, idioma, 0.95);
      return;
    }

    const rutasTexto = checkpoint.hilosPresentes
      .map((hp) => `${HILOS[hp.hiloId].nombre[idioma]}: ${hp.indicacionCorta[idioma]}`)
      .join('. ');
    hablarTexto(
      `Cartel ${checkpoint.numero}. ${checkpoint.lugar[idioma]}. ${rutasTexto}`,
      idioma,
      0.95
    );
  };

  return (
    <div className="pantalla-checkpoint-app" dir={idioma === 'ar' ? 'rtl' : 'ltr'}>
      {/* 1. Barra de comodidad visual (tamaño de letra y alto contraste) */}
      <div className="no-imprimir barra-accesibilidad" role="region" aria-label="Comodidad visual">
        <div className="grupo-accesibilidad">
          <span className="etiqueta-accesibilidad">Letra:</span>
          <button
            type="button"
            className="btn-opcion-visual"
            aria-pressed={escalaTexto === 'normal'}
            onClick={() => setEscalaTexto('normal')}
          >
            Normal
          </button>
          <button
            type="button"
            className="btn-opcion-visual"
            aria-pressed={escalaTexto === 'grande'}
            onClick={() => setEscalaTexto('grande')}
          >
            Grande
          </button>
          <button
            type="button"
            className="btn-opcion-visual"
            aria-pressed={escalaTexto === 'muy-grande'}
            onClick={() => setEscalaTexto('muy-grande')}
          >
            Muy grande
          </button>
        </div>

        <button
          type="button"
          className="btn-opcion-visual"
          aria-pressed={altoContraste}
          onClick={() => setAltoContraste((prev) => !prev)}
        >
          {altoContraste ? '☀️ Contraste normal' : '◑ Alto contraste'}
        </button>
      </div>

      {/* 2. Selector de idioma claro */}
      <div
        className="no-imprimir selector-idiomas-limpio"
        style={{ marginBottom: '1rem' }}
        role="group"
        aria-label="Seleccionar idioma"
      >
        {(Object.keys(ETIQUETAS_IDIOMA) as Idioma[]).map((lang) => (
          <button
            key={lang}
            type="button"
            className={idioma === lang ? 'btn btn-primario' : 'btn btn-secundario'}
            aria-pressed={idioma === lang}
            onClick={() => setIdioma(lang)}
          >
            {ETIQUETAS_IDIOMA[lang]}
          </button>
        ))}
      </div>

      {/* 3. Controles de simulación separados para no recargar la vista */}
      <details className="no-imprimir bloque-simulacion">
        <summary>
          <span>⚙️ Cambiar de punto en el hospital (simulación de recorrido)</span>
          <span>Elegir punto ▾</span>
        </summary>
        <div className="bloque-simulacion-contenido">
          <p className="texto-ayuda">
            Elige en qué cartel del pasillo quieres ver la pantalla:
          </p>
          <div className="grupo-botones">
            {CHECKPOINTS.map((cp, idx) => (
              <button
                key={cp.id}
                type="button"
                className={idx === checkpointIndex ? 'btn btn-primario' : 'btn btn-secundario'}
                aria-pressed={idx === checkpointIndex}
                onClick={() => cambiarCheckpoint(idx)}
              >
                Cartel {cp.numero} · {cp.lugar[idioma]}
              </button>
            ))}
          </div>
        </div>
      </details>

      {/* 4. PANTALLA REAL DEL PUNTO DE ORIENTACIÓN */}
      <main className="checkpoint-totem" aria-label={`Punto de orientación Cartel ${checkpoint.numero}`}>
        {/* Cabecera: Número gigante + Pictograma del lugar + Dónde estás + Voz */}
        <section className="checkpoint-cabecera">
          <div className="bloque-numero-hito">
            <span className="etiqueta-hito">CARTEL</span>
            <strong className="numero-gigante">{checkpoint.numero}</strong>
            <span className="braille-tag" aria-label={t.brailleInfo}>
              ⠿ H{checkpoint.numero}
            </span>
          </div>

          <Pictograma tipo={checkpoint.pictogramaLugar} size={96} />

          <div className="bloque-lugar-info">
            <span className="banda-confirmacion">{t.estasAqui}</span>
            <h1 className="titulo-lugar">{checkpoint.lugar[idioma]}</h1>
            <p className="descripcion-lugar">{checkpoint.referenciaVisual[idioma]}</p>

            <div style={{ marginTop: '0.85rem' }}>
              <button
                type="button"
                className="no-imprimir btn btn-primario"
                onClick={leerCheckpointEnVozAlta}
              >
                🔊 {t.escuchar} en voz alta
              </button>
            </div>
          </div>
        </section>

        {/* Cuerpo: O bien el paso único del ticket acercado, o bien la lista limpia de caminos */}
        {ticketActivo ? (
          <section
            className="panel-ticket-acercado"
            style={{
              borderColor: HILOS[ticketActivo.hiloId].colorHex,
              backgroundColor: HILOS[ticketActivo.hiloId].colorFondo,
            }}
            role="status"
            aria-live="polite"
          >
            {ticketActivo.avisoCambioSala && (
              <div className="alerta-cambio-sala">🔔 {ticketActivo.avisoCambioSala[idioma]}</div>
            )}

            <div className="ticket-acercado-contenido">
              <div className="ticket-acercado-hilo">
                <IconoSimboloHilo
                  simbolo={HILOS[ticketActivo.hiloId].simbolo}
                  color={HILOS[ticketActivo.hiloId].colorHex}
                  size={60}
                />
                <div>
                  <span className="etiqueta-paso-unico">{t.tuSiguientePaso}</span>
                  <strong>{ticketActivo.destino[idioma]}</strong>
                </div>
              </div>

              <div className="ticket-acercado-accion">
                <Pictograma tipo={ticketActivo.pictogramaAccion} size={84} />
                <p className="texto-accion-gigante">{ticketActivo.siguientePaso[idioma]}</p>
                <div className="direccion-badge-totem">
                  <span
                    className="flecha-circulo"
                    style={{ backgroundColor: HILOS[ticketActivo.hiloId].colorHex }}
                  >
                    <IconoFlecha direccion={ticketActivo.flecha} size={44} />
                  </span>
                  <strong>{ETIQUETA_FLECHA[ticketActivo.flecha] ?? ''}</strong>
                </div>
              </div>

              <div className="grupo-botones">
                <button
                  type="button"
                  className="btn btn-primario"
                  onClick={leerCheckpointEnVozAlta}
                >
                  🔊 Repetir mi indicación
                </button>
                <button
                  type="button"
                  className="btn btn-secundario"
                  onClick={() => setTicketActivo(null)}
                >
                  ← {t.cerrarTicket}
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="zona-hilos-checkpoint">
            <div className="regla-lectura-facil">
              <strong>{t.reglaConfirmacion}</strong>
              <span>{t.reglaDesvio}</span>
            </div>

            <div className="lista-hilos-grandes">
              {checkpoint.hilosPresentes.map((hp) => {
                const hilo = HILOS[hp.hiloId];
                return (
                  <article
                    key={hp.hiloId}
                    className="tarjeta-hilo-checkpoint"
                    style={{
                      borderColor: hilo.colorHex,
                      backgroundColor: hilo.colorFondo,
                    }}
                  >
                    <div className="hilo-identidad">
                      <IconoSimboloHilo simbolo={hilo.simbolo} color={hilo.colorHex} size={56} />
                      <div>
                        <strong className="nombre-hilo" style={{ color: hilo.colorHex }}>
                          {hilo.nombre[idioma]}
                        </strong>
                        <p className="indicacion-hilo">{hp.indicacionCorta[idioma]}</p>
                      </div>
                    </div>

                    <div className="direccion-badge-totem">
                      <div
                        className="flecha-circulo"
                        style={{ backgroundColor: hilo.colorHex }}
                      >
                        <IconoFlecha direccion={hp.flecha} size={42} />
                      </div>
                      <strong>{ETIQUETA_FLECHA[hp.flecha] ?? ''}</strong>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Pie del cartel: Botón verde de ayuda + Código QR */}
        <footer className="checkpoint-pie">
          <div className="fila-acciones-accesibilidad">
            {ayudaSolicitada ? (
              <div className="banner-ayuda-confirmada" role="status" aria-live="polite">
                <div>
                  <strong>🟢 {t.ayudaEnviadaTitulo}</strong>
                  <p>{t.ayudaEnviadaSub}</p>
                </div>
                <button
                  type="button"
                  className="btn-secundario-blanco"
                  onClick={() => setAyudaSolicitada(false)}
                >
                  {t.cancelarAyuda}
                </button>
              </div>
            ) : (
              <button type="button" className="btn-ayuda-hito" onClick={activarAyuda}>
                <PictogramaAyuda size={42} />
                <span>{t.botonAyuda}</span>
              </button>
            )}

            <div className="utilidades-checkpoint">
              <button
                type="button"
                className="no-imprimir btn-utilidad"
                onClick={() => window.print()}
              >
                🖨️ {t.imprimir}
              </button>
              <div className="qr-bloque">
                <QrSimulado valor={`ARIADNA:HITO:${checkpoint.numero}`} size={68} />
                <span>Cód. {checkpoint.codigoCorto}</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* 5. Zona externa para simular acercar un ticket de paciente */}
      <section
        className="no-imprimir caja-lector-ticket"
        style={{ marginTop: '1.25rem' }}
        aria-label="Simulador de lectura de ticket"
      >
        <div>
          <strong>🪪 Prueba: simular que acercas tu ticket a esta pantalla</strong>
          <small>{t.acercarTicketSub}</small>
        </div>
        <div className="botones-tickets-prueba">
          {TICKETS_SIMULADOS.map((tk) => (
            <button
              key={tk.id}
              type="button"
              className="btn-simular-ticket"
              onClick={() => simularLecturaTicket(tk)}
            >
              {tk.etiqueta}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}