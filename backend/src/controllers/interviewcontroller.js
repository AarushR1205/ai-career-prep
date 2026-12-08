const pdfParse = require("pdf-parse")
const { generateInterviewReport } = require("../services/aiservice")
const interviewReportModel = require("../models/interviewReportmodel")

async function generateInterviewReportController(req, res) {
    const { selfDescription, jobDescription } = req.body
    const profileDescription = typeof selfDescription === "string" ? selfDescription.trim() : ""

    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
        return res.status(400).json({
            message: "Please provide a job description."
        })
    }

    if (!req.file && !profileDescription) {
        return res.status(400).json({
            message: "Upload a resume or provide a self-description."
        })
    }

    let resume = ""
    if (req.file) {
        try {
            const resumeContent = await pdfParse(req.file.buffer)
            resume = resumeContent.text.trim()
        } catch {
            return res.status(400).json({
                message: "The uploaded file could not be read. Please upload a valid PDF."
            })
        }
    }

    if (!resume && !profileDescription) {
        return res.status(400).json({
            message: "No text could be extracted from the resume. Provide a self-description or upload a text-based PDF."
        })
    }

    const interViewReportByAi = await generateInterviewReport({
        resume,
        selfDescription: profileDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume,
        selfDescription: profileDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })
}

async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }
    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController }