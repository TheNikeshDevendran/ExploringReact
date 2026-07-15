import React from "react";
import {createRoot} from "react-dom/client"
import { TodoCard } from "./components/TodoCard";

const h1=<h1>Welcome to react</h1>

createRoot(document.getElementById("root")).render(
   <TodoCard/>
)