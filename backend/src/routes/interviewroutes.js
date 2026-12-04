const express = require("express")
const authMiddleware = require("../middlewares/authmiddleware")
const interviewController = require("../controllers/interviewcontroller")
const upload = require("../middlewares/filemiddleware")

const interviewRouter = express.Router()

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController)

module.exports = interviewRouter
