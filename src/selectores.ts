// Selectores
export const pacienteInput = document.querySelector('#paciente') as HTMLInputElement
export const propietarioInput = document.querySelector('#propietario') as HTMLInputElement
export const emailInput = document.querySelector('#email') as HTMLInputElement
export const fechaInput = document.querySelector('#fecha') as HTMLInputElement
export const sintomasInput = document.querySelector('#sintomas') as HTMLTextAreaElement

export const formulario = document.querySelector('#formulario-cita') as HTMLFormElement
export const formularioInput = document.querySelector('#formulario-cita input[type="submit"]') as HTMLInputElement
export const cancelarEdicionBtn = document.querySelector('#cancelar-edicion') as HTMLButtonElement
export const estadoEdicion = document.querySelector('#estado-edicion') as HTMLParagraphElement
export const panelFormulario = document.querySelector('#formulario-cita') as HTMLFormElement
export const contenedorCitas = document.querySelector('#citas') as HTMLDivElement
export const contenedorNotificaciones = document.querySelector('#notificaciones') as HTMLDivElement

export const camposFormulario = {
    paciente: pacienteInput,
    propietario: propietarioInput,
    email: emailInput,
    fecha: fechaInput,
    sintomas: sintomasInput
}
