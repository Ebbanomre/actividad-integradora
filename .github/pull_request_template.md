## Resumen

Se crea la base de la aplicación móvil Cooperativa Doña Carmen para Android con enfoque de accesibilidad para personas mayores.

## Cambios principales

- Se monta una app Expo React Native con TypeScript.
- Se agrega libreta de ventas con botones grandes para registrar ventas sin confusión.
- Se agrega catálogo de productos con alta, edición, eliminación y foto.
- Se agregan resúmenes automáticos diario y mensual.
- Se agrega cierre de día con persistencia local.
- Se agrega exportación de PDF para compartir reportes.

## Verificación

- [ ] `npm install`
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] Registrar productos con imagen.
- [ ] Registrar ventas y confirmar resumen diario.
- [ ] Exportar PDF diario y mensual.

## Notas

- La persistencia actual es local con AsyncStorage.
- La APK final para producción requiere configurar `eas build` o flujo nativo Android.