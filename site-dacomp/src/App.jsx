import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Calendario from "./pages/Calendario";
import Ouvidoria from "./pages/Ouvidoria";
import Evento from "./pages/Evento";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="calendario" element={<Calendario />} />
                    <Route path="ouvidoria" element={<Ouvidoria />} />
                    <Route path="evento" element={<Evento />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
