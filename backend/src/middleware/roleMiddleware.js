export const authorize = (...roles)=>{
    return(req,res,next)=>{
        if(!req.user){
            console.log("user not authenticated")
            return res.status(401).json({message:"User not authenticated"});
        }
        if(!roles.includes(req.user.role)){
            console.log("You are not authorzied to access this resource");
            return res.status(403).json({message:"You are not authorized to access this resource"})
        }
        next();
    }
}