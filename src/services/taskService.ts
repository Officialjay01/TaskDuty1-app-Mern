import axios from "axios";
import {type Task } from "../types/task.js";

const API_URL =
  "http://localhost:5000/api/tasks";

export const getTasks = () =>
  axios.get<Task[]>(API_URL);

export const createTask = (
  task: Task
) => axios.post(API_URL, task);

export const updateTask = (
  id: string,
  task: Partial<Task>
) =>
  axios.put(
    `${API_URL}/${id}`,
    task
  );

export const deleteTask = (
  id: string
) =>
  axios.delete(
    `${API_URL}/${id}`
  );

  export const getTask = (
  id: string
) =>
  axios.get(
    `${API_URL}/${id}`
  );