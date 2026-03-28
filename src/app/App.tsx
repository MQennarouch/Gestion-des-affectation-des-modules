import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { UserView } from "./pages/UserView";
import { AdminView } from "./pages/AdminView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserView />} />
        <Route path="/admin" element={<AdminView />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
