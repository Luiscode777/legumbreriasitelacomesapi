const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path'); // esta funciona con la línea 14
const { error } = require('console');
const datos = express();
const PORT = 5656;

// Middleware
datos.use(cors());
datos.use(express.json());
datos.use(express.urlencoded({ extended: true }));

// Rutas
datos.get('/admin/productos/mostrartodo', (req, res) => {
    const filePath = path.join(__dirname, 'bd.json');
    fs.readFile(filePath, 'utf8', (err, data) => { // Usamos fs.readFile (asincrónico)
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
        }
        
        try {
            const jsonData = JSON.parse(data); // Aquí hacemos el parse
            res.json(jsonData);
        } catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
    });
});

datos.get('/admin/productos/mostrartodo', (req, res) => {
    res.send('Bienvenido a la API de legumbrería, si te la comes');
});

datos.post('/admin/productos/crear', (req, res) => {  // Cambia aquí
    const nuevoProducto = req.body;
    const filePath = path.join(__dirname, 'bd.json');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
        }
        try {
            const jsonData = JSON.parse(data);
            jsonData.push(nuevoProducto);
            fs.writeFile(filePath, JSON.stringify(jsonData, null, 3), (writeErr) => {
                if (writeErr) {
                    console.error('Error al escribir en el archivo:', writeErr);
                    return res.status(500).json({ error: 'Error al escribir en el archivo' });
                }
                res.status(201).json({ message: 'Producto creado exitosamente' });
            });
        } catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
    });
});



datos.get('/admin/productos/:nombres', (req, res) => {
    const nombreProducto = req.params.nombres.replace.
    toLowercase();
    const filePath = path.join(__dirname, 'bd.json');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
        }
        try {
            const jsonData = JSON.parse(data);
            const producto = jsonData.find(item => item.descripcion.toLowercase()===nombreProducto);
            if (producto){
                res.json(producto);
            }else {
                res.status(404).json({ message: 'Producto no encontrado'})
            }
        }catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
}); });



datos.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});