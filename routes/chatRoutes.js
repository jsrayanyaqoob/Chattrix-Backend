import express from "express"
import Chat from "../models/Chat.js"

const router = express.Router()

// Create New Chat

router.post("/new", async (req, res) => {

    try {

        const { userId } = req.body

        const newChat = new Chat({
            userId,
            messages: []
        })

        await newChat.save()

        res.status(201).json(newChat)

    } catch (error) {

        res.status(500).json({
            error: error.message
        })

    }

})

// Get All Chats of User

router.get("/:userId", async (req, res) => {

    try {

        const chats = await Chat.find({
            userId: req.params.userId
        }).sort({ updatedAt: -1 })

        res.json(chats)

    } catch (error) {

        res.status(500).json({
            error: error.message
        })

    }

})



router.delete("/:chatId", async (req, res) => {

    try {

        await Chat.findByIdAndDelete(req.params.chatId)

        res.json({
            message: "Chat deleted"
        })

    } catch (error) {

        res.status(500).json({
            error: error.message
        })

    }

})

router.put("/:chatId", async (req, res) => {

    try {

        const { messages } = req.body

        const firstUserMessage = messages.find(
            (msg) => msg.role === "user"
        )

        let title = "New Chat"

        if (firstUserMessage) {

            title =
                firstUserMessage.text.substring(0, 30) + "..."

        }

        const updatedChat = await Chat.findByIdAndUpdate(

            req.params.chatId,

            {
                messages,
                title,
            },

            {
                new: true,
            }

        )

        res.json(updatedChat)

    } catch (error) {

        res.status(500).json({
            error: error.message,
        })

    }

})

export default router