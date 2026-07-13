const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Lista de viewers
const viewers = [
  '@freakypuffs',
  '@mors__somnus',
  '@comemurlocs',
  '@blindaddy76',
  '@theevilsignal',
  '@gothiccxo_',
  '@shadowmato_',
  '@thefelix7z7',
  '@xjavi106go',
  '@chivimatona',
  '@idrakhari',
  '@lat_frozen',
  '@elhotcakess',
  '@NasheDM',
  '@seyfat_',
  '@javixxx106',
  '@PistoloGaymer97',
  '@THE_EDEN08',
  '@DS_P4ND4',
  '@JOSUE_MELARA',
  '@tiogsx'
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

// Ruta por defecto (catch-all)
app.use((req, res) => {
  res.status(404).send("nadie le ha hecho caso");
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
