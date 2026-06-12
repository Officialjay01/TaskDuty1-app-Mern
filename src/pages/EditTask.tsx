import { useEffect, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import TaskForm from "../components/TaskForm";

import { type Task } from "../types/task";

import { getTask, updateTask } from "../services/taskService";

export default function EditTask() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await getTask(id as string);

        setTask(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTask();
  }, [id]);

  const handleUpdate = async (updatedTask: Task) => {
    try {
      await updateTask(id as string, updatedTask);

      navigate("/tasks");
    } catch (error) {
      console.error(error);
    }
  };

  if (!task)
    return (
      <MainLayout>
        <div className="p-10">Loading...</div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-4 py-10 w-[80%]">
        <div className="flex gap-2  content-center">
          <Link to="/tasks">
            <img className="w-[36px] h-[50px] hover:scale-110 transition-transform bg-purple-500 p-2 rounded-lg" src="/arrow.svg" alt="arrow" />
          </Link>

          <h1 className="text-5xl font-500 mb-10">Edit Task</h1>
        </div>

        <TaskForm initialData={task} onSubmit={handleUpdate} />
      </div>
    </MainLayout>
  );
}
