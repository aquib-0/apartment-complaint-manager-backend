import express from 'express';

import { protect, authorize } from '../middlewares/authMiddleware.js';
import {
    addComplaint, 
    getComplaintsByProgress, 
    getComplaintsByPriority, 
    getComplaintsByUser, 
    getAllComplaints, 
    updateComplaint
} from '../controllers/complaintController.js';

const router = express.Router();

router.post('/new', protect, addComplaint);
router.get('/all', protect, authorize('admin'), getAllComplaints);
router.get('/progress', protect, authorize('admin'), getComplaintsByProgress);
router.get('/priority', protect, authorize('admin'), getComplaintsByPriority);
router.patch('/update', protect, authorize('admin'), updateComplaint);
router.post('/user', protect, getComplaintsByUser);

export default router;