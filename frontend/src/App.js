import { useEffect } from "react";
import "@/App.css";
import "@/index.css";
import Invitation from "@/pages/Invitation";
import { Toaster } from "@/components/ui/sonner";

function App() {
  useEffect(() => {
    document.title = "Simmone & Kaamil — You're Invited";
  }, []);
  return (
    <div className="App bg-paper text-[#2A2522] min-h-screen film-grain">
      <Invitation />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "rgba(255,255,255,0.85)",
            border: "1px solid #E8E2D2",
            color: "#2A2522",
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: "0.06em",
            backdropFilter: "blur(8px)",
          },
        }}
      />
    </div>
  );
}

export default App;
