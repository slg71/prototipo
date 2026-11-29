# Ariadna · Sistema de Orientación Hospitalaria Accesible por Hitos (HGU Castelló)

Prototipo funcional completo diseñado para el **Hospital General Universitario de Castellón**, orientado a personas mayores, pacientes con movilidad reducida (PMR), baja visión, deterioro cognitivo leve o barrera idiomática.

---

## Cómo probarlo en local en 1 minuto

### Requisitos previos
- **Node.js 18 o superior** (incluye `npm`).

### 1. Arrancar la interfaz interactiva (Frontend + Simulador completo)
Abre una terminal en esta carpeta (`ariadna-prototipo-completo`) y ejecuta:

```bash
npm install
npm run dev
```

Se abrirá automáticamente en tu navegador en **`http://localhost:5173`**.

*(También puedes entrar directamente en la carpeta `frontend` y ejecutar `npm install && npm run dev`).*

### 2. (Opcional) Arrancar el servidor API en Node.js
Si además quieres levantar el backend REST del prototipo en el puerto `3001`:

```bash
npm run servidor
```

---

## Estructura del proyecto

- **`frontend/`**: Aplicación web interactiva (Vite + React + Tailwind CSS) con:
  - **Panel de Simulación para Desarrolladores** (selector de vista *Checkpoint / PWA / Ambas*, ubicación física del paciente, perfil *PMR vs General*, *Avería de ascensor* y *Cambio de sala en directo*).
  - **Capa Física del Paciente** (Ticket-Guía imprimible con código corto y QR + Placa física pasiva con Braille en relieve).
  - **Pantalla de Checkpoint de Pasillo** (estado en reposo vs ruta personalizada al acercar el ticket).
  - **Móvil PWA Offline** (guía paso a paso, lectura por voz `speechSynthesis`, multilingüe `VA / ES / EN / AR (RTL) / RO`, alto contraste y escala tipográfica).
- **`shared/`**: Modelos de datos, catálogo de hitos y motor de cálculo de rutas en TypeScript.
- **`server/`**: Servidor HTTP en Node.js (`http://localhost:3001/api`) para gestión de alertas anónimas de acompañamiento y eventos en vivo.
