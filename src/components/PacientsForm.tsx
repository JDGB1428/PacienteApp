import { SubmitHandler, useForm } from "react-hook-form"
import Errors from "./Errors";
import { DraftPacient } from "../types";
import { usePacientStore } from "../store";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function PacientsForm() {

    const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<DraftPacient>();

    const { addPacients, activeId, pacients, updatePacients } = usePacientStore()

    useEffect(() => {
        if (activeId) {
            const activePacient = pacients.filter(pacient => pacient.id === activeId)[0]
            setValue('name', activePacient.name)
            setValue('caretaker', activePacient.caretaker)
            setValue('email', activePacient.email)
            setValue('date', activePacient.date)
            setValue('symptoms', activePacient.symptoms)
        }
    }, [activeId])

    const registerPacient: SubmitHandler<DraftPacient> = (data) => {
        if (activeId) {
            updatePacients(data)
            toast.success('Paciente actualizado correctamente')
        } else {
            addPacients(data);
            toast.success('Paciente registrado correactemente')
            localStorage.setItem('paciente', JSON.stringify(data));
        }
        reset()
    }


    return (
        <div className="mx-5 md:w-1/2 lg:w-2/5">
            <h2 className="text-3xl font-black text-center">Seguimiento Pacientes</h2>

            <p className="mt-5 mb-10 text-lg text-center">
                Añade Pacientes y {''}
                <span className="font-bold text-indigo-600">Administralos</span>
            </p>

            <form
                className="px-5 py-10 mb-10 bg-white rounded-lg shadow-md"
                noValidate
                onSubmit={handleSubmit(registerPacient)}
            >
                <div className="mb-5">
                    <label htmlFor="name" className="text-sm font-bold uppercase">
                        Paciente
                    </label>
                    <input
                        id="name"
                        className="w-full p-3 border border-gray-100"
                        type="text"
                        placeholder="Nombre del Paciente"
                        {...register('name', {
                            required: 'El nombre del paciente es obligatorio'
                        })}
                    />
                    {errors.name && (
                        <Errors>
                            {errors.name?.message}
                        </Errors>
                    )}

                </div>

                <div className="mb-5">
                    <label htmlFor="caretaker" className="text-sm font-bold uppercase">
                        Propietario
                    </label>
                    <input
                        id="caretaker"
                        className="w-full p-3 border border-gray-100"
                        type="text"
                        placeholder="Nombre del Propietario"
                        {...register('caretaker', {
                            required: 'El nombre del propetario es obligatorio'
                        })}
                    />
                    {errors.caretaker && (
                        <Errors>
                            {errors.caretaker?.message}
                        </Errors>
                    )}
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="text-sm font-bold uppercase">
                        Email
                    </label>
                    <input
                        id="email"
                        className="w-full p-3 border border-gray-100"
                        type="email"
                        placeholder="Email de Registro"
                        {...register("email", {
                            required: "El Email es Obligatorio",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Email No Válido'
                            }
                        })}
                    />
                    {errors.email && (
                        <Errors>
                            {errors.email?.message}
                        </Errors>
                    )}
                </div>

                <div className="mb-5">
                    <label htmlFor="date" className="text-sm font-bold uppercase">
                        Fecha Alta
                    </label>
                    <input
                        id="date"
                        className="w-full p-3 border border-gray-100"
                        type="date"
                        {...register('date', {
                            required: 'La fecha de alta es obligatoria'
                        })}
                    />
                    {errors.date && (
                        <Errors>
                            {errors.date?.message}
                        </Errors>
                    )}
                </div>

                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-sm font-bold uppercase">
                        Síntomas
                    </label>
                    <textarea
                        id="symptoms"
                        className="w-full p-3 border border-gray-100"
                        placeholder="Síntomas del paciente"
                        {...register('symptoms', {
                            required: 'El campo es obligatorio'
                        })}
                    />
                    {errors.symptoms && (
                        <Errors>
                            {errors.symptoms?.message}
                        </Errors>
                    )}
                </div>

                <input
                    type="submit"
                    className="w-full p-3 font-bold text-white uppercase transition-colors bg-indigo-600 cursor-pointer hover:bg-indigo-700"
                    value='Guardar Paciente'
                />
            </form>
        </div>
    )
}