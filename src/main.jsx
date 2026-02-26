import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ExpenseProvider } from "./Context/ExpenseContext"
import "./index.css"
import App from "./App"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ExpenseProvider>
      <App />
    </ExpenseProvider>
  </StrictMode>
)