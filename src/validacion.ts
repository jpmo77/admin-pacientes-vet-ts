import type { CampoCita, CitaBorrador, ErroresCita } from './types'

export const CAMPOS_CITA: CampoCita[] = [
    'paciente',
    'propietario',
    'email',
    'fecha',
    'sintomas'
]

const LIMITES: Record<CampoCita, number> = {
    paciente: 60,
    propietario: 60,
    email: 120,
    fecha: 10,
    sintomas: 500
}

const mensajesRequeridos: Record<CampoCita, string> = {
    paciente: 'Ingresa el nombre del paciente.',
    propietario: 'Ingresa el nombre del propietario.',
    email: 'Ingresa un correo electrónico.',
    fecha: 'Selecciona una fecha.',
    sintomas: 'Describe los síntomas del paciente.'
}

export function crearBorradorVacio(): CitaBorrador {
    return {
        paciente: '',
        propietario: '',
        email: '',
        fecha: '',
        sintomas: ''
    }
}

export function validarCampo(campo: CampoCita, valor: string): string | undefined {
    const valorLimpio = valor.trim()

    if (!valorLimpio) {
        return mensajesRequeridos[campo]
    }

    if (valorLimpio.length > LIMITES[campo]) {
        return `Máximo ${LIMITES[campo]} caracteres.`
    }

    if (campo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorLimpio)) {
        return 'Ingresa un correo electrónico válido.'
    }

    if (campo === 'fecha') {
        const [anio, mes, dia] = valorLimpio.split('-').map(Number)
        const fecha = new Date(`${valorLimpio}T00:00:00`)
        const esFechaValida = /^\d{4}-\d{2}-\d{2}$/.test(valorLimpio)
            && !Number.isNaN(fecha.getTime())
            && fecha.getFullYear() === anio
            && fecha.getMonth() === mes - 1
            && fecha.getDate() === dia

        if (!esFechaValida) {
            return 'Selecciona una fecha válida.'
        }
    }
}

export function validarCita(cita: CitaBorrador): ErroresCita {
    return CAMPOS_CITA.reduce<ErroresCita>((errores, campo) => {
        const error = validarCampo(campo, cita[campo])

        if (error) {
            errores[campo] = error
        }

        return errores
    }, {})
}
