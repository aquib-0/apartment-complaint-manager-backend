import Complaint from "../models/Complaint.js";

const addComplaint = async(req, res)=>{
    try{
        const {ticketHeader, description, category} = req.body;
        const user = req.user;
        const submittedBy = user._id;
        const complaint = await Complaint.create({ticketHeader, description, category, submittedBy});
        res.status(200).json({complaint});
    } catch(error)
    {
        console.log("Error:", error.message);
        res.status(400).json({message: error.message})
    }
};

const getComplaintsByProgress = async(req, res)=>{
    try{
        const progress = req.body;
        let complaints = [];
        complaints = await Complaint.find({progress: progress});
        res.status(200).json({
         complaints
        });
    } catch(error) {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

const getComplaintsByPriority = async(req, res)=>{
    try{
        const priority = req.body;
        let complaints = [];
        complaints = await Complaint.find({priority: priority});
        res.status(200).json({
         complaints
        });
    } catch(error)
    {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

const getComplaintsByUser = async(req, res)=>{
    try{
        const {submittedBy} = req.body;
        let complaints = [];
        complaints = await Complaint.find({submittedBy: submittedBy});
        // console.log(complaints);
        res.status(200).json({
            complaints
        });
    } catch(error)
    {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

const getAllComplaints = async(req, res)=>{
    try{
        let complaints = [];
        complaints = await Complaint.find();
        res.status(200).json({
         complaints
        });
    } catch(error)
    {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

const updateComplaintProgress = async(req, res)=>{
    try{
        const {progress, complaintId} = req.body;
        const complaint = await Complaint.findById(complaintId);
        if(!complaint)
        {
            res.status(404).json({message: 'Complaint not found in database'});
        }
        complaint.progress = progress;
        await complaint.save();
        res.status(200).json({
            complaint: complaint
        });
    } catch(error)
    {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

const updateComplaintPriority = async(req, res)=>{
    try{
        const {priority, complaintId} = req.body;
        const complaint = await Complaint.findById(complaintId);
        if(!complaint)
        {
            res.status(404).json({message: 'Complaint not found in database'});
        }
        complaint.priority = priority;
        await complaint.save();
        res.status(200).json({
            complaint: complaint
        });
    } catch(error)
    {
        console.log("Error: ", error.message);
        res.status(400).json({message: error.message});
    }
};

export {addComplaint, getComplaintsByProgress, getComplaintsByPriority, getComplaintsByUser, getAllComplaints, updateComplaintProgress, updateComplaintPriority}