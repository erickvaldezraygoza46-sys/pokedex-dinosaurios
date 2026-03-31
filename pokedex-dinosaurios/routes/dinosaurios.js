const express = require('express');
const router = express.Router();
const conexion = require('../db/conexion');

// OBTENER
router.get('/', (req, res) => {
    conexion.query('SELECT * FROM dinosaurios', (err, data) => {
        if (err) return res.json(err);
        res.json(data);
    });
});

// AGREGAR (🔥 CORREGIDO SEGÚN TU BD)
router.post('/', (req, res) => {
    const { nombre, tipo, imagen, epoca, familia, dieta, descripcion } = req.body;

    console.log("BODY:", req.body);

    if (!nombre || !tipo || !imagen) {
        return res.json({ mensaje: 'Faltan datos' });
    }

    conexion.query(
        'INSERT INTO dinosaurios (nombre, tipo, imagen, epoca, familia, dieta, descripcion) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [nombre, tipo, imagen, epoca, familia, dieta, descripcion],
        (err) => {
            if (err) {
                console.log(err);
                return res.json(err);
            }
            res.json({ mensaje: 'Guardado correctamente' });
        }
    );
});

// ELIMINAR
router.delete('/:id', (req, res) => {
    conexion.query(
        'DELETE FROM dinosaurios WHERE id=?',
        [req.params.id],
        (err) => {
            if (err) return res.json(err);
            res.json({ mensaje: 'Eliminado' });
        }
    );
});

module.exports = router;