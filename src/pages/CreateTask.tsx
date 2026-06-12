import { Link, useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import TaskForm from "../components/TaskForm";

import { type Task } from "../types/task";

import { createTask } from "../services/taskService";
import BackToTop from "../components/BackToTop";

export default function CreateTask() {
  const navigate = useNavigate();

  const handleCreate = async (task: Task) => {
    try {
      await createTask(task);

      navigate("/tasks");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MainLayout>
      <div className="page-container py-12 w-[80%]">
        <div className="flex gap-2 items-start">
          <Link to="/tasks">
            <img className="w-[36px] h-[50px] hover:scale-110 transition-transform bg-purple-500 p-2 rounded-lg" src="/arrow.svg" alt="arrow" />
          </Link>

          <h1 className="text-4xl md:text-6xl font-400 mb-10">New Task</h1>
        </div>

        <TaskForm onSubmit={handleCreate} />
      </div>

      <BackToTop />
    </MainLayout>
  );
}
