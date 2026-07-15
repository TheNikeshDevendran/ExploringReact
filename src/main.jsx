<<<<<<< HEAD
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
=======
import React from "react";
import {createRoot} from "react-dom/client"
import { TodoCard } from "./components/TodoCard";

const h1=<h1>Welcome to react</h1>

createRoot(document.getElementById("root")).render(
   <TodoCard/>
)
>>>>>>> 4f8524b552fafc0d4eeea501f22d0c159b2a994e
