import * as dotenv from 'dotenv';
import app from './app.js';

dotenv.config({path: "./.env"});

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
	console.log(`Servidor escuchando en puerto ${PORT}`);
});

server.on('error', (err) => {
	console.error('Error del servidor:', err);
	process.exit(1);
});
