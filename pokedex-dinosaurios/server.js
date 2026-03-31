const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const rutas = require('./routes/dinosaurios');
app.use('/api/dinosaurios', rutas);

app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});