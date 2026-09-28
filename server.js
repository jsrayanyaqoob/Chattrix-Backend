import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
import chatRoutes from "./routes/chatRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import aiRoutes from "./routes/aiRoutes.js"


const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes)
app.use("/api/chats", chatRoutes)
app.use("/api/chat", aiRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected")
})
.catch((err) => {
    console.log(err)
})

// Vercel's serverless runtime imports `app` directly and handles requests
// itself, so only start listening on a port for local development.
if (!process.env.VERCEL) {
    app.listen(3000, () => {
        console.log("Server Running on Port 3000")
    })
}

export default app