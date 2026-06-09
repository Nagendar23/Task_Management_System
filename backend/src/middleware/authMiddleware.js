import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

export const protect = async(req,res,next)=>{
    try{
        let token;
        if(
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ){
            token = req.headers.authorization.split(" ")[1];
        }
        if(!token){
            console.log("Token missing, not authorized")
            return res.status(401).json({message:"Not authorized missing token"})
        }
        const decoded = jwt.verify(
            token, 
            process.env.JWT_SECRET
        );
        req.user = await User.findById(decoded.id).select("-password");
        next();
    }catch(error){
        console.log('invalid token ', error);
        return res.status(401).json({message:"Invalid token"})
    }
}