import { contenedorNotificaciones } from '../selectores'

type NotificacionType = {
    texto: string;
    tipo: 'error' | 'exito' | '';
}

export default class Notificacion {
    private readonly notificacion: NotificacionType

    constructor(notificacion: NotificacionType) {
        this.notificacion = notificacion
        this.mostrar()
    }

    mostrar() {
        const alerta = document.createElement('p')
        alerta.classList.add('rounded-md', 'p-3', 'text-center', 'text-sm', 'font-bold', 'text-white')
        alerta.setAttribute('role', this.notificacion.tipo === 'error' ? 'alert' : 'status')
        alerta.textContent = this.notificacion.texto
        alerta.classList.add(this.notificacion.tipo === 'error' ? 'bg-red-600' : 'bg-emerald-600')

        contenedorNotificaciones.replaceChildren(alerta)

        setTimeout(() => {
            if (alerta.isConnected) {
                alerta.remove()
            }
        }, 3000)
    }
}
