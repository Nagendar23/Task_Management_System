import express from 'express';
import { getAllTasks, getAllUsers } from "../controllers/adminController.js";
import {protect} from '../middleware/authMiddleware.js';
import { authorize } from "../middleware/roleMiddleware.js";

const adminRoutes = express.Router();

adminRoutes.get('/users',protect, authorize('admin'), getAllUsers);

adminRoutes.get('/tasks',protect, authorize('admin'), getAllTasks);

export default adminRoutes;