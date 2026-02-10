import { Router } from "express";
import { addTask, updateTask, getAllTasks, deleteTask,getTasksByStatus,updateTaskStatus } from "../controllers/controller.js";

const router = Router();

router.get('/allTasks', getAllTasks);
router.post('/add', addTask);
router.put('/update/:id', updateTask);
router.delete('/delete/:id', deleteTask);
router.get('/status/:status',getTasksByStatus)
router.patch('/status/:id',updateTaskStatus)

export default router;
