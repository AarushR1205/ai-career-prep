const pdfParse = require("pdf-parse")
const { generateInterviewReport } = require("../services/aiservice")
const interviewReportModel = require("../models/interviewReportmodel")

async function generateInterviewReportController(req, res) {
    const { selfDescription, jobDescription } = req.body ?? {}
    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
        return res.status(400).json({ message: "Job description is required." })
    }

    if (!req.file && (typeof selfDescription !== "string" || !selfDescription.trim())) {
        return res.status(400).json({ message: "A resume PDF or self-description is required." })
    }

    const resumeContent = req.file ? await pdfParse(req.file.buffer) : { text: "" }

    const interviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })
    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        title: req.body.title,
        ...interviewReportByAi
    })

    res.status(201).json({
        message: "Interview Report generated successfully.",
        interviewReport
    })
}

async function getInterviewReportByIdController(req,res) {
    const {interviewId} = req.params
    const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id})

    if (!interviewReport){
        return res.status(404).json({
            message: "Interview Report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}

async function getAllInterviewReportsController(req,res) {
    const interviewReports = await interviewReportModel.find({user: req.user.id}).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


module.exports = {
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController
}
