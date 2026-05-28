import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useEffect } from "react";
import { supabase } from "./lib/superbase";

function App(){

  useEffect(()=>{
    supabase.auth.getSession().then(({ data, error})=>{
      if (error){
        console.log('connection failed', error)
      } else {
        console.log('Supabase connected', data)
      }
    })
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App