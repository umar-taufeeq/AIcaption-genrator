const express = require("express")
const authMiddleware = require("../middlewares/auth.middlewares")
const router =express.Router()
const multer = require("multer")
const { createPostController } = require("../controllers/post.controller")


const upload = multer({storage:multer.memoryStorage()})

router.post('/',
    authMiddleware, 
    upload.single("image"),
    createPostController
)

module.exports =router;