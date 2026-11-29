import React, { useEffect, useState } from 'react';
import {
  type AlertaAyuda,
  buscarDestinoPorCodigo,
  calcularRecorrido,
  type CitaSimulada,
  type Idioma,
  type PaqueteRuta,
} from '../../shared/src';
import { IconoFlecha, IconoSimboloHilo, PictogramaHito } from './iconos';
import { hablarTexto, vibrarConfirmacion } from './voz';

const ETIQUETA_DIRECCION: Record<string, string> = {
  recto: 'Sigue recto',
  derecha: 'Gira a la derecha',
  izquierda: 'Gira a la izquierda',
  arriba: 'Sube de planta',
  abajo: 'Baja de planta',
  destino: 'Has llegado',
};

export function PantallaRuta({
  paquete,
  citas,
  destinoIdInicial,
  rutaRapidaInicial,
  idioma,
  offline,
  alertas,
  onPedirAyuda,
}: {
  paquete: PaqueteRuta;
  citas: CitaSimulada[];
  destinoIdInicial: string;
  rutaRapidaInicial: boolean;
  idioma: Idioma;
  offline: boolean;
  alertas: AlertaAyuda[];
  onPedirAyuda: (hitoNumero: number, hitoLugar: string, destinoResumen: string) => Promise<void>;
}) {
  const [destinoId, setDestinoId] = useState(destinoIdInicial);
  const [desdeHito, setDesdeHito] = useState<number | undefined>(undefined);
  const [indicePaso, setIndicePaso] = useState(0);
  const [velocidadVoz, setVelocidadVoz] = useState<number>(1);
  const [lecturaAutomatica, setLecturaAutomatica] = useState<boolean>(false);
  const [parpadeoActivo, setParpadeoActivo] = useState(false);
  const [codigoEntrada, setCodigoEntrada] = useState('');
  const [alertaEnviadaId, setAlertaEnviadaId] = useState<string | null>(null);
  const [escalaTexto, setEscalaTexto] = useState<'normal' | 'grande' | 'muy-grande'>('normal');
  const [altoContraste, setAltoContraste] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.escala = escalaTexto;
  }, [escalaTexto]);

  useEffect(() => {
    document.documentElement.dataset.contraste = altoContraste ? 'alto' : 'normal';
  }, [altoContraste]);

  // Sincroniza si la agenda provoca un cambio de sala en directo
  const citaActiva = citas[0];
  useEffect(() => {
    if (citaActiva && citaActiva.destinoId !== destinoId) {
      setDestinoId(citaActiva.destinoId);
      setDesdeHito(undefined);
      setIndicePaso(0);
      vibrarConfirmacion();
      activarParpadeo();
    }
  }, [citaActiva?.destinoId]);

  const recorrido = calcularRecorrido(paquete, destinoId, {
    rutaRapida: rutaRapidaInicial,
    desdeHitoNumero: desdeHito,
  });

  const pasoActual = recorrido.pasos[Math.min(indicePaso, recorrido.pasos.length - 1)];
  const esUltimoPaso = indicePaso >= recorrido.pasos.length - 1;
  const porcentajeProgreso = Math.round(((indicePaso + 1) / recorrido.pasos.length) * 100);

  const activarParpadeo = () => {
    setParpadeoActivo(true);
    setTimeout(() => setParpadeoActivo(false), 600);
  };

  const leerPasoActual = () => {
    hablarTexto(
      `Busca el cartel número ${pasoActual.numeroHito}. ${pasoActual.lugar[idioma]}. ${pasoActual.accion[idioma]}`,
      idioma,
      velocidadVoz
    );
  };

  const confirmarEstoyAqui = () => {
    vibrarConfirmacion();
    activarParpadeo();
    if (!esUltimoPaso) {
      const siguiente = recorrido.pasos[indicePaso + 1];
      setIndicePaso(indicePaso + 1);
      hablarTexto(
        `Busca el cartel número ${siguiente.numeroHito}. ${siguiente.accion[idioma]}`,
        idioma,
        velocidadVoz
      );
    } else {
      hablarTexto('Has llegado a tu consulta. Ya puedes esperar sentado.', idioma, velocidadVoz);
    }
  };

  const recalcularDesdeHito = (numeroHito: number) => {
    setDesdeHito(numeroHito);
    setIndicePaso(0);
    vibrarConfirmacion();
    activarParpadeo();
    if (lecturaAutomatica) {
      hablarTexto(`Recalculando desde el cartel ${numeroHito}.`, idioma, velocidadVoz);
    }
  };

  const cargarPorCodigoCorto = (e: React.FormEvent) => {
    e.preventDefault();
    const encontrado = buscarDestinoPorCodigo(paquete, codigoEntrada);
    if (encontrado) {
      setDestinoId(encontrado.id);
      setDesdeHito(undefined);
      setIndicePaso(0);
      setCodigoEntrada('');
    }
  };

  const solicitarAyuda = async () => {
    vibrarConfirmacion();
    await onPedirAyuda(
      pasoActual.numeroHito,
      pasoActual.lugar[idioma],
      `Bloque ${recorrido.destino.bloque} · Planta ${recorrido.destino.planta} · Consulta ${recorrido.destino.consulta}`
    );
    setAlertaEnviadaId('activa');
    hablarTexto(
      `Aviso enviado. Quédate junto al cartel ${pasoActual.numeroHito}, una persona viene a acompañarte.`,
      idioma,
      velocidadVoz
    );
  };

  const miAlerta = alertas.find((a) => a.estado !== 'resuelta');

  return (
    <section
      className={`pwa-contenedor ${parpadeoActivo ? 'pwa-parpadeo' : ''}`}
      dir={idioma === 'ar' ? 'rtl' : 'ltr'}
    >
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
        <span className="etiqueta-pantalla">Guía paso a paso en tu móvil</span>
        <h2>Sigue solo una indicación cada vez</h2>
        <p>
          Camina hasta ver en la pared el cartel con el <strong>mismo número</strong> que aparece
          abajo. No hay límite de tiempo.
        </p>
      </header>

      {/* Cabecera fija con el camino asignado */}
      <div
        className="pwa-cabecera"
        style={{
          borderColor: recorrido.hilo.colorHex,
          backgroundColor: recorrido.hilo.colorFondoSuave,
        }}
      >
        <div className="pwa-hilo-info">
          <IconoSimboloHilo
            simbolo={recorrido.hilo.simbolo}
            color={recorrido.hilo.colorHex}
            size={40}
          />
          <div>
            <strong style={{ color: recorrido.hilo.colorHex }}>
              {recorrido.hilo.nombre[idioma]}
            </strong>
            <div>
              Destino: Consulta {recorrido.destino.consulta} · Bloque {recorrido.destino.bloque} ·
              Planta {recorrido.destino.planta}
            </div>
          </div>
        </div>
        <span className="badge-estado-red">
          {offline ? '📴 Funciona sin internet' : '🟢 Guía lista'}
        </span>
      </div>

      {citaActiva?.avisoCambio && (
        <div className="banner-cambio-sala" role="alert" aria-live="assertive">
          🔔 Aviso importante: {citaActiva.avisoCambio[idioma]}
        </div>
      )}

      {/* Barra de progreso calmada */}
      <div className="pwa-progreso-contenedor" aria-label="Progreso del recorrido">
        <div className="pwa-progreso-texto">
          <span>
            Paso {indicePaso + 1} de {recorrido.pasos.length}
          </span>
          <span>{esUltimoPaso ? 'Último paso' : 'Vas por buen camino'}</span>
        </div>
        <div className="pwa-progreso-barra" role="progressbar" aria-valuenow={porcentajeProgreso} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="pwa-progreso-relleno"
            style={{
              width: `${porcentajeProgreso}%`,
              backgroundColor: recorrido.hilo.colorHex,
            }}
          />
        </div>
      </div>

      {/* TARJETA ÚNICA DE DECISIÓN (Una cosa cada vez) */}
      <article className="pwa-tarjeta-paso" aria-live="polite" aria-atomic="true">
        <div className="pwa-paso-top">
          <span
            className="numero-hito-badge"
            style={{ backgroundColor: recorrido.hilo.colorHex }}
          >
            BUSCA EL CARTEL Nº {pasoActual.numeroHito}
          </span>

          <span className="pwa-direccion-pill" style={{ color: recorrido.hilo.colorHex }}>
            <IconoFlecha direccion={pasoActual.flecha} size={30} />
            <span>{ETIQUETA_DIRECCION[pasoActual.flecha] ?? ''}</span>
          </span>
        </div>

        {/* Qué hacer ahora (protagonista) */}
        <div className="pwa-indicacion-caja">
          <span className="pwa-indicacion-etiqueta">Qué tienes que hacer ahora</span>
          <p className="pwa-accion-principal">{pasoActual.accion[idioma]}</p>
        </div>

        {/* Referencia visual del lugar */}
        <div className="pwa-visual-referencia">
          <PictogramaHito tipo={pasoActual.pictograma} size={76} />
          <div>
            <h3 className="pwa-lugar-titulo">{pasoActual.lugar[idioma]}</h3>
            <p className="pwa-foto-descripcion">{pasoActual.descripcionVisual[idioma]}</p>
          </div>
        </div>

        {/* Controles de audio sencillos */}
        <div className="pwa-controles-voz">
          <button type="button" className="btn btn-secundario" onClick={leerPasoActual}>
            🔊 Escuchar en voz alta
          </button>

          <div className="grupo-accesibilidad">
            <span className="etiqueta-accesibilidad">Velocidad de voz:</span>
            <button
              type="button"
              className="btn-opcion-visual"
              aria-pressed={velocidadVoz === 0.8}
              onClick={() => setVelocidadVoz(0.8)}
            >
              Más despacio
            </button>
            <button
              type="button"
              className="btn-opcion-visual"
              aria-pressed={velocidadVoz === 1}
              onClick={() => setVelocidadVoz(1)}
            >
              Normal
            </button>
          </div>
        </div>

        {/* Único botón principal de avance */}
        <button
          type="button"
          className="btn btn-primario btn-gigante"
          onClick={confirmarEstoyAqui}
        >
          {esUltimoPaso
            ? '✅ Ya he llegado a mi consulta'
            : `👉 Ya veo el cartel ${pasoActual.numeroHito} · Siguiente paso`}
        </button>
      </article>

      {/* Botón de acompañamiento humano siempre claro */}
      <div className="pwa-ayuda-caja">
        {miAlerta && alertaEnviadaId ? (
          <div className="estado-ayuda-activo" role="status" aria-live="polite">
            <strong>
              {miAlerta.estado === 'en_camino'
                ? `🟢 Una persona viene hacia ti. Quédate junto al cartel ${miAlerta.hitoNumero}.`
                : miAlerta.estado === 'escalada_mostrador'
                  ? `🟡 Hemos avisado al mostrador principal. Quédate junto al cartel ${miAlerta.hitoNumero}.`
                  : `⏳ Hemos avisado al personal más cercano. Quédate junto al cartel ${miAlerta.hitoNumero}.`}
            </strong>
          </div>
        ) : (
          <button type="button" className="btn btn-verde btn-gigante" onClick={solicitarAyuda}>
            🟢 Necesito ayuda aquí (Cartel nº {pasoActual.numeroHito})
          </button>
        )}
      </div>

      {/* Opciones secundarias ocultas por defecto para no agobiar */}
      <details className="pwa-desplegable-ayuda">
        <summary>
          <span>🧭 ¿Te has desorientado o tienes otro código de ticket?</span>
          <span>Opciones ▾</span>
        </summary>

        <div className="pwa-recalculo-contenido">
          <label className="campo-inline">
            <span>Selecciona el número de cartel que ves ahora en la pared:</span>
            <select
              value={pasoActual.numeroHito}
              onChange={(e) => recalcularDesdeHito(Number(e.target.value))}
            >
              {Object.values(paquete.hitos).map((h) => (
                <option key={h.id} value={h.numero}>
                  Cartel {h.numero} · {h.lugar[idioma]}
                </option>
              ))}
            </select>
          </label>

          <form onSubmit={cargarPorCodigoCorto} className="campo-inline">
            <label htmlFor="codigo-ticket-input">O escribe el código de 4 cifras de tu papel:</label>
            <input
              id="codigo-ticket-input"
              type="text"
              inputMode="numeric"
              placeholder="Ej. 4821"
              value={codigoEntrada}
              onChange={(e) => setCodigoEntrada(e.target.value)}
            />
            <button type="submit" className="btn btn-secundario">
              Cargar ruta
            </button>
          </form>

          <label className="campo-inline">
            <input
              type="checkbox"
              checked={lecturaAutomatica}
              onChange={(e) => setLecturaAutomatica(e.target.checked)}
            />
            <span>Avisar por voz al cambiar de punto</span>
          </label>
        </div>
      </details>
    </section>
  );
}