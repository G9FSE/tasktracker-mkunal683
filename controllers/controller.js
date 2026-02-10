import {Task} from "../model/model.js";

export const addTask=(req,res)=>{
    const task=req.body;
    try{
        Task.create(task);
        res.send('Task added successfully');
    }catch(err){
        res.status(500).send('Error adding task');
    }
}

export const getAllTasks = async(req,res)=>{
    try{
        const filter = req.query.status ? {status:req.query.status}:{};

        const tasks = await Task.find(filter);

        res.json(tasks);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}


export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTask = req.body;

        const task = await Task.findByIdAndUpdate(
            id,
            updatedTask,
            { new: true }
        );

        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const deleteTask=(req,res)=>{    
    const {id}=req.params;
    try{
        taskSchema.findByIdAndDelete(id).then((task)=>{
            if(!task){
                return res.status(404).send('Task not found');
            }

            res.send('Task deleted successfully');
        }
        )
    }
    catch(err){
        res.status(500).send('Error deleting task');
    }
}

export const getTasksByStatus = async (req,res)=>{
    try{
        const { status } = req.params;

        const tasks = await Task.find({ status });

        res.status(200).json(tasks);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}

export const updateTaskStatus = async (req,res)=>{
    try{
        const { id } = req.params;
        const { status } = req.body;

        const task = await Task.findByIdAndUpdate(
            id,
            { status },
            { new:true }
        );

        res.status(200).json(task);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}

