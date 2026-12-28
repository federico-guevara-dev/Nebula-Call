const express = require('express');
const { PeerServer } = require('peer');

function startLocalSignaling() {
  const app = express();
  app.get('/', (_req, res) => res.json({ name: 'NebulaCall', status: 'ok' }));
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  const server = app.listen(9000, '0.0.0.0');
  PeerServer({ port: 9000, path: '/', server, allow_discovery: true });
  return server;
}

module.exports = { startLocalSignaling };
