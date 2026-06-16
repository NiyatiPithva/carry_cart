import { Route, Routes } from "react-router-dom";
import "./App.css";
import HeroSection from "./components/heroSection/HeroSection";
import Login from "./components/auth/login/Login";
import Home from "./components/auth/login/Home";
import Registration from "./components/auth/registration/Registration";

function App() {
  return (
    <>
      
      <Routes>
        <Route element= {<Home />}>
          <Route path="/" element={<HeroSection />}/>
        </Route>
        
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Registration />}/>
      </Routes>
    </>
  );
}

export default App;
