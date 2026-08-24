import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import Records from "./pages/Records";
import AddRecord from "./pages/AddRecord";
import Stats from "./pages/Stats";
import Tags from "./pages/Tags";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/records" element={<Records />} />
        <Route path="/add" element={<AddRecord />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/tags" element={<Tags />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
