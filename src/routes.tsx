import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/tasks"
        element={<Tasks />}
      />

      <Route
        path="/tasks/new"
        element={<CreateTask />}
      />

      <Route
        path="/tasks/edit/:id"
        element={<EditTask />}
      />
    </Routes>
  );
}