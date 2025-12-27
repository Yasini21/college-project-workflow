import express from "express";
import Project from "../models/Project.js";
import {
  createProject,
  getProject,
  getAllProjects,
  updateProject,
  updateProjectStatus,
  getProjectSummary,
} from "../controllers/projectController.js";

const router = express.Router();

// ✅ Update project status
router.put("/status/:id", updateProjectStatus);

// ✅ Faculty feedback for specific student update
router.post("/feedback/:studentId/:updateIndex", async (req, res) => {
  try {
    const { feedback } = req.body;
    const { studentId, updateIndex } = req.params;

    const project = await Project.findOne({ studentId });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const index = parseInt(updateIndex);
    if (!project.updates[index]) {
      return res.status(404).json({ message: "Update not found" });
    }

    // ✅ Save feedback into the correct update
    project.updates[index].feedback = feedback;
    await project.save();

    return res.status(200).json({
      message: "Feedback stored successfully",
      update: project.updates[index],
    });
  } catch (err) {
    console.error("Error saving feedback:", err);
    res.status(500).json({ message: err.message });
  }
});

// ✅ Project summary
router.get("/summary/data", getProjectSummary);

// ✅ Basic CRUD
router.post("/", createProject);
router.get("/", getAllProjects);
router.get("/:studentId", getProject);
router.put("/:studentId", updateProject);

export default router;
