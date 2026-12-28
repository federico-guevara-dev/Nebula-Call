const express = require('express');
const { PeerServer } = require('peer');

const app = express();
const port = Number(process.env.PORT || 9000);
const host = process.env.HOST || '0.0.0.0';

app.get('/', (_req, res) => res.json({ name: 'NebulaCall signaling', status: 'ok' }));
app.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.get('/ice-config', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  const appName = process.env.METERED_APP_NAME;
  const apiKey = process.env.METERED_TURN_API_KEY || process.env.METERED_SECRET_KEY;
  if (!appName || !apiKey) return res.status(503).json({ error: 'Credencial TURN no configurada' });
  fetch(`https://${appName}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(apiKey)}`)
    .then(async response => {
      if (!response.ok) throw new Error('Metered respondió con error');
      const iceServers = await response.json();
      if (!Array.isArray(iceServers)) throw new Error('Respuesta TURN inválida');
      res.json({ iceServers });
    })
    .catch(() => res.status(502).json({ error: 'No se pudieron obtener credenciales TURN' }));
});

const httpServer = app.listen(port, host, () => {
  console.log(`NebulaCall signaling activo en ${host}:${port}`);
});
PeerServer({ path: '/', server: httpServer, allow_discovery: true });

process.on('SIGTERM', () => httpServer.close(() => process.exit(0)));
