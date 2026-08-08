import assert from 'node:assert/strict'
import test from 'node:test'
import { crearBorradorVacio, validarCampo, validarCita } from '../src/validacion.ts'

test('un borrador vacío informa todos los campos requeridos', () => {
    const errores = validarCita(crearBorradorVacio())

    assert.deepEqual(Object.keys(errores).sort(), ['email', 'fecha', 'paciente', 'propietario', 'sintomas'])
})

test('valida el formato de correo y de fecha', () => {
    assert.equal(validarCampo('email', 'correo-invalido'), 'Ingresa un correo electrónico válido.')
    assert.equal(validarCampo('fecha', '2026-02-31'), 'Selecciona una fecha válida.')
})

test('acepta un registro completo válido', () => {
    const errores = validarCita({
        paciente: 'Luna',
        propietario: 'Ana Pérez',
        email: 'ana@example.com',
        fecha: '2026-08-07',
        sintomas: 'Control de rutina'
    })

    assert.deepEqual(errores, {})
})
