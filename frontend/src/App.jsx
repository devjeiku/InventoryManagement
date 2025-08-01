import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Nav from "./components/Nav";
import MyBarChart from "./components/MyChar";
function App() {
  return (
    <div className="App">
      <Nav
        drawerWidth={220}
        content={
          <Routes>
            <Route path="" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/graph" element={<MyBarChart />} />
          </Routes>
        }
      />
    </div>
  );
}

export default App;
