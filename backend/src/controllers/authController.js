import bcrypt from 'bcryptjs';
import User from '../models/userModel.js'
import generateToken from '../utils/generateToken.js';

export const registerUser = async(req,res)=>{
    try{
        const {name, email, password} = req.body;
        if(!name || !email || !password){
            console.log('All fields are required to register');
            return res.status(400).json({message:"All fields are required to register"})
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            console.log("User with the email already exists")
            return res.status(400).json({message:"User with the email already exists"})
        }
        //hashing password
        const hashedPassword = await bcrypt.hash(password,10);
        //saving user
        const user = await User.create({
            name,
            email,
            password:hashedPassword,
        });
        //gen token
        const token = generateToken({
            id:user._id,
            role:user.role,
     })
     console.log(`User registered successfully, id: ${user._id}, name:${user.name}, email:${user.email}, role:${user.role} `)
     console.log('token: ',token)
     return res.status(200).json({
        success: true,
        message:"User registered successfully",
        token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
        }
    })
    }catch(error){
        console.log("Server error while registering user ",error);
        return res.json(500).json({message:"Server error while registering user"})
    }
}

export const loginUser = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            console.log("Both Email and password are required for login")
            return res.status(400).json({message:"Email and password are required"})
        }
        const user = await User.findOne({email});
        if(!user){
            console.log("user not found with the email")
            return res.status(404).json({message:"User not found with the email"})
        }
        const isMatch = await bcrypt.compare(
            password, user.password
        )
        if(!isMatch){
            console.log("Wrong password");
            return res.status(401).json({message:"Invalid credentials"})
        }
        const token = generateToken({
            id:user._id,
            role:user.role,
        })
        console.log(`login successful, id:${user._id},name:${user.name}, role:${user.role}` );
        console.log('token: ',token)
        return res.status(200).json({
            success: true,
            message:"Login successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
            }
        })

    }catch(err){
        console.log("Server error while login",err);
        return res.status(500).json({message:"Some error while login"})
    }
}

export const getProfile = async(req,res)=>{
    res.status(200).json({user: req.user})
}


export const adminOnly = async(req,res)=>{
    try{
        res.status(200).json({
            message:"Admin access granted",
            user:req.user,
        })
    }catch(error){
        console.log("Admin access denined",error.message)
        return res.status(500).json({message:error.message})
    }
}