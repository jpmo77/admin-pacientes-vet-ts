export interface Cita {
    id: string;
    paciente: string;
    propietario: string;
    email: string;
    fecha: string;
    sintomas: string;
}

export type CampoCita = Exclude<keyof Cita, 'id'>

export type CitaBorrador = Omit<Cita, 'id'>

export type ErroresCita = Partial<Record<CampoCita, string>>
