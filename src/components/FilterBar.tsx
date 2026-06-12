interface FilterProps {
  category: string;
  status: string;
  setCategory: (
    value: string
  ) => void;
  setStatus: (
    value: string
  ) => void;
}

export default function FilterBar({
  category,
  status,
  setCategory,
  setStatus,
}: FilterProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        className="border border-[#B8B6B6] rounded px-4 py-3"
      >
        <option value="">
          All Categories
        </option>

        <option value="Work">
          Work
        </option>

        <option value="Personal">
          Personal
        </option>

        <option value="Urgent">
          Urgent
        </option>
      </select>

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
        className="border border-[#B8B6B6] rounded px-4 py-3"
      >
        <option value="">
          All Status
        </option>

        <option value="completed">
          Completed
        </option>

        <option value="pending">
          Pending
        </option>
      </select>
    </div>
  );
}