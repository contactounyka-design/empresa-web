const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// Datos en memoria
let visitas = 0;
const mensajes = [];

// Rutas API
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/test', (req, res) => {
    res.json({ message: 'API funcionando', version: '1.0' });
});

app.get('/api/visitas', (req, res) => {
    res.json({ visitas });
});

app.post('/api/contacto', (req, res) => {
    const { nombre, email, mensaje } = req.body;
    visitas++;
    
    mensajes.push({
        id: Date.now(),
        nombre,
        email,
        mensaje,
        fecha: new Date().toLocaleString()
    });
    
    res.json({ 
        success: true, 
        message: 'Mensaje recibido',
        totalMensajes: mensajes.length 
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor: http://localhost:${PORT}`);
});
