const express = require('express');
const router = express.Router();
const crudController = require('../controllers/crud.controller');
const crud = crudController

    const tabla = 'Usuario'
    const idCampo= 'id_usuario'
//funciona

router.get('/artesano', async(req, res) => {
    try{
        const datos = await crud.buscarArtesano(tabla);
        res.json(datos);
    }catch (error) {
        console.error('Error al obtener los datos de los usuarios', error);
        res.status(500).json({message: 'Error al obtener datos de los usuarios', error})
    }
});



/*---------------------- ----------------*/
// Ruta: Préstamos activos funciona
router.get('/ventastotales', async (req, res) => {
    try {
        const datos = await crud.artesanosTop();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



// Ruta: Libros disponibles por categoría   funciona
router.get('/promedios', async (req, res) => {
    try {
        const datos = await crud.promedioPorProducto();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Ruta: Cantidad de préstamos por usuario    funciona
router.get('/ventasuperior', async (req, res) => {
    try {
        const datos = await crud.ventasSuperiores();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




module.exports = router;