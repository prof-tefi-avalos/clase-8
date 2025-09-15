const express = require('express'); // importación de express
const router = express.Router() // acceso a la herramienta router dentro de express

const controladores = require('../controllers/mascotasController') // importación de los controladores

router.get('/', controladores.getAll) //traernos todos los datos
router.get('/:id', controladores.getById) // traernos un elemento específico por id
router.post('/', controladores.create)// crear un nuevo elemento
router.put('/:id', controladores.update)// actualizar un elemento
router.delete('/:id', controladores.remove)// borrar elemento

//exportación de módulo
module.exports = router;