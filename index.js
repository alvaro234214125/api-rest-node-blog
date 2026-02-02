const {connection} = require("./database/connection")
const express = require("express")
const cors = require("cors")

console.log("App de node arrancada")

connection()

const app = express()
const port = 3900;

//config cors

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended: true}))

//rutas reales
const router_article = require("./routes/ArticlesRoute")

app.use("/api", router_article)

//rutas
app.get("/probando", (req, res) => {
    console.log("Se ha ejecutado el endpoint probando")
    return res.status(200).json([
        {curso: "Master React", autor: "Victor Robles", duracionhrs: 40},
        {curso: "Master Java", autor: "No me acuerdo", duracionhrs: 157}
    ])
})

app.get("/", (req, res) => {
    return res.status(200).send("<h1> Empezando a crear una API con NodeJS </h1>")
})

//crear servidor y escuchar peticiones http
app.listen(port, () => {
    console.log("Servidor corriendo en puerto: " + port)
})
