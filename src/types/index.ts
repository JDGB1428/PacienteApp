export type Pacients = {
    id:        string;
    name:      string;
    caretaker: string;
    email:     string;
    date:      Date;
    symptoms:  string;
}

export type DraftPacient = Omit<Pacients, 'id'>