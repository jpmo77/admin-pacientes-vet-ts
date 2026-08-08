import './style.css'
import { cancelarEdicionBtn, camposFormulario, formulario } from './selectores'
import { cancelarEdicion, datosCita, submitCita } from './funciones'

Object.values(camposFormulario).forEach(campo => campo.addEventListener('input', datosCita))
formulario.addEventListener('submit', submitCita)
cancelarEdicionBtn.addEventListener('click', cancelarEdicion)
