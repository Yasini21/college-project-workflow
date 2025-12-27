import Project from "../models/Project.js";

// ✅ Create a new project
export const createProject = async (req, res) => {
  try {
    const existing = await Project.findOne({ studentId: req.body.studentId });
    if (existing) {
      return res.status(400).json({ message: "Project already exists" });
    }

    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get project by student ID
export const getProject = async (req, res) => {
  try {
    const project = await Project.findOne({ studentId: req.params.studentId });
    if (!project) return res.status(404).json({ message: "No project found" });
    res.json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all projects (view others' projects)
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find(); // fetch all projects
    if (!projects || projects.length === 0) {
      return res.status(404).json({ message: "No projects found" });
    }
    res.json(projects);
  } catch (error) {
    console.error("Error fetching all projects:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update project (weekly updates)
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { studentId: req.params.studentId },
      req.body,
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).json({ message: error.message });
  }
};
// ✅ Get summary stats for faculty dashboard
export const getProjectSummary = async (req, res) => {
  try {
    const total = await Project.countDocuments();
    const pending = await Project.countDocuments({ status: "Pending" });
    const approved = await Project.countDocuments({ status: "Approved" });
    const completed = await Project.countDocuments({ progress: { $gte: 100 } });

    const avgProgressData = await Project.aggregate([
      { $group: { _id: null, avg: { $avg: "$progress" } } },
    ]);
    const averageProgress = avgProgressData[0]?.avg || 0;

    res.status(200).json({ total, pending, approved, completed, averageProgress });
  } catch (error) {
    res.status(500).json({ message: "Error fetching summary", error });
  }
};
// In projectController.js
// ✅ Update both status and feedback together
export const updateProjectStatus = async (req, res) => {
  try {
    const { status, feedback } = req.body;
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      { status, feedback },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


