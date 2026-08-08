import { contenedorCitas } from '../selectores'
import type { Cita } from '../types'

const CLAVE_ALMACENAMIENTO = 'admin-pacientes-ts:citas'

export default class AdminCitas {
    private citas: Cita[]
    private ultimaCitaActualizada?: Cita['id']
    private readonly alEditar: (cita: Cita) => void

    constructor(alEditar: (cita: Cita) => void) {
        this.alEditar = alEditar
        this.citas = this.obtenerGuardadas()
        this.mostrar()
    }

    agregar(cita: Cita) {
        this.citas = [...this.citas, cita]
        this.ultimaCitaActualizada = cita.id
        this.guardar()
        this.mostrar()
    }

    editar(citaActualizada: Cita) {
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada : cita)
        this.ultimaCitaActualizada = citaActualizada.id
        this.guardar()
        this.mostrar()
    }

    eliminar(id: Cita['id']) {
        this.citas = this.citas.filter(cita => cita.id !== id)
        this.guardar()
        this.mostrar()
    }

    private obtenerGuardadas(): Cita[] {
        try {
            const guardadas = localStorage.getItem(CLAVE_ALMACENAMIENTO)
            const datos = guardadas ? JSON.parse(guardadas) : []

            return Array.isArray(datos) ? datos.filter(this.esCitaValida) : []
        } catch {
            return []
        }
    }

    private esCitaValida(dato: unknown): dato is Cita {
        if (!dato || typeof dato !== 'object') {
            return false
        }

        const cita = dato as Record<string, unknown>
        return ['id', 'paciente', 'propietario', 'email', 'fecha', 'sintomas']
            .every(campo => typeof cita[campo] === 'string')
    }

    private guardar() {
        try {
            localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(this.citas))
        } catch {
            // La aplicación sigue funcionando aunque el navegador no permita almacenamiento.
        }
    }

    mostrar() {
        contenedorCitas.replaceChildren()

        if (this.citas.length === 0) {
            const mensaje = document.createElement('div')
            mensaje.classList.add('rounded-lg', 'border', 'border-dashed', 'border-slate-300', 'bg-white', 'p-8', 'text-center')

            const titulo = document.createElement('p')
            titulo.classList.add('text-lg', 'font-bold', 'text-slate-700')
            titulo.textContent = 'Aún no hay pacientes registrados'

            const ayuda = document.createElement('p')
            ayuda.classList.add('mt-2', 'text-sm', 'text-slate-500')
            ayuda.textContent = 'Completa el formulario para crear el primer registro.'

            mensaje.append(titulo, ayuda)
            contenedorCitas.appendChild(mensaje)
            return
        }

        this.citas.forEach(cita => {
            const tarjeta = document.createElement('article')
            tarjeta.classList.add('rounded-xl', 'bg-white', 'p-6', 'shadow-sm', 'ring-1', 'ring-slate-200', 'transition')
            tarjeta.dataset.citaId = cita.id

            if (cita.id === this.ultimaCitaActualizada) {
                tarjeta.classList.add('bg-indigo-50', 'ring-2', 'ring-indigo-400')
            }

            const titulo = document.createElement('h3')
            titulo.classList.add('mb-4', 'text-xl', 'font-black', 'text-slate-800')
            titulo.textContent = cita.paciente

            const datos = document.createElement('dl')
            datos.classList.add('space-y-3', 'text-sm', 'text-slate-700')
            datos.append(
                this.crearDato('Propietario', cita.propietario),
                this.crearDato('Correo', cita.email),
                this.crearDato('Fecha de alta', this.formatearFecha(cita.fecha)),
                this.crearDato('Síntomas', cita.sintomas)
            )

            const acciones = document.createElement('div')
            acciones.classList.add('mt-6', 'flex', 'flex-col', 'gap-3', 'sm:flex-row')

            const editar = this.crearBoton('Editar', 'border border-indigo-600 text-indigo-700 hover:bg-indigo-50')
            editar.addEventListener('click', () => this.alEditar({ ...cita }))

            const eliminar = this.crearBoton('Eliminar', 'bg-red-600 text-white hover:bg-red-700')
            eliminar.addEventListener('click', () => {
                if (window.confirm(`¿Eliminar el registro de ${cita.paciente}?`)) {
                    this.eliminar(cita.id)
                }
            })

            acciones.append(editar, eliminar)
            tarjeta.append(titulo, datos, acciones)
            contenedorCitas.appendChild(tarjeta)
        })
    }

    private crearDato(etiqueta: string, valor: string) {
        const contenedor = document.createElement('div')
        const termino = document.createElement('dt')
        termino.classList.add('font-bold', 'text-slate-900')
        termino.textContent = etiqueta
        const descripcion = document.createElement('dd')
        descripcion.classList.add('mt-0.5', 'whitespace-pre-wrap')
        descripcion.textContent = valor
        contenedor.append(termino, descripcion)
        return contenedor
    }

    private crearBoton(texto: string, clases: string) {
        const boton = document.createElement('button')
        boton.type = 'button'
        boton.className = `rounded-lg px-5 py-2.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${clases}`
        boton.textContent = texto
        return boton
    }

    private formatearFecha(fecha: string) {
        const fechaLocal = new Date(`${fecha}T00:00:00`)
        return Number.isNaN(fechaLocal.getTime())
            ? fecha
            : new Intl.DateTimeFormat('es-PE', { dateStyle: 'long' }).format(fechaLocal)
    }
}
