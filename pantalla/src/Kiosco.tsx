import React, { useEffect, useState } from 'react';
import {
  calcularRecorrido,
  type CitaSimulada,
  type Idioma,
  type PaqueteRuta,
} from '../../shared/src';
import { IconoFlecha, IconoSimboloHilo, PictogramaHito, QrSimulado } from './iconos';
import { hablarTexto } from './voz';

const ETIQUETAS_IDIOMA: Record<Idioma, string> = {
  va: 'Valencià',
  es: 'Castellano',
  en: 'English',
  ar: 'العربية',
  ro: 'Română',
};

const TEXTO_DIRECCION: Record<string, string> = {
  recto: 'Recto',
  derecha: 'Derecha',
  izquierda: 'Izquierda',
  arriba: 'Subir',
  abajo: 'Bajar',
  destino: 'Llegada',
};

export function Kiosco({
  paquete,
  citas,
  idioma,
  onCambiarIdioma,
  onAbrirPwa,
}: {
  paquete: PaqueteRuta;
  citas: CitaSimulada[];
  idioma: Idioma;
  onCambiarIdioma: (lang: Idioma) => void;
  onAbrirPwa: (destinoId: string, rutaRapida: boolean) => void;
}) {
  const citaActual = citas[0];
  const [destinoSeleccionado, setDestinoSeleccionado] = useState<string>(
    citaActual?.destinoId ?? 'B2-14'
  );
  const [rutaRapida, setRutaRapida] = useState(false);
  const [modoAuricularPrivado, setModoAuricularPrivado] = useState(false);
  const [escalaTexto, setEscalaTexto] = useState<'normal' | 'grande' | 'muy-grande'>('normal');
  const [altoContraste, setAltoContraste] = useState(false);

  useEffect(() => {
    if (citaActual?.destinoId) {
      setDestinoSeleccionado(citaActual.destinoId);
    }
  }, [citaActual?.destinoId]);

  useEffect(() => {
    document.documentElement.dataset.escala = escalaTexto;
  }, [escalaTexto]);

  useEffect(() => {
    document.documentElement.dataset.contraste = altoContraste ? 'alto' : 'normal';
  }, [altoContraste]);

  const recorrido = calcularRecorrido(paquete, destinoSeleccionado, { rutaRapida });

  const locutarIndicacionPublica = () => {
    hablarTexto(
      `Ticket listo. Siga el ${recorrido.hilo.nombre[idioma]}. Primer paso: ${recorrido.pasos[0].accion[idioma]}`,
      idioma,
      0.95
    );
  };

  const locutarDatosPrivados = () => {
    setModoAuricularPrivado(true);
    hablarTexto(
      `Cita a las ${citaActual?.hora ?? '10:30'}. Bloque ${recorrido.destino.bloque}, planta ${recorrido.destino.planta}, consulta ${recorrido.destino.consulta}.`,
      idioma,
      0.95
    );
  };

  return (
    <section className="contenedor-seccion" dir={idioma === 'ar' ? 'rtl' : 'ltr'}>
      {/* Barra de comodidad visual */}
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

      {/* Propósito inmediato de la pantalla */}
      <header className="no-imprimir cabecera-proposito">
        <span className="etiqueta-pantalla">Paso 1 · Al llegar al hospital</span>
        <h2>Tu guía en papel para llegar a la consulta</h2>
        <p>
          Te damos un resumen sencillo con un <strong>color</strong>, una <strong>forma</strong> y
          los <strong>números de cartel</strong> que verás en las paredes. Sin datos personales.
        </p>

        <div className="selector-idiomas-limpio" role="group" aria-label="Seleccionar idioma">
          {(Object.keys(ETIQUETAS_IDIOMA) as Idioma[]).map((lang) => (
            <button
              key={lang}
              type="button"
              className={idioma === lang ? 'btn btn-primario' : 'btn btn-secundario'}
              aria-pressed={idioma === lang}
              onClick={() => onCambiarIdioma(lang)}
            >
              {ETIQUETAS_IDIOMA[lang]}
            </button>
          ))}
        </div>
      </header>

      {/* Acciones directas y claras */}
      <div className="no-imprimir acciones-principales-kiosco">
        <div className="grupo-botones">
          <button
            type="button"
            className="btn btn-primario"
            onClick={() => onAbrirPwa(destinoSeleccionado, rutaRapida)}
          >
            📱 Seguir paso a paso en el móvil
          </button>
          <button type="button" className="btn btn-secundario" onClick={() => window.print()}>
            🖨️ Imprimir guía en papel
          </button>
        </div>

        <div className="grupo-botones">
          <button type="button" className="btn btn-secundario" onClick={locutarIndicacionPublica}>
            🔊 Escuchar por dónde ir
          </button>
          <button type="button" className="btn btn-secundario" onClick={locutarDatosPrivados}>
            🎧 Escuchar mi cita en privado (auricular)
          </button>
        </div>
      </div>

      {/* Opciones de demostración separadas para no recargar la vista */}
      <details className="no-imprimir bloque-simulacion">
        <summary>
          <span>⚙️ Opciones de simulación (cambiar consulta o tipo de recorrido)</span>
          <span>Mostrar ▾</span>
        </summary>
        <div className="bloque-simulacion-contenido">
          <p className="texto-ayuda">
            Tarjeta sanitaria leída ({citaActual?.sipEnmascarado}). Puedes probar otro destino:
          </p>
          <label className="campo-inline">
            <span>Consulta de destino:</span>
            <select
              value={destinoSeleccionado}
              onChange={(e) => setDestinoSeleccionado(e.target.value)}
            >
              {Object.values(paquete.destinos).map((d) => (
                <option key={d.id} value={d.id}>
                  Consulta {d.consulta} · Bloque {d.bloque} · Planta {d.planta} (Cód.{' '}
                  {d.codigoCorto})
                </option>
              ))}
            </select>
          </label>

          <label className="campo-inline">
            <input
              type="checkbox"
              checked={rutaRapida}
              onChange={(e) => setRutaRapida(e.target.checked)}
            />
            <span>Preferir escaleras en lugar de ascensor (recorrido sin barreras por defecto)</span>
          </label>
        </div>
      </details>

      {modoAuricularPrivado && (
        <div className="no-imprimir aviso-privacidad" role="status" aria-live="polite">
          <strong>Escucha privada activa:</strong> Cita a las {citaActual?.hora ?? '10:30'} ·{' '}
          {recorrido.destino.edificio} · Consulta {recorrido.destino.consulta}.
        </div>
      )}

      {/* TICKET-GUÍA IMPRIMIBLE EN ALTO CONTRASTE */}
      <article className="ticket-guia-imprimible" aria-label="Ticket guía Ariadna">
        <header className="ticket-cabecera">
          <div className="ticket-destino-caja">
            <span className="etiqueta-superior">{recorrido.destino.edificio}</span>
            <strong className="destino-principal">
              CONSULTA {recorrido.destino.consulta} · BLOQUE {recorrido.destino.bloque} · PLANTA{' '}
              {recorrido.destino.planta}
            </strong>
            <span>Hora de la cita: {citaActual?.hora ?? '10:30'} (ven 15 minutos antes)</span>
          </div>

          <div
            className="ticket-hilo-caja"
            style={{
              borderColor: recorrido.hilo.colorHex,
              backgroundColor: recorrido.hilo.colorFondoSuave,
            }}
          >
            <IconoSimboloHilo
              simbolo={recorrido.hilo.simbolo}
              color={recorrido.hilo.colorHex}
              size={52}
            />
            <div>
              <span className="etiqueta-superior">SIGUE ESTE CAMINO</span>
              <strong style={{ color: recorrido.hilo.colorHex }}>
                {recorrido.hilo.nombre[idioma]}
              </strong>
            </div>
          </div>
        </header>

        {recorrido.rutaAlternativaPorAveria && (
          <div className="alerta-averia-ticket" role="status">
            ⚠️ Camino adaptado automáticamente: el ascensor del Bloque B está en revisión.
          </div>
        )}

        <h3 className="titulo-lista-pasos">Carteles que encontrarás en el camino:</h3>
        <ol className="lista-hitos-ticket">
          {recorrido.pasos.map((paso) => (
            <li key={paso.hitoId} className="item-hito-ticket">
              <div
                className="numero-hito-badge"
                style={{ backgroundColor: recorrido.hilo.colorHex }}
              >
                CARTEL {paso.numeroHito}
              </div>
              <PictogramaHito tipo={paso.pictograma} size={52} />
              <div className="texto-hito-ticket">
                <strong>{paso.lugar[idioma]}</strong>
                <p>{paso.accion[idioma]}</p>
                <small>{paso.descripcionVisual[idioma]}</small>
              </div>
              <div className="flecha-hito-ticket" style={{ color: recorrido.hilo.colorHex }}>
                <IconoFlecha direccion={paso.flecha} size={32} />
                <span>{TEXTO_DIRECCION[paso.flecha] ?? ''}</span>
              </div>
            </li>
          ))}
        </ol>

        <footer className="ticket-pie">
          <div>
            <p>
              <strong>¿Necesitas ayuda?</strong> Pulsa el botón verde de cualquier cartel o pide
              ayuda al personal del hospital.
            </p>
            <p className="codigo-corto-ticket">
              Código para el móvil (sin cámara): <strong>{recorrido.destino.codigoCorto}</strong> ·
              Válido hoy hasta las 23:59
            </p>
          </div>
          <QrSimulado valor={`ARIADNA:${recorrido.destino.id}:${idioma}`} size={80} />
        </footer>
      </article>
    </section>
  );
}