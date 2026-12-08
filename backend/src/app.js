const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require("cors")

const app = express()
const frontendOrigin = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "")

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: frontendOrigin,
    credentials: true
}))

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' })
})

const authRouter = require('./routes/authroutes')
const interviewRouter = require("./routes/interviewroutes")

app.use('/api/auth', authRouter)
app.use('/api/interview', interviewRouter)

module.exports = app
