import Header from "./components/header/header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import MainLayout from "./components/main-layout";
import NotFound from "./pages/not-found";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
