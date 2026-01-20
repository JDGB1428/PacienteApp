import { create } from "zustand";
import { DraftPacient, Pacients } from "./types";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";

type PacientState = {
    pacients: Pacients[];
    addPacients: (data: DraftPacient) => void;
    deletePacients: (id: Pacients["id"]) => void;
    activeId: Pacients["id"];
    getPacientsById:(id:Pacients['id']) => void;
    updatePacients: (data:DraftPacient) => void;
};

const createPacient = (pacients: DraftPacient) => {
    return { ...pacients, id: uuidv4() };
};

export const usePacientStore = create<PacientState>()(
    devtools(
        persist((set) => ({
        pacients: [],
        activeId: "",
        addPacients: (data) => {
            const newPacient = createPacient(data);
            set((state) => ({
                pacients: [...state.pacients, newPacient],
            }));
        },
        deletePacients: (id) => {
            set((state) => ({
                pacients: state.pacients.filter((pacients) => pacients.id !== id),
            }));
        },
        getPacientsById: (id) => {
            set(() => ({
                activeId: id,
            }));
        },
        updatePacients: (data) =>{
            set((state) => ({
                pacients: state.pacients.map(
                pacient => pacient.id === state.activeId ? {id:state.activeId, ...data} 
                : pacient),
                activeId:''
            }))
        }
    }),{
        name:'paciente',
        storage: createJSONStorage(() => sessionStorage)
    })
));
