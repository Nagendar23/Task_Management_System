import Task from "../models/taskModel.js";

export const createTask = async(req,res)=>{
    try{
        const {title, description, status, priority} = req.body;
        const task = await Task.create({
            title,
            description,
            status,
            priority,
            createdBy:req.user._id,
        })
        console.log("Task created successfully, ",task)
        return res.status(200).json({
            success: true,
            message:"task created successfully",
            task
        })
    }catch(error){
        console.log("Some error while creating task ",error.message);
        return res.status(500).json({message:"Error while creating task "})
    }
}


export const getTasks = async(req,res)=>{
    try{
        const tasks = await Task.find({createdBy:req.user._id }).sort({createdAt:-1});
        console.log(tasks);
        return res.status(200).json({
            success: true,
            count:tasks.length,
            tasks,
        })
    }catch(error){
        console.log("Server error  while fetching tasks ", error.message);
        return res.status(500).json({message:error.message})
    }
} 

//get single task by id
export const getTaskById = async(req,res)=>{
    try{
        const taskId = req.params.id;
        const task = await Task.findById(taskId);
        if(!task){
            console.log("Task not found");
            return res.status(404).json({message:"Task not found"})
        }
        //check the ownership
        if(task.createdBy.toString() !== req.user._id.toString()){
            console.log("Not authorized to view this task");
            return res.status(403).json({message:"Access Denied"})
        }
        console.log(task)
        return res.status(200).json({
            success: true,
            task
        })
    }catch(err){
        console.log('Some error while fetching the task',err.message);
        return res.status(500).json({message:err.message})
    }
} 

//update task
export const updateTask = async(req,res)=>{
    try{
        const taskId = req.params.id;
        const task = await Task.findById(taskId);
        if(!task){
            console.log("Task not found");
            return res.status(404).json({message:"Task not found"})
        }
        if(task.createdBy.toString() !== req.user._id.toString()){
            console.log("Access denied for updating task")
            return res.status(403).json({message:"Access denied"})
        }
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true,
            }
        )
        console.log("task updatedd successfully",updateTask)
            return res.status(200).json({
                success: true,
                message:"Task updated successfully",
                task:updatedTask
            })
        
    }catch(err){
        console.log("Some error while updating task",err.message)
        return res.status(500).json({message:err.message})
    }
}

export const deleteTask = async(req,res)=>{
    try{
        const taskId = req.params.id;
        const task = await Task.findById(taskId);
        if(!task){
            console.log("Task not found");
            return res.status(404).json({message:"Task not found"})
        }
        if(task.createdBy.toString() !== req.user._id.toString()){
            console.log("No access to this task")
            return res.status(403).json({message:"Access denied"})
        }
        await task.deleteOne();
        console.log('task deleted successfully',task)
        return res.status(200).json({
            success: true,
            message:"task deleted successfully"
        });
    }catch(err){

    }
} 