# Estrategia de Pruebas

## Objetivo

Validar que la logica central del negocio sea correcta y que el flujo principal de la app pueda operarse de principio a fin en Android.

## Cobertura automatizada actual

Archivo principal:

- `tests/analytics.test.ts`

Casos cubiertos:

- calculo correcto del resumen diario;
- calculo correcto del resumen mensual;
- conteo total de ventas;
- acumulados por producto en las metricas.

Comando de ejecucion:

```bash
npm test
```

Resultado esperado:

- 1 suite aprobada;
- 2 pruebas aprobadas;
- 0 errores.

## Pruebas manuales obligatorias

### Flujo 1. Inicio

1. Abrir la app.
2. Confirmar que la pantalla principal muestre resumen del dia y accesos visibles.

### Flujo 2. Productos

1. Entrar a `Productos`.
2. Crear o editar un producto.
3. Confirmar que nombre, precio, nota y foto se reflejen correctamente.

### Flujo 3. Venta

1. Entrar a `Libreta`.
2. Tocar varios productos.
3. Confirmar que cantidades y total se actualicen.
4. Presionar `Guardar venta`.

### Flujo 4. Cierre del dia

1. Entrar a `Reportes`.
2. Revisar total vendido, ventas registradas y caja.
3. Presionar `Cerrar día`.
4. Confirmar que se guarde el cierre.

### Flujo 5. Persistencia

1. Cerrar la app.
2. Abrirla de nuevo.
3. Confirmar que productos, ventas y cierres sigan presentes.

## Evidencia requerida

- `screenshots/01_pantalla_principal.png`
- `screenshots/02_registrar_venta.png`
- `screenshots/03_cierre_del_dia.png`
- `screenshots/04_tests_pasando.png`

## Como ampliar la suite

Cuando se agregue logica nueva:

1. escribir primero una prueba en `tests/`;
2. mantener las funciones de calculo en utilidades puras cuando sea posible;
3. validar no solo el valor total sino tambien conteos y agregados por producto;
4. documentar el nuevo caso probado en este archivo.