import { toast } from 'react-toastify'
import { usePacientStore } from '../store'
import { Pacients } from '../types'
import PacientsDetailsItem from './PacientsDetailsItem'

type PacientsDetailsProps = {
    pacients: Pacients
}

export default function PacientsDetails({pacients}: PacientsDetailsProps) {
    const {deletePacients, getPacientsById} = usePacientStore()

    const handleDelete = () => {
        deletePacients(pacients.id)
        toast.error('Paciente ha sido eliminado')
    }
    return (
        <div className='px-5 py-10 mx-5 my-10 bg-white shadow-md rounded-xl'>
            <PacientsDetailsItem label='ID' data={pacients.id}/>
            <PacientsDetailsItem label='Nombre' data={pacients.name}/>
            <PacientsDetailsItem label='Propetario' data={pacients.caretaker}/>
            <PacientsDetailsItem label='Email' data={pacients.email}/>
            <PacientsDetailsItem label='Fecha' data={pacients.date.toString()}/>
            <PacientsDetailsItem label='Sintomas' data={pacients.symptoms}/>

            <div className='flex flex-col justify-between gap-3 mt-10 lg:flex-row'>
                <button onClick={() =>getPacientsById(pacients.id)} type='button' className='px-10 py-2 font-bold text-white uppercase bg-indigo-700 rounded-lg hover:bg-indigo-400'>
                    Editar
                </button>
                <button onClick={()=>handleDelete()} type='button' className='px-10 py-2 font-bold text-white uppercase bg-red-700 rounded-lg hover:bg-red-400'>
                    Borrar
                </button>
            </div>
        </div>
    )
}
