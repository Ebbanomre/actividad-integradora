# Pull Request

## Resumen

Se entrega la aplicación móvil Cooperativa Doña Carmen como base funcional para control de productos, ventas y cierres diarios con accesibilidad para una usuaria mayor.

## Implementación

- Catálogo editable con nombre, costo, nota e imagen.
- Pantalla de ventas tipo libreta con botones grandes.
- Dashboard con métricas de hoy y del mes.
- Cierre de día con almacenamiento local.
- Reportes diario y mensual exportables a PDF.
- Pruebas automatizadas para lógica de resumen.
- Capturas de evidencia generadas para la entrega.

## Verificación ejecutada

- `npm install`
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npx expo export --platform web`

## Evidencia requerida

- `screenshots/01_pantalla_principal.png`
- `screenshots/02_registrar_venta.png`
- `screenshots/03_cierre_del_dia.png`
- `screenshots/04_tests_pasando.png`

## Riesgos conocidos

- La primera entrega trabaja en modo local, sin sincronización en nube.
- La generación de APK final requiere un build Android dedicado con Expo/EAS o flujo nativo.