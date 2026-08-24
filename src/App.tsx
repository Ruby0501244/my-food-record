import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import Records from "./pages/Records";
import AddRecord from "./pages/AddRecord";
import Stats from "./pages/Stats";
import Tags from "./pages/Tags";
import BottomTabBar from "./components/BottomTabBar";
import { FoodDataProvider } from "./context/FoodDataContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <FoodDataProvider>
      <BrowserRouter>
        <main className="pb-[calc(4rem+env(safe-area-inset-bottom))]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/records" element={<Records />} />
            <Route path="/add" element={<AddRecord />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/tags" element={<Tags />} />
          </Routes>
        </main>
        <BottomTabBar />
        <Toaster />
      </BrowserRouter>
    </FoodDataProvider>
  </QueryClientProvider>
);

export default App;
