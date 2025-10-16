const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registerController(req,res) {
    const {username,password} = req.body

    const existingUser = await userModel.findOne({
        username
    }) 
    if(existingUser){
        return res.status(409).json({
            message:"user already exists"
        })
    }

    const user =await userModel.create({
        username,
        password: await bcrypt.hash(password,10),
    })

    const token =jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    
    res.cookie("token",token)
    res.status(201).json({
        user,
        message:"user succes created"
    })
    
}

async function loginController(req,res) {
    const {username,password} = req.body
    
    const user = await userModel.findOne({
        username
    })

    if(!user){
        return res.status(400).json({
            message:"user not found"
        })
    }
    //const isPasswordValid = user.password === password;
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"invalid password"
        })
    }

    const token =jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    
    res.cookie("token",token)

    res.status(200).json({
        user,
        message:"login succes"
    })
    
}

module.exports = {
    registerController,
    loginController
}