import './environment.js';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';

import { precompressed } from './precompressed.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PORT =
  Number(process.env.DAYLIGHT_SERVER_PORT || process.env.PORT) || 3701;
const DIST = path.join(root, 'Client/dist');

const app = express();

app.use(
  '/client',
  precompressed(DIST),
  express.static(DIST, {
    setHeaders(response, file) {
      response.setHeader(
        'Cache-Control',
        file.includes('/assets/')
          ? 'public, max-age=31536000, immutable'
          : 'no-cache'
      );
    },
  })
);

app.listen(PORT, () => {
  console.log(`Daylight on ${PORT}`);
});
