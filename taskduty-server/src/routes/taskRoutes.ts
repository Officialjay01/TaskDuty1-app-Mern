import express from "express";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTask,
} from "../controller/taskController.js";

const router = express.Router();

router.get("/", getTasks);

router.post("/", createTask);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

router.get("/:id", getTask);

export default router;