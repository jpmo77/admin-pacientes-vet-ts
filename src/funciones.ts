import AdminCitas from './classes/AdminCitas'
import Notificacion from './classes/Notificacion'
import {
    camposFormulario,
    cancelarEdicionBtn,
    estadoEdicion,
    formulario,
    formularioInput,
    panelFormulario
} from './selectores'
import type { CampoCita, Cita, CitaBorrador, ErroresCita } from './types'
import { CAMPOS_CITA, crearBorradorVacio, validarCampo, validarCita } from './validacion'

let borrador: CitaBorrador = crearBorradorVacio()
let citaEnEdicion: Cita['id'] | null = null

const citas = new AdminCitas(iniciarEdicion)

export function datosCita(evento: Event) {
    const campo = evento.target as HTMLInputElement | HTMLTextAreaElement
    const nombre = campo.name as CampoCita

    if (!CAMPOS_CITA.includes(nombre)) {
        return
    }

    borrador[nombre] = campo.value
    mostrarErrorCampo(nombre, validarCampo(nombre, campo.value))
}

export function submitCita(evento: SubmitEvent) {
    evento.preventDefault()
    const errores = validarCita(borrador)
    mostrarErrores(errores)

    if (Object.keys(errores).length > 0) {
        new Notificacion({ texto: 'Revisa los campos marcados antes de guardar.', tipo: 'error' })
        enfocarPrimerCampoConError(errores)
        return
    }

    const cita = {
        ...borrador,
        id: citaEnEdicion ?? generarId()
    }

    if (citaEnEdicion) {
        citas.editar(cita)
        new Notificacion({ texto: 'Los cambios se guardaron correctamente.', tipo: 'exito' })
    } else {
        citas.agregar(cita)
        new Notificacion({ texto: 'Paciente registrado correctamente.', tipo: 'exito' })
    }

    reiniciarFormulario()
}

export function cancelarEdicion() {
    if (!citaEnEdicion) {
        return
    }

    reiniciarFormulario()
    new Notificacion({ texto: 'Edición cancelada.', tipo: 'exito' })
}

function iniciarEdicion(cita: Cita) {
    citaEnEdicion = cita.id
    borrador = {
        paciente: cita.paciente,
        propietario: cita.propietario,
        email: cita.email,
        fecha: cita.fecha,
        sintomas: cita.sintomas
    }

    CAMPOS_CITA.forEach(campo => {
        camposFormulario[campo].value = borrador[campo]
        mostrarErrorCampo(campo)
    })

    formularioInput.value = 'Guardar cambios'
    cancelarEdicionBtn.hidden = false
    estadoEdicion.hidden = false
    panelFormulario.classList.add('ring-2', 'ring-indigo-500')
    formulario.scrollIntoView({ behavior: 'smooth', block: 'start' })
    camposFormulario.paciente.focus()
}

function reiniciarFormulario() {
    formulario.reset()
    borrador = crearBorradorVacio()
    citaEnEdicion = null
    formularioInput.value = 'Registrar paciente'
    cancelarEdicionBtn.hidden = true
    estadoEdicion.hidden = true
    panelFormulario.classList.remove('ring-2', 'ring-indigo-500')
    mostrarErrores({})
}

function mostrarErrores(errores: ErroresCita) {
    CAMPOS_CITA.forEach(campo => mostrarErrorCampo(campo, errores[campo]))
}

function mostrarErrorCampo(campo: CampoCita, mensaje?: string) {
    const input = camposFormulario[campo]
    const error = document.querySelector(`#error-${campo}`) as HTMLParagraphElement

    input.setAttribute('aria-invalid', String(Boolean(mensaje)))
    input.classList.toggle('border-red-500', Boolean(mensaje))
    input.classList.toggle('ring-1', Boolean(mensaje))
    input.classList.toggle('ring-red-500', Boolean(mensaje))
    error.textContent = mensaje ?? ''
}

function enfocarPrimerCampoConError(errores: ErroresCita) {
    const primerCampo = CAMPOS_CITA.find(campo => errores[campo])
    primerCampo && camposFormulario[primerCampo].focus()
}

function generarId() {
    return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
