import mongoose from "mongoose"

const chatSchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    title: {
        type: String,
        default: "New Chat"
    },

    messages: [
        {
            role: String,
            text: String
        }
    ]

}, { timestamps: true })

const Chat = mongoose.model("Chat", chatSchema)

export default Chat