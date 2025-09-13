const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'stiab-api' }));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`API listening on http://127.0.0.1:${PORT}`);
});
