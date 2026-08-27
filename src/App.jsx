import './App.css'
import Navbar from './components/navbar'
import Manager from './components/manager'
import Footer from './components/footer'

function App() {

  return (
    <>
    <Navbar/> 
        <div className="min-h-[calc(100vh-3.5rem)] bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] flex flex-col">

       <div className="flex-1">
         <Manager/> 
       </div>
      <div className="mt-8">
        <Footer/>
      </div>
    </div>
    </>
  )
} 

export default App
