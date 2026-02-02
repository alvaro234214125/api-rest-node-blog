const express = require("express")
const multer = require("multer")
const articleController = require("../controllers/ArticleController")

const router = express.Router()

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        return cb(null, './imgs/articles')
    },
    filename: function(req, file, cb) {
        return cb(null, "article"+ Date.now() + file.originalname)
    }
})

const uploads = multer({storage: storage})

router.get("/proof-route", articleController.test)
router.get("/course-route", articleController.curso)

router.post("/create", articleController.create)

router.get("/articles", articleController.getArticles)
router.get("/articles/:id", articleController.one)

router.delete("/articles/:id", articleController.deleteOne)
router.put("/articles/:id", articleController.updateArticle)

router.post("/upload-image/:id", [uploads.single("file")], articleController.upload)
router.get("/image/:fichero", articleController.uploadimage)

router.get("/search/:searching", articleController.searcher)

module.exports = router