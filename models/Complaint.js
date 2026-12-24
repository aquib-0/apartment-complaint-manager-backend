import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({
    ticketHeader: {type: String, required: [true, 'ticket header is required']},
    description: {type: String},
    category: {type: String, enum: ["Electrical", "Plumbing", "AC", "Heat", "Kitchen", "Appliance", "Other"], message: "{VALUE} is not category"},
    createdAt: {type: String, default: () => new Date().toISOString().split('T')[0]}, //"2026-12-20"
    priority: {type: String, enum: ["Low", "Medium", "High", ""], message: "{VALUE} is not a priority", default: ""},
    progress: {type: String, enum: ["Pending", "In progress", "Resolved"], message: "{VALUE} is not a progress", default: "Pending"},
    submittedBy: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: [true, 'User reference is required']},
});

const Complaint = mongoose.model('Complaint', ComplaintSchema);
export default Complaint;