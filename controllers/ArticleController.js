const Article = require("../models/Article")
const {validation} = require("../helpers/validation")
const fs = require("fs")
const path = require("path")

const test = (req, res) => {
    return res.status(200).json({
        mensaje: "Accion de prueba"
    })
}

const curso = (req, res) => {
    console.log("Se ha ejecutado el endpoint probando")
    return res.status(200).json([
        {curso: "Master React", autor: "Victor Robles", duracionhrs: 40},
        {curso: "Master Java", autor: "No me acuerdo", duracionhrs: 157}
    ])
}

const create = async(req, res) => {
    //recoger parametros
    let parametros = req.body
    //validar datos
    try{
        validation(parametros)
    }catch(error){
        return res.status(400).json({
            type: "error",
            mensaje : "No se ha podido crear el articulo"
        })
    }

    try{
        // crear y guardar artículo
        const article = new Article(parametros);
        const savedArticle = await article.save();

        // devolver respuesta
        return res.status(200).json({
            status: "success",
            article: savedArticle,
            mensaje: "Artículo creado correctamente"
        });
    }catch(error){
        return res.status(500).json({
            status: "error",
            mensaje: "Error al guardar el artículo"
        });
    }    
   
}

const getArticles = async(req, res) => {

    try{
        let query = Article.find({}).sort({date: -1})
        
        if(req.params.last){
            query.limit(3)
        }        

        let articles = await query
        
        if(!articles || articles.length === 0){
            return res.status(500).json({
                status: "error",
                mensaje: "No se ha encontrado articulos"
            })
        }

        return res.status(200).json({
                status: "success",
                parametro: req.params.last,
                articles
            })
    }catch(error){
        return res.status(500).json({
            status: "error",
            mensaje: "Ha ocurrido un error"
        })
    }
}

const one = async(req, res) => {

    try{
        let id = req.params.id

        const article = await Article.findById(id)
        
        if(article === null){
            return res.status(500).json({
                status: "error",
                mensaje:"No se ha encontrado el id"
            })
        }

        return res.status(200).json({
            status: "success",
            article
        })
    }catch(error){
        return res.status(500).json({
            status: "error",
            mensaje:"Ha ocurrido un error"
        })
    }
    
}

const deleteOne = async(req, res) => {
    try{
        let id = req.params.id

        const deleteArticle = await Article.findOneAndDelete({_id: id})

        if(!deleteArticle){
            return res.status(500).json({
                status: "error",
                mensaje: "Error al borrar el articulo"
            })
        }

        return res.status(200).json({
            status: "success",
            mensaje: "Eliminado correctamente!",
            deleteArticle
        })

    }catch(error){
        return res.status(500).json({
            status: "error",
            mensaje: "Ha ocurrido un error"
        })
    }
}

const updateArticle = async(req, res) => {
    try{
        let id = req.params.id

        let parametros = req.body

        try{
            validation(parametros)
        }catch(error){
            return res.status(400).json({
                type: "error",
                mensaje : "Ha ocurrido un error"
            })
        }

        const updateArticle = await Article.findOneAndUpdate({_id: id}, parametros)

        if(!updateArticle){
            return res.status(500).json({
                status: "error",
                mensaje: "No se ha encontrado el articulo"
            })
        }

        return res.status(200).json({
            status: "success",
            mensaje: "Articulo actualizado correctamente!",
            updateArticle
        })
    }catch(error){
        return res.status(500).json({
            status: "error",
            mensaje: "Ha ocurrido un error"
        })
    }
}

const upload = async(req, res) => {

    //config multer

    //recoger el fichero de imagen subido
    if(!req.file && !req.files){
        return res.status(400).json({
            status: "error",
            mensaje:"Peticion invalida, sube una imagen"
        })
    }
    //nombre del archivo
    let filename = req.file.originalname
    //extension del archivo
    let splitFilename = filename.split(".")
    let extension = splitFilename[1]
    //comprobar extension correcta
    if(extension != "png" && extension != "jpg" &&
        extension != "jpeg" && extension != "gif"){
            fs.unlink(req.file.path, (error) => {
                return res.status(400).json({
                    status: "error",
                    mensaje:"Ha ocurrido un error subiendo la imagen"
                })
            })
    }else{
        //si todo va bien, actualizar archivo
        let id = req.params.id

        const updateArticle = await Article.findOneAndUpdate({_id: id}, {image: req.file.filename})

        if(!updateArticle){
            return res.status(500).json({
                status: "error",
                mensaje: "No se ha encontrado el articulo"
            })
        }

        //devolver una respuesta
        return res.status(200).json({
            status: "success",
            mensaje: "Imagen actualizada correctamente!",
            updateArticle,
            splitFilename,
            file: req.file
        })
    }
}

const uploadimage = (req, res) => {
    let fichero = req.params.fichero
    let route_fichero = './imgs/articles/' + fichero

    fs.stat(route_fichero, (error, exist) => {
        if(exist){
            return res.sendFile(path.resolve(route_fichero))
        }else{
            return res.status(400).json({
                status: "error",
                mensaje: "La imagen no existe"
            })
        }
    })
}

const searcher = async(req, res) => {
    try{
        //sacar el string de busqueda
        let searcher = req.params.searching
        //find or en bd
        let findArticles = await Article.find({"$or": [
            {"title": {"$regex": searcher, "$options": "i"}},
            {"content": {"$regex": searcher, "$options": "i"}},
        ]}).sort({date: -1})

        if(!findArticles || findArticles.length === 0){
            return res.status(400).json({
                status: "error",
                mensaje: "No se ha encontrado articulos"
            })
        }

        return res.status(200).json({
            status: "success",
            article: findArticles
        })
    }catch(error){
        return res.status(400).json({
            status: "error",
            mensaje: "Ha ocurrido un error"
        })
    }
}

module.exports = {
    test,
    curso,
    create,
    getArticles,
    one,
    deleteOne,
    updateArticle,
    upload,
    uploadimage,
    searcher
}