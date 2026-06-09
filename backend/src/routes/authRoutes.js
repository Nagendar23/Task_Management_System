import express from 'express';
import { registerUser, loginUser, getProfile, adminOnly } from '../controllers/authController.js';

import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/register',registerUser);

router.post('/login',loginUser);

router.get("/profile",protect, getProfile)

router.get('/admin', protect, authorize("admin"), adminOnly  )

export default router;