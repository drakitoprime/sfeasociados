import express from 'express';
import cors from 'cors';
import userRoutes from './routes/UserRoutes.js';

const app = express();

// Permitir peticiones desde el frontend
app.use(cors());

// Permitir recibir JSON
app.use(express.json());

// Ruta base
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente 🚀');
});

// Rutas
app.use('/api', userRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});