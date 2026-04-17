# Plan de Entrega

## Problema a resolver

Doña Carmen necesita una app Android sencilla para llevar productos, ventas, caja y reportes sin depender de una computadora ni de un sistema complejo. La solucion debe ser entendible por una persona mayor y suficientemente simple para operar todos los dias.

## Objetivo general

Entregar una aplicacion movil funcional, documentada y verificable para administrar una cooperativa o tienda pequeña con enfoque en accesibilidad y mantenimiento futuro.

## Alcance funcional

- registro, edicion y eliminacion de productos;
- uso de foto desde camara o galeria para reconocer productos;
- libreta de ventas con interaccion por toques grandes;
- calculo automatico del total por venta;
- guardado de ventas en almacenamiento local;
- cierre del dia con resumen de caja;
- reporte mensual para revision contable;
- exportacion de PDF para cierre diario y resumen mensual.

## Alcance tecnico

- Expo React Native con TypeScript;
- persistencia local con AsyncStorage;
- arquitectura por modulos dentro de `src/`;
- pruebas automatizadas de logica de negocio;
- generacion de APK Android local cuando el entorno lo permita;
- capturas de evidencia reproducibles.

## Entregables

- codigo fuente listo para instalar dependencias y ejecutar;
- APK Android en build release local;
- carpeta `screenshots/` con evidencias finales;
- `README.md` operativo;
- documentacion en `docs/` para plan, arquitectura, pruebas, operacion, prompt y mantenimiento;
- `PULL_REQUEST.md` con resumen de implementacion y verificacion.

## Criterios de aceptacion

- `npm install`, `npm run lint`, `npm run typecheck` y `npm test` deben completarse correctamente;
- la usuaria debe poder registrar una venta sin navegar menus complejos;
- deben existir resumen diario, cierre de caja y acumulado mensual;
- la app debe seguir funcionando sin backend;
- la documentacion debe permitir que otra persona retome el proyecto.

## Estrategia de implementacion

1. Construir el flujo minimo completo primero: productos, ventas, cierres y reportes.
2. Mantener el estado local y la logica de negocio centralizados.
3. Probar calculos antes de pulir evidencia.
4. Generar APK y capturas reales en Android.
5. Cerrar con documentacion de operacion y mantenimiento.