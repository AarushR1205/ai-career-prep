require('dotenv').config()
const app = require('./src/app')
const connecttoDB = require('./src/config/db')

const port = Number(process.env.PORT) || 3000

async function startServer() {
    await connecttoDB()
    app.listen(port, '0.0.0.0', () => {
        console.log(`Server is running on port ${port}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error)
    process.exit(1)
})
