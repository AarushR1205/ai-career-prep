const pdfParse = require("pdf-parse")
const generateInterviewReport = require("../services/aiservice")
const InterviewReportModel = require("../models/interviewReportmodel")

async function generateInterviewReportController(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: "Resume PDF is required." })
    }

    const resumeContent = await pdfParse(req.file.buffer)
    const { selfDescription, jobDescription } = req.body

    const interviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })
    const interviewReport = await InterviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    })

    res.status(201).json({
        message: "Interview Report generated successfully.",
        interviewReport
    })
}

module.exports = { generateInterviewReportController }

// Timer : 4:00:56