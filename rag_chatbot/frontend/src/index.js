import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

console.log("Starting React app...");

const rootElement = document.getElementById("root");
if (!rootElement) {
  console.error("Root element not found!");
  document.body.innerHTML = "<h1 style='padding:20px;'>Error: Root element not found!</h1>";
} else {
  try {
    console.log("Creating React root...");
    const root = ReactDOM.createRoot(rootElement);
    console.log("Rendering App component...");
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("React app rendered successfully!");
  } catch (error) {
    console.error("Error rendering React app:", error);
    rootElement.innerHTML = `<div style='padding:20px;'><h1>Error: ${error.message}</h1><pre>${error.stack}</pre></div>`;
  }
}
