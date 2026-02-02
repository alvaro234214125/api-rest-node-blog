const validator = require("validator")

const validation = (parametros) => {

    let title_validator = !validator.isEmpty(parametros.title || "") && validator.isLength(parametros.title, {min: 5, max: 100})
    let content_validator = !validator.isEmpty(parametros.content || "")

    if(!title_validator || !content_validator){
        throw new Error("No se ha validado la informacion")
    }
}

module.exports = {
    validation
}