import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./lib/brandTheme";

createRoot(document.getElementById("root")!).render(<App />);
