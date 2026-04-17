# Prompt de Reconstruccion

## Objetivo

Este archivo guarda un prompt base para volver a generar una solución equivalente a esta entrega, manteniendo el enfoque en accesibilidad, operación sencilla y evidencia documentada.

## Prompt recomendado

```text
Necesito que construyas una aplicacion movil Android en Expo React Native con TypeScript para una cooperativa o tienda pequeña llamada Dona Carmen.

Objetivo del producto:
- ayudar a una persona mayor a administrar productos, ventas y cierres diarios sin interfaz compleja;
- priorizar botones grandes, textos claros, navegacion visible y pasos cortos;
- entregar una app funcional, documentada y mantenible.

Requisitos funcionales:
- catalogo de productos con alta, edicion y eliminacion;
- cada producto debe permitir nombre, precio, nota y foto desde camara o galeria;
- pantalla de ventas tipo libreta donde tocar productos los agregue rapidamente a la venta actual;
- total automatico por venta;
- guardado de ventas;
- cierre diario con resumen de caja;
- reporte mensual para contador;
- exportacion de PDF para cierre diario y resumen mensual;
- persistencia local para que los datos sobrevivan al cerrar la app.

Requisitos de experiencia:
- interfaz pensada para una persona mayor;
- alto contraste suave, componentes grandes y lenguaje simple;
- evitar patrones empresariales frios o formularios densos.

Requisitos tecnicos:
- Expo React Native con TypeScript;
- estado global simple y persistencia local;
- arquitectura modular con carpeta src;
- pruebas automatizadas para la logica de negocio;
- scripts claros para correr, probar y capturar evidencias;
- build Android APK local si el entorno lo permite.

Entregables obligatorios:
- codigo fuente funcional;
- README completo;
- archivo de plan;
- archivo de arquitectura;
- archivo de pruebas;
- archivo de operacion para usuario final;
- archivo de mantenimiento futuro;
- documento tipo PR con resumen de implementacion y verificacion;
- carpeta screenshots con evidencia de pantalla principal, registrar venta, cierre del dia y tests pasando.

Verificaciones obligatorias:
- npm install
- npm run lint
- npm run typecheck
- npm test
- generar capturas de evidencia
- si existe Android local, generar APK y usarlo para las capturas

Condiciones de trabajo:
- documenta decisiones tecnicas importantes;
- no agregues backend si no es indispensable;
- prioriza una solucion local y simple;
- deja el proyecto listo para que alguien mas pueda mantenerlo despues.
```

## Como usarlo

1. Ajustar nombre del proyecto o negocio si cambia el cliente.
2. Agregar restricciones nuevas antes de pedir implementacion.
3. Mantener juntos los requisitos funcionales, tecnicos y de entrega.
4. Si se pide evolucion futura, anexar cambios al final del prompt en una seccion llamada `Cambios solicitados`.

## Que conservar si se vuelve a generar

- accesibilidad para persona mayor;
- libreta de ventas como concepto central;
- persistencia local sin backend inicial;
- reportes PDF diarios y mensuales;
- evidencias automatizadas y documentacion de soporte.