const express = require('express')
const cors = require('cors')

const mascotasRouter = require('./routes/mascotas')

const app = express()

//seteos de la app creada con express
app.use(cors())
app.use(express.json())
app.use('/mascotas', mascotasRouter)

//Levantar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log('app corriendo')
})
