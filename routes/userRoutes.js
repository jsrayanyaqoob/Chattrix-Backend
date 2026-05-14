import express from "express"
import User from "../models/User.js"

const router = express.Router()

router.post("/register", async (req, res) => {

    try {

        const { uid, fullName, email } = req.body

        const existingUser = await User.findOne({ email })

        if(existingUser){
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const newUser = new User({
            uid,
            fullName,
            email
        })

        await newUser.save()

        res.status(201).json({
            message: "User Saved Successfully"
        })

    } catch (error) {

        res.status(500).json({
            error: error.message
        })

    }

})

export default router