# Ariadna · Orientación accesible por hitos (HGU de Castellón)

Demostrador funcional del sistema **Ariadna**, organizado en cuatro capas progresivas que funcionan sin depender exclusivamente del teléfono móvil ni almacenar datos personales:

- **Capa 0 (`Kiosco.tsx`)**: Simulación de admisión con destino en recuadro de alto contraste, asignación de **hilo** (color + símbolo geométrico + nombre), 4–6 hitos en Lectura Fácil con pictogramas, QR, código corto y generación de **Ticket-Guía imprimible**.
- **Capa 1 (`SenalesHito.tsx`)**: Señales pasivas de hito listas para imprimir (90–120 cm), con número grande, indicación de relieve/Braille, pictogramas y únicamente los hilos que pasan por ese punto.
- **Capa 2 (`PantallaRuta.tsx`)**: PWA acompañante sin registro ni instalación, con caché *offline*, una instrucción por paso, recálculo automático si la persona confirma otro hito, voz ajustable, vibración y parpadeo de confirmación.
- **Capa 3 (`Panel.tsx`)**: Botón de ayuda que envía únicamente el número de hito y el destino al personal, con confirmación visual (*«Vienen hacia ti, quédate aquí»*), escalado automático al mostrador y simulación en directo de cambio de sala o ascensor averiado.

## Ejecución del demostrador

```bash
npm install
# Terminal 1: servidor de alertas y agenda simulada (puerto 3001)
npm --workspace=server start
# Terminal 2: interfaz web Kiosco / Señales / PWA / Panel
npm --workspace=pantalla run dev