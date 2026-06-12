import {type Request, type Response } from "express";
import Task from "../models/Task.js";

export const getTasks = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const tasks = await Task.find().sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tasks",
    });
  }
};

export const createTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      title,
      description,
      dueDate,
      category,
    } = req.body;

    const task = await Task.create({
      title,
      description,
      dueDate,
      category,
    });

    res.status(201).json(task);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const updateTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      res.status(404).json({
        message: "Task not found",
      });
      return;
    }

    res.status(200).json(task);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const deleteTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const task = await Task.findByIdAndDelete(
      req.params.id
    );

    if (!task) {
      res.status(404).json({
        message: "Task not found",
      });
      return;
    }

    res.status(200).json({
      message: "Task deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete task",
    });
  }
};


export const getTask = async (
  req: Request,
  res: Response
) => {
  try {
    const task =
      await Task.findById(
        req.params.id
      );

    if (!task) {
      return res
        .status(404)
        .json({
          message:
            "Task not found",
        });
    }

    res.status(200).json(
      task
    );
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to fetch task",
    });
  }
};