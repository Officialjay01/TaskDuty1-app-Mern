import { useState } from "react";
import { type Task } from "../types/task";

interface Props {
  initialData?: Task;
  onSubmit: (task: Task) => Promise<void>;
}

export default function TaskForm({ initialData, onSubmit }: Props) {
  const [task, setTask] = useState<Task>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    dueDate: initialData?.dueDate || "",
    category: initialData?.category || "Work",
    completed: initialData?.completed || false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!task.title || !task.description || !task.dueDate) {
      alert("All fields are required");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(task.dueDate) < today) {
      alert("Due date cannot be in the past");
      return;
    }

    await onSubmit(task);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="form-label">Task Title</label>

        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          className="form-input"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block text-xl mb-2">Description</label>

        <textarea
          rows={8}
          name="description"
          value={task.description}
          onChange={handleChange}
          className="form-input min-h-[180px]"
          placeholder="Describe task..."
        />
      </div>

      <div>
        <label className="block text-xl mb-2">Category</label>

        <select
          name="category"
          value={task.category}
          onChange={handleChange}
          className="w-full border border-[#B8B6B6] rounded p-4"
        >
          <option value="Work">Work</option>

          <option value="Personal">Personal</option>

          <option value="Urgent">Urgent</option>
        </select>
      </div>

      <div>
        <label className="block text-xl mb-2">Due Date</label>

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
          className="w-full border border-[#B8B6B6] rounded p-4"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={(e) =>
            setTask({
              ...task,
              completed: e.target.checked,
            })
          }
        />

        <span>Mark as Completed</span>
      </div>

      <button
        type="submit"
        className="
w-full
bg-purple-600
hover:bg-purple-700
text-white
font-semibold
py-4
rounded-lg
transition
"
      >
        Done
      </button>
    </form>
  );
}
