# Servidor de señalización NebulaCall

Este servidor solo coordina el inicio de las llamadas WebRTC; el audio y video viajan entre los participantes.

## Ejecutar

```bash
npm install
npm start
```

Por defecto escucha en el puerto `9000`. Para alojarlo:

```bash
PORT=9000 npm start
```

Después, en `../config.js`, configura el dominio público:

```js
window.NEBULA_SIGNALING = {
  host: "tu-dominio.example",
  port: 443,
  path: "/",
  secure: true
};
```

Para conexiones detrás de NAT estricto hará falta añadir un servidor TURN. El TURN no se incluye automáticamente porque necesita credenciales y ancho de banda propios.
