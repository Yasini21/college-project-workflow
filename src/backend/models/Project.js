import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  studentId: String,
  projectName: String,
  teamSize: Number,
  teamMembers: Array,
  progress: { type: Number, default: 0 },
  status: { type: String, default: "Pending" },
  updates: [
    {
      date: String,
      text: String,
      feedback: String
    }
  ]
});

export default mongoose.model("Project", projectSchema);
