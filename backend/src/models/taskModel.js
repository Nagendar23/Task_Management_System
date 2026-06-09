import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            trim:true
        },
        description:{
            type:String,
            trim:true,
        },
        status:{
            type:String,
            enum:['pending','in-progress','completed'],
            default:'pending',
        },
        priority:{
            type:String,
            enum:['low','medium','high'],
            default:'medium',
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        }
    },
    {
        timestamps:true,
    }
);
taskSchema.index({
  createdBy: 1,
  status: 1,
});

const Task = mongoose.model('Task',taskSchema);

export default Task;