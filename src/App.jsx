import { Routes,Route } from "react-router-dom";
import Home from "./pages/home";
function App() {


  return (
    <section className="App flex justify-center">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </section>
    
  )
}

export default App
