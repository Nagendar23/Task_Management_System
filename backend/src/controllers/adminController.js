import User from '../models/userModel.js';
import Task from '../models/taskModel.js';

export const getAllUsers = async(req,res)=>{
    try{
        const users = await User.find().select("-password");
        console.log('list of all users: ',users)
        return res.status(200).json({
            success: true,
            count:users.length,
            users,
        })
        
    }catch(err){
        console.log('error while fetching users',err.message);
        return res.status(500).json({message:err.message});
    }
}

export const getAllTasks= async(req,res)=>{
    try{
        const tasks = await Task.find()
        .populate("createdBy", "name email");
        console.log('all tasks list: ',tasks)
        return res.status(200).json({
            success: true,
            count:tasks.length,
            tasks,
        })
    }catch(err){
        console.log("some error while fetching all the tasks",err.message);
        return res.status(500).json({message:err.message});
    }
}