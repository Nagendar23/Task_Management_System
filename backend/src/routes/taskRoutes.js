import express from 'express'
import { createTask, getTasks, getTaskById, updateTask, deleteTask } from '../controllers/taskController.js';

import { protect } from '../middleware/authMiddleware.js';

const taskRoutes = express.Router();

taskRoutes.post('/',protect, createTask);

taskRoutes.get('/',protect, getTasks);

taskRoutes.get('/:id',protect, getTaskById);

taskRoutes.put('/:id',protect, updateTask);

taskRoutes.delete('/:id',protect, deleteTask);

export default taskRoutes;
