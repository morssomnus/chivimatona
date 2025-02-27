const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Lista de viewers
const viewers = [
  '@freakypuffs',
  '@mors__somnus',
  '@ferrsanz',
  '@gothiccxo_',
  '@shadowmato_',
  '@thefelix7z7',
  '@xjavi106go',
  '@chivimatona',
  '@idrakhari',
  '@lat_frozen',
  '@NasheDM',
  '@seyfat_',
  '@javixxx106',
  '@bahamut_god',
  '@DS_P4ND4'
];

app.get('/', (req, res) => {
  res.send('¡Bienvenido a la API de Twitch!');
});

app.get('/random-viewer', (req, res) => {
  if (viewers.length === 0) {
    return res.status(404).send('No se encontraron viewers');
  }
  const randomViewer = viewers[Math.floor(Math.random() * viewers.length)];
  res.send(randomViewer); // Enviar solo el nombre de usuario
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
