import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { type Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  const categoryColor = {
    Work: "text-blue-500",
    Personal: "text-green-500",
    Urgent: "text-red-500",
  };

  return (
    <div
      className="
bg-white
border border-[#B8B6B6]
rounded-2xl
p-6
card-shadow
"
    >
      <div className="flex justify-between items-center border-b pb-3">
        <span className={`font-medium ${categoryColor[task.category]}`}>
          {task.category}
        </span>

        <div className="flex gap-3">
          <Link
            to={`/tasks/edit/${task._id}`}
            className="bg-purple-600 text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            <FaEdit />
            Edit
          </Link>

          <button
            onClick={() => task._id && onDelete(task._id)}
            className="border border-purple-600 text-purple-600 px-5 py-2 rounded flex items-center gap-2 hover:bg-red-600  font-medium px-6 py-3 rounded-lg transition;"
          >
            <FaTrash />
            Delete
          </button>
        </div>
      </div>

      <h2
        className="
text-2xl
md:text-3xl
font-semibold
mt-4
"
      >
        {task.title}
      </h2>

      <p
        className="
text-gray-500
leading-relaxed
mt-3
"
      >
        {task.description}
      </p>

        <div className="flex justify-between mt-5 text-sm">
        <span>
          Due:
          {new Date(task.dueDate).toLocaleDateString()}
        </span>

        <span
          className={`font-semibold ${
            task.completed ? "text-green-600" : "text-orange-500"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>
    </div>
  );
}
