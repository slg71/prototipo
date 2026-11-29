import http from 'node:http';
import { AlmacenAriadna } from '../../shared/src/almacen.ts';

const almacen = new AlmacenAriadna(20_000); // Escalado al mostrador tras 20 s en demo
const PORT = Number(process.env.PORT ?? 3001);

function enviarJson(res: http.ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function leerCuerpo(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    enviarJson(res, 204, {});
    return;
  }

  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const path = url.pathname;

  if (req.method === 'GET' && path === '/api/paquete') {
    enviarJson(res, 200, almacen.obtenerPaquete());
    return;
  }

  if (req.method === 'GET' && path === '/api/citas') {
    enviarJson(res, 200, almacen.obtenerCitas());
    return;
  }

  if (req.method === 'POST' && path === '/api/demo/cambio-sala') {
    const body = await leerCuerpo(req);
    const cita = almacen.provocarCambioSala(
      String(body.citaId ?? 'CITA-1'),
      String(body.nuevoDestinoId ?? 'B2-18')
    );
    enviarJson(res, cita ? 200 : 404, cita ?? { error: 'Cita o destino no válido' });
    return;
  }

  if (req.method === 'POST' && path === '/api/demo/ascensor') {
    const body = await leerCuerpo(req);
    const paquete = almacen.alternarAscensorAveriado(Boolean(body.averiado));
    enviarJson(res, 200, paquete);
    return;
  }

  if (req.method === 'POST' && path === '/api/demo/reiniciar') {
    almacen.reiniciarDemo();
    enviarJson(res, 200, { ok: true });
    return;
  }

  if (req.method === 'GET' && path === '/api/alertas') {
    enviarJson(res, 200, almacen.listarAlertas());
    return;
  }

  if (req.method === 'POST' && path === '/api/alertas') {
    const body = await leerCuerpo(req);
    const alerta = almacen.crearAlerta(
      Number(body.hitoNumero ?? 0),
      String(body.hitoLugar ?? 'Hito sin especificar'),
      String(body.destinoResumen ?? 'Consultas Externas')
    );
    enviarJson(res, 201, alerta);
    return;
  }

  if (req.method === 'POST' && path.startsWith('/api/alertas/')) {
    const [, , , id, accion] = path.split('/');
    if (accion === 'aceptar') {
      const alerta = almacen.aceptarAlerta(id);
      enviarJson(res, alerta ? 200 : 404, alerta ?? { error: 'No encontrada' });
      return;
    }
    if (accion === 'cerrar') {
      const alerta = almacen.cerrarAlerta(id);
      enviarJson(res, alerta ? 200 : 404, alerta ?? { error: 'No encontrada' });
      return;
    }
  }

  enviarJson(res, 404, { error: 'Ruta no encontrada' });
});

server.listen(PORT, () => {
  console.log(`Servidor Ariadna activo en http://localhost:${PORT}`);
});