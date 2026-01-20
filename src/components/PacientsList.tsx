import { usePacientStore } from "../store"
import PacientsDetails from "./PacientsDetails"

export default function PacientsList() {
    const pacients = usePacientStore(state => state.pacients)
    return (
        <div className="overflow-y-scroll md:w-1/2 lg:w-3/5 md:h-screen">
            {
                pacients.length ? (
                    <>
                        <h2 className="text-3xl font-black text-center">Listado de paciente</h2>
                        <p className="mt-5 mb-10 text-xl text-center">
                            Admininstra tus {''}
                            <span className="font-bold text-indigo-600">Paciente y Citas</span>
                        </p>
                        {
                            pacients.map(pacients => (
                                <PacientsDetails pacients={pacients} key={pacients.id}/>
                            ))
                        }
                    </>
                    
                ) : (
                    <>
                        <h2 className="text-3xl font-black text-center">Puedes ver tus paciente</h2>
                        <p className="mt-5 mb-10 text-xl text-center">
                            Comienza agregando pacientes y {''}
                            <span className="font-bold text-indigo-600">apareceran en este lugar</span>
                        </p>
                    </>
                )
            }
        </div>
    )
}
