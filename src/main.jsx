import React from "react";
import {createRoot} from "react-dom/client"
import { TodoCard } from "./components/TodoCard";
import { HandleInput } from "./components/HandleInput";
import { MappingList } from "./components/MappingList";

const h1=<h1>Welcome to react</h1>

createRoot(document.getElementById("root")).render(
   <>
   <TodoCard/>
   <HandleInput/>
   <MappingList/>
   </>
)
