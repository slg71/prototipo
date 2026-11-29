import React, { useEffect, useState } from 'react';
import type { AlertaAyuda, CitaSimulada, PaqueteRuta } from '../../shared/src';

export function Panel({
  paquete,
  citas,
  alertas,
  onAceptarAlerta,
  onCerrarAlerta,
  onProvocarCambioSala,
  onAlternarAscensor,
  onReiniciarDemo,
}: {
  paquete: PaqueteRuta;
  citas: CitaSimulada[];
  alertas: AlertaAyuda[];
  onAceptarAlerta: (id: string) => void;
  onCerrarAlerta: (id: string) => void;
  onProvocarCambioSala: () => void;
  onAlternarAscensor: (averiado: boolean) => void;
  onReiniciarDemo: () => void;
}) {
  const [escalaTexto, setEscalaTexto] = useState<'normal' | 'grande' | 'muy-grande'>('normal');
  const [altoContraste, setAltoContraste] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.escala = escalaTexto;
  }, [escalaTexto]);

  useEffect(() => {
    document.documentElement.dataset.contraste = altoContraste ? 'alto' : 'normal';
  }, [altoContraste]);

  const alertasActivas = alertas.filter((a) => a.estado !== 'resuelta');

  return (
    <section className="contenedor-seccion">
      {/* Barra de comodidad visual */}
      <div className="barra-accesibilidad" role="region" aria-label="Comodidad visual">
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
      <header className="cabecera-proposito">
        <span className="etiqueta-pantalla">Atención y acompañamiento</span>
        <h2>Avisos de ayuda del personal del hospital</h2>
        <p>
          Cuando una persona pulsa <strong>«Necesito ayuda»</strong>, aquí aparece el número de
          cartel donde está esperando y adónde se dirige, sin mostrar datos médicos ni nombres.
        </p>
      </header>

      {/* Simulador separado en desplegable */}
      <details className="bloque-simulacion">
        <summary>
          <span>⚙️ Simular incidencias en directo (cambio de consulta o ascensor averiado)</span>
          <span>Mostrar ▾</span>
        </summary>
        <div className="bloque-simulacion-contenido">
          <div className="grupo-botones">
            <button type="button" className="btn btn-primario" onClick={onProvocarCambioSala}>
              🔔 Simular cambio de sala (Consulta 14 → 18)
            </button>
            <button
              type="button"
              className="btn btn-secundario"
              onClick={() => onAlternarAscensor(!paquete.ascensorBloqueBAveriado)}
            >
              {paquete.ascensorBloqueBAveriado
                ? '✅ Restaurar ascensor Bloque B'
                : '⚠️ Simular ascensor Bloque B averiado'}
            </button>
            <button type="button" className="btn btn-secundario" onClick={onReiniciarDemo}>
              🔄 Reiniciar todo
            </button>
          </div>
          <p className="texto-ayuda">
            Consulta activa: <strong>{citas[0]?.destinoId ?? 'B2-14'}</strong> · Ascensor Bloque B:{' '}
            <strong>{paquete.ascensorBloqueBAveriado ? 'En revisión' : 'Funcionando'}</strong>
          </p>
        </div>
      </details>

      {/* Listado claro de avisos */}
      <h3 className="titulo-seccion-panel">
        Personas esperando acompañamiento ({alertasActivas.length})
      </h3>

      {alertas.length === 0 ? (
        <div className="caja-vacia-calm" role="status">
          <p>Ahora mismo no hay ninguna persona pidiendo ayuda.</p>
        </div>
      ) : (
        <div className="lista-alertas-personal" aria-live="polite">
          {alertas.map((alerta) => (
            <article key={alerta.id} className={`tarjeta-alerta estado-${alerta.estado}`}>
              <div>
                <span className="badge-estado-alerta">
                  {alerta.estado === 'pendiente' && '⏳ Esperando respuesta'}
                  {alerta.estado === 'en_camino' && `🟢 Personal en camino (${alerta.atendidaPor})`}
                  {alerta.estado === 'escalada_mostrador' && '🚨 Avisado mostrador principal'}
                  {alerta.estado === 'resuelta' && '✔️ Acompañamiento completado'}
                </span>
                <h4>
                  CARTEL {alerta.hitoNumero} · {alerta.hitoLugar}
                </h4>
                <p>Destino: {alerta.destinoResumen}</p>
              </div>

              {alerta.estado !== 'resuelta' && (
                <div className="grupo-botones">
                  {alerta.estado !== 'en_camino' && (
                    <button
                      type="button"
                      className="btn btn-verde"
                      onClick={() => onAceptarAlerta(alerta.id)}
                    >
                      Voy hacia allí
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={() => onCerrarAlerta(alerta.id)}
                  >
                    Marcar como atendida
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}