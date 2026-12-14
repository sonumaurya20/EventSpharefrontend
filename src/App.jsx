import { House } from "lucide-react"
import NotFound from "./pages/NotFound"
import { Button } from "./components/ui/button"
import Footer from "./components/Footer"
import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"


function App() {
 

  return (
   <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">
    <Navbar/>
  
   
   <div className="flex-1">
<Routes>

<Route path="/" element={ <h1>Home</h1> } />
<Route path="*" element={<NotFound/>} />

</Routes>
<NotFound/>
   
   </div>
   <Footer/>
   </div>
  )
}

export default App
