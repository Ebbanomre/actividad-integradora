# Arquitectura de la Solución

## Stack

- Expo SDK 52.
- React Native con TypeScript.
- AsyncStorage para persistencia local.
- Expo Image Picker para cámara y galería.
- Expo Print y Expo Sharing para PDF.

## Módulos principales

- `App.tsx`: composición raíz.
- `src/context/AppContext.tsx`: estado global, almacenamiento y acciones.
- `src/MainShell.tsx`: navegación principal por pestañas.
- `src/screens/`: experiencia de negocio.
- `src/utils/analytics.ts`: cálculo de métricas y resúmenes.
- `src/utils/reports.ts`: exportación PDF.

## Decisiones de diseño

- Sin backend para reducir complejidad de adopción inicial.
- Persistencia local para trabajar incluso sin internet.
- Navegación fija y visible para evitar confusión.
- Componentes grandes con alto contraste suave.