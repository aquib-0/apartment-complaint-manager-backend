import express from 'express';

import { protect, authorize } from '../middlewares/authMiddleware.js';
import {
    addComplaint, 
    getComplaintsByProgress, 
    getComplaintsByPriority, 
    getComplaintsByUser, 
    getAllComplaints, 
    updateComplaintProgress, 
    updateComplaintPriority
} from '../controllers/complaintController.js';

const router = express.Router();

router.post('/new', protect, addComplaint);
router.get('/all', protect, authorize('admin'), getAllComplaints);
router.get('/progress', protect, authorize('admin'), getComplaintsByProgress);
router.patch('/progress', protect, authorize('admin'), updateComplaintProgress);
router.get('/priority', protect, authorize('admin'), getComplaintsByPriority);
router.patch('/priority', protect, authorize('admin'), updateComplaintPriority);
router.post('/user', protect, getComplaintsByUser);

export default router;