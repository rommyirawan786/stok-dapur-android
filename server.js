const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const webDir = path.join(__dirname, 'www');
const assetsDir = path.join(__dirname, 'src', 'assets');

app.use('/src/assets', express.static(assetsDir));
app.use(express.static(webDir));

app.use((_req, res) => {
  res.sendFile(path.join(webDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Stok Dapur running on http://${HOST}:${PORT}`);
});
