import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    uid: String,
    fullName: String,
    email: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const User = mongoose.model("users", userSchema)

export default User