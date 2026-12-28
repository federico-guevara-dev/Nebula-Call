const express = require('express');
const { PeerServer } = require('peer');

const app = express();
const port = Number(process.env.PORT || 9000);
const host = process.env.HOST || '0.0.0.0';

app.get('/', (_req, res) => res.json({ name: 'NebulaCall signaling', status: 'ok' }));
app.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.get('/ice-config', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.status(503).json({ error: 'TURN temporal aún no configurado' });
});

const httpServer = app.listen(port, host, () => {
  console.log(`NebulaCall signaling activo en ${host}:${port}`);
});
PeerServer({ path: '/', server: httpServer, allow_discovery: true });

process.on('SIGTERM', () => httpServer.close(() => process.exit(0)));
