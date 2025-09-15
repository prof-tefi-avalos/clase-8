// declaramos un array hardcodeado
let mascotas = [{id: 1, nombre: "Ipa", tipo: "gato"}, {id: 2, nombre: "Pitufo", tipo: "perro"}]

// creamos una función que trae todos los elementos del array
const getAll = (req, res) => {
    res.json(mascotas) // enviar el array completo en formato json
}

// creamos una función que trae un animal específico
const getById = (req, res) => {
    const id = Number(req.params.id) // tomamos el id y lo convertimos a tipo número

    const mascota = mascotas.find(m => m.id === id )

    // devolver error si no hay mascotas
    if(!mascota) {
        return res.status(404).json({message: "Mascota no encontrada"})
    }

    // devolver la respuesta del find: la mascota seleccionada por id
    res.json(mascota)
}

// creación de un nueva mascota
const create = (req, res) => {
    // traemos del front (o postman) la info que nos envían y 
    // sacamos de ahí el nombre y tipo, que es lo que necesitamos para crear la nueva mascota
    const { nombre, tipo } = req.body;
    
    const id = mascotas.length ? Math.max(...mascotas.map(m => m.id)) + 1 : 1 // creación de id único

    const nueva = { id, nombre, tipo } // creo una nueva mascota con los datos

    mascotas.push(nueva) // agrego la mascota al array

    res.status(201).json(nueva) // devuelve mascota con estado 201
}

//actualizar algun dato de la mascota
const update = (req, res) => {
    const id = Number(req.params.id) // tomamos el id y lo convertimos a tipo número

    const { nombre, tipo } = req.body 

    const mascota = mascotas.find(m => m.id === id )

    if(!mascota) {
        return res.status(404).json({message: "Mascota no encontrada"});
    }

    // si existe nombre llegado desde el request, sobreescribimos el existente por el nuevo
    if(nombre){
        return mascota.nombre = nombre
    }
    // si existe tipo llegado desde el request, sobreescribimos el existente por el nuevo
    if(tipo){
        return moscota.tipo = tipo
    }

    res.json(mascota) // devolvemos la mascota actualizada
}

//eliminar mascota
const remove = (req, res) => {
    const id = Number(req.params.id) // tomamos el id y lo convertimos a tipo número

    const index = mascotas.findIndex(m => m.id === id)

    if(index === -1) {
        return res.status(404).json({message: "Mascota no encontrada"})
    }

    mascotas.splice(index, 1)

    res.json({message: "Mascota eliminada"})
}

module.exports = { getAll, getById, create, update, remove } // exportar los controladores