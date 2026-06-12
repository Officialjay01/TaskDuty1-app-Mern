import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";

import {type Task } from "../types/task";

import {
  getTasks,
  deleteTask,
} from "../services/taskService";
import BackToTop from "../components/BackToTop";

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (
    id: string
  ) => {
    const confirmDelete =
      window.confirm(
        "Delete this task?"
      );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter(
          (task) => task._id !== id
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTasks = tasks.filter(
    (task) => {
      const categoryMatch =
        !category ||
        task.category === category;

      const statusMatch =
        !status ||
        (status === "completed" &&
          task.completed) ||
        (status === "pending" &&
          !task.completed);

      return (
        categoryMatch &&
        statusMatch
      );
    }
  );

  return (
    <MainLayout>
      <div className="page-container py-12 w-[80%]">
        <div className="flex flex-col md:flex-row justify-between gap-6 md:items-center mb-10">
          <h1 className="text-4xl md:text-6xl font-500">
  My Tasks
</h1>

         <Link
  to="/tasks/new"
  className="primary-btn"
>
  + Add New Task
</Link>
        </div>

        <FilterBar
          category={category}
          status={status}
          setCategory={setCategory}
          setStatus={setStatus}
        />

        <div className="grid gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      <BackToTop />
    </MainLayout>
  );
}