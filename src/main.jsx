import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#0f0f0f',
          color: '#f5f0e8',
          border: '1px solid #D4AF37',
          fontFamily: "'DM Mono', monospace",
          fontSize: '13px',
        },
      }}
    />
    <App />
  </React.StrictMode>
);