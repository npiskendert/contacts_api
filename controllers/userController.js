const asyncHandler = require("express-async-handler");
const User = require('../models/userModels');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const registerUser = asyncHandler (async  (req,res)  => {
    const {username, email, password} = req.body;
    if(!username || !email || !password){
        res.status(400);
        throw new Error ('All fields must fill')
    }
    const userAvailable = await User.findOne({email});
    if(userAvailable){
        res.status(400);
        throw new Error ('The email is already registered');
    }

    const hashedPassword = await bcrypt.hash(password,10);
    const user = await User.create ({
        username,
        email,   
        password: hashedPassword
    })
    console.log(`User created ${user}`)
    if(user){
     res.status(201).json(user)   
    }else {
        res.status(400);
        throw new Error ('User data is invalid')
    }
    
});

const loginUser = asyncHandler (async  (req,res) => {
    const {email, password} = req.body;
    if(!email || !password){
        res.status(400);
        throw new Error ('All fields are mandatory!')
    }
    const user = await User.findOne({email});
    //compare pasword to hashed one
    if(user && bcrypt.compare(password,user.password)){
        const accessToken = jwt.sign(
            {user:{
                username:user.username,
                email : user.email,
                id : user.id
            },
        },process.env.ACCESS_TOKEN_SECRET,
        {expiresIn: '15m'})

        res.json({accessToken})
    }else{
        res.status(401);
        throw new Error ('Email or password is not valid')
    }


    res.json({message: 'Login Page'})
});

const currentUser = asyncHandler (async  (req,res) => {
    res.json(req.user)
});

module.exports = {registerUser,loginUser,currentUser}