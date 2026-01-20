import PacientsList from "./components/PacientsList"
import PacientsForm from "./components/PacientsForm"
import{ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"



function App() {

  return (
    <>
      <div className="container mx-auto mt-20">
        <h1 className="text-5xl font-black text-center md:w-2/3 md:mx-auto">
        Seguimiento de paciente {''}
        <span className="text-indigo-700">Veterinaria</span>
        </h1>
      </div>
      <div className="mt-12 md:flex">
        <PacientsForm/>
        <PacientsList/>
      </div>

      <ToastContainer/>
    </>
  )
}

export default App
