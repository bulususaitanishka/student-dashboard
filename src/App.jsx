import React from "react";
import AppRouter from "./routes/AppRouter.jsx";
import CommandPalette from "./components/command/CommandPalette.jsx";

function App() {
  return (
    <>
      <AppRouter />
      <CommandPalette />
    </>
  );
}

export default App;