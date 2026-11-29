import React, { useEffect, useState } from 'react';
import type { Idioma, PaqueteRuta } from '../../shared/src';
import { IconoFlecha, IconoSimboloHilo, PictogramaHito, QrSimulado } from './iconos';

const DIRECCION_TEXTO: Record<string, string> = {
  recto: 'Recto',
  derecha: 'Derecha',
  izquierda: 'Izquierda',
  arriba: 'Subir',
  abajo: 'Bajar',
  destino: 'Aquí',
};

export function SenalesHito({
  paquete,
  idioma,
}: {
  paquete: PaqueteRuta;
  idioma: Idioma;
}) {
  const [escalaTexto, setEscalaTexto] = useState<'normal' | 'grande' | 'muy-grande'>('normal');
  const [altoContraste, setAltoContraste] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.escala = escalaTexto;
  }, [escalaTexto]);

  useEffect(() => {
    document.documentElement.dataset.contraste = altoContraste ? 'alto' : 'normal';
  }, [altoContraste]);

  const hitos = Object.values(paquete.hitos).sort((a, b) => a.numero - b.numero);

  return (
    <section className="contenedor-seccion">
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
        <span className="etiqueta-pantalla">Señalización física en los pasillos</span>
        <h2>Carteles de pared con número, relieve y braille</h2>
        <p>
          Se colocan en los cruces a la altura de la vista y de la mano. Sirven para confirmar que
          vas por buen camino incluso sin móvil ni batería: si aparece tu color y forma, sigue la
          flecha.
        </p>
        <div className="selector-idiomas-limpio">
          <button type="button" className="btn btn-primario" onClick={() => window.print()}>
            🖨️ Imprimir carteles para pared
          </button>
        </div>
      </header>

      <div className="grid-senales-hito">
        {hitos.map((hito) => (
          <article key={hito.id} className="cartel-hito-pasivo">
            <header className="cartel-hito-cabecera">
              <div className="cartel-numero-grande">
                <span>CARTEL</span>
                <strong>{hito.numero}</strong>
                <small className="indicador-braille" aria-label={`En braille: H ${hito.numero}`}>
                  ⠿ H{hito.numero}
                </small>
              </div>
              <PictogramaHito tipo={hito.pictograma} size={60} />
              <div className="cartel-lugar">
                <h3>{hito.lugar[idioma]}</h3>
                <p>Comprueba este número con tu guía</p>
              </div>
            </header>

            <div className="cartel-hilos-lista">
              {hito.hilosPresentes.map((hp) => {
                const hilo = paquete.hilos[hp.hiloId];
                if (!hilo) return null;
                return (
                  <div
                    key={hp.hiloId}
                    className="fila-hilo-cartel"
                    style={{
                      borderColor: hilo.colorHex,
                      backgroundColor: hilo.colorFondoSuave,
                    }}
                  >
                    <IconoSimboloHilo simbolo={hilo.simbolo} color={hilo.colorHex} size={40} />
                    <strong className="fila-hilo-nombre" style={{ color: hilo.colorHex }}>
                      {hilo.nombre[idioma]}
                    </strong>
                    <span className="flecha-cartel" style={{ color: hilo.colorHex }}>
                      <span>{DIRECCION_TEXTO[hp.flecha] ?? ''}</span>
                      <IconoFlecha direccion={hp.flecha} size={34} />
                    </span>
                  </div>
                );
              })}
            </div>

            <footer className="cartel-hito-pie">
              <div>
                <span>
                  Código de punto: <strong>{hito.codigoCorto}</strong>
                </span>
                {hito.esHitoAyuda && (
                  <div>
                    <span className="badge-ayuda-fisica">🟢 Tiene botón físico de ayuda</span>
                  </div>
                )}
              </div>
              <QrSimulado valor={`HITO:${hito.numero}`} size={60} />
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}