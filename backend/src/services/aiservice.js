const { GoogleGenAI} = require('@google/genai')
const { z } = require('zod')
const { zodToJsonSchema } = require('zod-to-json-schema')

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's resume matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question that can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    }).describe("A technical question that can be asked in the interview")),
    
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question that can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    }).describe("Behavioral questions that can be asked in the interview along with their intention")),

    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate is lacking"),
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap"),
    }).describe("List of skill gaps in the candidate's profile along with their severity")),

    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan"),
        focus: z.string().describe("The main focus of this day in the preparation plan"),
        tasks: z.array(z.string()).describe("List of tasks to be completed on this day in the preparation plan"),
    }).describe("A day-wise preparation plan for the candidate to follow in order to improve their skills and prepare for the interview")),

})

async function generateInterviewReport({ resume, jobDescription, selfDescription }) {
    const prompt = `
    Generate an interview report for a candidate with the following details:
    Resume: ${resume},
    Self Description: ${selfDescription},
    Job Description: ${jobDescription}`
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseJsonSchema: zodToJsonSchema(interviewReportSchema)
        }
    })

    return JSON.parse(response.text)
}

module.exports = generateInterviewReport
