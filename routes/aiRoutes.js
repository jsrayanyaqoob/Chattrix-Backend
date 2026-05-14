import express from "express"
import { GoogleGenerativeAI } from "@google/generative-ai"
import dotenv from "dotenv"
dotenv.config()

const router = express.Router()
console.log(process.env.GEMINI_API_KEY)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

router.post("/", async (req, res) => {

    try {

        const { message } = req.body

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite",
        })

        const result = await model.generateContent(message)

        const response = result.response.text()

        res.json({
            reply: response,
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            error: error.message,
        })

    }

})

export default router