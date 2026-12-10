import { BrowserRouter } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Navbar } from "./layouts/Navigation/Navbar.tsx";

createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
		<Navbar />

        <App />
    </BrowserRouter>,
);
