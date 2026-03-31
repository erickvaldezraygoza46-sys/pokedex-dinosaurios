const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'pokedex_dinosaurios'
});

conexion.connect(err => {
    if (err) {
        console.log('Error BD:', err);
    } else {
        console.log('BD conectada');
    }
});

module.exports = conexion;