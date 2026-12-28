const express = require('express');
const { PeerServer } = require('peer');

const app = express();
const port = Number(process.env.PORT || 9000);
const host = process.env.HOST || '0.0.0.0';

app.get('/', (_req, res) => res.json({ name: 'NebulaCall signaling', status: 'ok' }));
app.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.get('/ice-config', (_req, res) => {
  const username = process.env.TURN_USERNAME;
  const credential = process.env.TURN_CREDENTIAL;
  if (!username || !credential) return res.status(503).json({ error: 'TURN no configurado' });
  res.set('Cache-Control', 'no-store');
  res.json({ iceServers: [
    { urls: 'stun:stun.relay.metered.ca:80' },
    { urls: 'turn:global.relay.metered.ca:80', username, credential },
    { urls: 'turn:global.relay.metered.ca:80?transport=tcp', username, credential },
    { urls: 'turn:global.relay.metered.ca:443', username, credential },
    { urls: 'turns:global.relay.metered.ca:443?transport=tcp', username, credential }
  ] });
});

const httpServer = app.listen(port, host, () => {
  console.log(`NebulaCall signaling activo en ${host}:${port}`);
});
PeerServer({ path: '/', server: httpServer, allow_discovery: true });

process.on('SIGTERM', () => httpServer.close(() => process.exit(0)));
