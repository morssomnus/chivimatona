const express = require('express');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 3000;

const clientId = process.env.TWITCH_CLIENT_ID || '42lgfmyfzc9kcurxi4wz9ydgp86z8y';
const clientSecret = process.env.TWITCH_CLIENT_SECRET || 'ermvllx5ld2dqzljlxtjc9y6lb06fl';
let accessToken = '';

const getAccessToken = async () => {
  try {
    const response = await axios.post('https://id.twitch.tv/oauth2/token', null, {
      params: {
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'client_credentials'
      }
    });
    accessToken = response.data.access_token;
  } catch (error) {
    console.error('Error obteniendo el token de acceso:', error);
  }
};

const getViewers = async (channelId) => {
  try {
    const response = await axios.get(`https://api.twitch.tv/helix/streams?user_id=${channelId}`, {
      headers: {
        'Client-ID': clientId,
        'Authorization': `Bearer ${accessToken}`
      }
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error obteniendo viewers:', error);
    return [];
  }
};

app.get('/', (req, res) => {
  res.send('¡Bienvenido a la API de Twitch!');
});

app.get('/random-viewer', async (req, res) => {
  try {
    const channelId = '76869800'; // ID del canal
    const viewers = await getViewers(channelId);
    if (viewers.length === 0) {
      return res.status(404).send('No se encontraron viewers');
    }
    const randomViewer = viewers[Math.floor(Math.random() * viewers.length)];
    res.send(randomViewer.user_name); // Enviar solo el nombre de usuario
  } catch (error) {
    console.error('Error obteniendo viewers:', error);
    res.status(500).send('Error interno del servidor');
  }
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
  getAccessToken();
});
