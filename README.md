# Cooperativa Doña Carmen

Aplicación móvil en Expo React Native pensada para ayudar a una cooperativa o tienda pequeña a llevar productos, ventas, caja y reportes con una experiencia amable para una persona mayor. La interfaz evita el estilo empresarial rígido y usa botones grandes, navegación visible y una libreta de ventas fácil de entender.

## Nombre del proyecto y funcionamiento

La app se llama **Cooperativa Doña Carmen** y cubre el flujo principal de una tienda:

- alta, edición y eliminación de productos;
- foto o imagen para identificar productos;
- registro rápido de ventas;
- resumen automático diario;
- cierre de caja;
- reporte mensual;
- exportación de PDFs para compartir.

## Instalación

```bash
npm install
```

## Cómo correrlo

Modo desarrollo:

```bash
npm run start
```

Modo web:

```bash
npm run web
```

Android local:

```bash
npm run android
```

## Scripts disponibles

```bash
npm run lint
npm run typecheck
npm test
npm run capture:screenshots
```

## Arquitectura y documentación funcional

- `App.tsx`: arranque general.
- `src/context/AppContext.tsx`: almacenamiento, acciones y estado.
- `src/MainShell.tsx`: shell principal.
- `src/screens/DashboardScreen.tsx`: pantalla inicial.
- `src/screens/SalesScreen.tsx`: libreta para ventas.
- `src/screens/ProductsScreen.tsx`: productos y fotos.
- `src/screens/ReportsScreen.tsx`: cierre diario y reporte mensual.
- `src/utils/analytics.ts`: reglas de cálculo.
- `src/utils/reports.ts`: generación de PDF.

Documentación complementaria:

- `docs/01_PLAN.md`
- `docs/02_ARQUITECTURA.md`
- `docs/03_PRUEBAS.md`
- `docs/04_OPERACION_USUARIO_FINAL.md`
- `docs/05_PROMPT_RECONSTRUCCION.md`
- `docs/06_MANTENIMIENTO.md`

## API contracts y funciones principales

No hay backend en esta entrega. Los contratos internos son funciones del contexto global:

- `upsertProduct(draft)`: crea o actualiza un producto.
- `deleteProduct(productId)`: elimina un producto.
- `registerSale(items)`: guarda una venta.
- `closeDay(dateKey?)`: genera y almacena el cierre del día.

Funciones de negocio:

- `buildDaySummary(state, dateKey)`: calcula resumen diario.
- `buildMonthSummary(state, monthDate)`: calcula resumen mensual.
- `exportDailyClosurePdf(closure)`: genera y comparte el PDF diario.
- `exportMonthlySummaryPdf(summary)`: genera y comparte el PDF mensual.

## Cómo correr las pruebas

```bash
npm test
```

Resultado esperado:

- 1 suite en verde.
- 2 pruebas pasando.
- Sin errores de ejecución.

## Validaciones ejecutadas

```bash
npm run lint
npm run typecheck
npm test
npx expo export --platform web
```

## Capturas requeridas

Las evidencias se guardan en la carpeta `screenshots/`:

- `01_pantalla_principal.png`
- `02_registrar_venta.png`
- `03_cierre_del_dia.png`
- `04_tests_pasando.png`

## Capturas embebidas

![Pantalla principal](screenshots/01_pantalla_principal.png)

![Registrar venta](screenshots/02_registrar_venta.png)

![Cierre del día](screenshots/03_cierre_del_dia.png)

![Tests pasando](screenshots/04_tests_pasando.png)

## Operación para usuario final

1. Entrar a `Productos` para ajustar precios o fotos.
2. Entrar a `Libreta` para registrar ventas tocando los productos.
3. Guardar la venta al terminar de cobrar.
4. Revisar `Reportes` al final del día.
5. Cerrar caja y exportar el PDF.
6. Compartir el reporte mensual con el contador.

## Notas de ejecución local

- Se detectó `adb` y una instalación local de BlueStacks.
- Si BlueStacks está disponible en línea, puede usarse para pruebas Android con Expo Go o un build Android.
- Para evidencia automática reproducible, las capturas Android se generan con `npm run capture:android` y la evidencia de pruebas con `npm run capture:tests`.

## Mantenimiento futuro

Para continuar el proyecto sin perder contexto:

- revisar `docs/06_MANTENIMIENTO.md` antes de cambiar pantallas, estado global o reportes;
- usar `docs/05_PROMPT_RECONSTRUCCION.md` como prompt base si se quiere rehacer o extender la app con ayuda de IA;
- actualizar `docs/03_PRUEBAS.md` cada vez que se agregue lógica de negocio o cambie el flujo principal.