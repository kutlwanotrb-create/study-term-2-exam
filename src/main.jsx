import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Timetable from "../timetable.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Timetable />
  </StrictMode>
);
