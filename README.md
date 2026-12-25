# pagos

Cobra los pedidos de TiendaCloud. Lo usa la API de la tienda.

Funciones: `cobrar` y `devolver`.

## Devoluciones

Se devuelve parte o todo lo cobrado, nunca más. El cliente recibe su dinero en menos de 24 horas.

## Probar

Necesitas Node.js 22 o superior.

    npm test

## Equipo responsable

- Equipo: @tiendacloud-lab/backend

## Antes del primer cambio

- [ ] Cambia el título y la frase de este README.
- [ ] Cambia `name` y `description` en `package.json`.
- [ ] Da acceso al equipo: la plantilla no copia permisos.

## Límites

Un cobro no puede pasar de 5000 dólares.
