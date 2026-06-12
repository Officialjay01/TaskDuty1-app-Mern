import mongoose, {
  Document,
  Schema
} from "mongoose";

export interface ITask extends Document {
  title: string;
  description: string;
  dueDate: Date;
  category: "Work" | "Personal" | "Urgent";
  completed: boolean;
}

const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
    },

    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
      validate: {
        validator: function (value: Date) {
          return value >= new Date();
        },
        message:
          "Due date cannot be in the past",
      },
    },

    category: {
      type: String,
      enum: ["Work", "Personal", "Urgent"],
      required: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ITask>(
  "Task",
  taskSchema
);