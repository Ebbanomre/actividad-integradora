# Guia de Mantenimiento

## Objetivo

Este documento explica como mantener, extender y validar la app sin depender del contexto original de desarrollo.

## Stack actual

- Expo SDK 52
- React Native 0.76
- TypeScript 5
- AsyncStorage para persistencia local
- Jest para pruebas
- Gradle para APK Android nativo

## Comandos base

Instalacion:

```bash
npm install
```

Desarrollo:

```bash
npm run start
```

Validacion:

```bash
npm run lint
npm run typecheck
npm test
```

Capturas y evidencia:

```bash
npm run capture:android
npm run capture:tests
```

APK Android local:

```bash
cd android
./gradlew assembleRelease
```

## Mapa de responsabilidades

- `App.tsx`: bootstrap general y providers.
- `src/context/AppContext.tsx`: estado global, persistencia y acciones de negocio.
- `src/screens/`: flujo funcional por pantalla.
- `src/components/`: piezas visuales reutilizables.
- `src/utils/analytics.ts`: reglas de calculo que deben mantenerse puras.
- `src/utils/reports.ts`: construccion y exportacion de PDF.
- `tests/`: pruebas automatizadas de logica.
- `scripts/`: automatizacion de capturas y evidencia.

## Reglas para cambios futuros

1. Si cambias calculos de ventas, cierre o resumen mensual, actualiza primero `src/utils/analytics.ts` y luego agrega o corrige pruebas.
2. Si cambias la estructura del estado, revisa `AppContext.tsx` y conserva compatibilidad con el almacenamiento local o migra la version de `STORAGE_KEY`.
3. Si agregas campos a productos o ventas, documenta el cambio en `README.md`, `docs/02_ARQUITECTURA.md` y `docs/03_PRUEBAS.md`.
4. Si cambias textos visibles o el flujo de usuario, actualiza `docs/04_OPERACION_USUARIO_FINAL.md`.
5. Si cambias identificadores visuales o layout, revisa `scripts/capture-android-screenshots.ps1` porque depende del arbol UI de Android.

## Riesgos tecnicos conocidos

- no existe backend ni sincronizacion en nube;
- el almacenamiento es local al dispositivo;
- los IDs se generan de forma simple con `Math.random()`;
- la automatizacion Android depende de que el contenido visible mantenga textos y estructura compatibles.

## Deuda tecnica aceptada

- no hay migraciones formales de datos persistidos;
- no hay suite E2E completa;
- no hay autenticacion ni respaldo remoto;
- no se separo aun una capa de servicios para futuras integraciones.

## Checklist antes de liberar cambios

1. Ejecutar `npm run lint`.
2. Ejecutar `npm run typecheck`.
3. Ejecutar `npm test`.
4. Validar manualmente alta de producto, venta, cierre diario y reporte mensual.
5. Regenerar evidencias si se altero la UI principal.
6. Confirmar que README y docs afectadas reflejen el cambio.

## Siguientes mejoras recomendadas

1. Agregar versionado de estado persistido para migraciones.
2. Incorporar pruebas E2E en Android real o emulador.
3. Separar generacion de IDs en una utilidad unica.
4. Preparar exportacion o respaldo de datos en JSON.
5. Evaluar una futura sincronizacion remota cuando el flujo local ya este estable.