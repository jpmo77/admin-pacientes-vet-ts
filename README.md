# Seguimiento de pacientes veterinarios

Aplicación web para registrar y administrar pacientes de una veterinaria. Permite crear, visualizar, editar y eliminar registros de pacientes desde una interfaz sencilla y adaptable a distintos tamaños de pantalla.

Este proyecto fue desarrollado como práctica de JavaScript y TypeScript, utilizando las APIs nativas del navegador para manipular el DOM.

## Captura de pantalla

![Pantalla principal de Seguimiento de pacientes veterinarios](docs/capturas/pantalla-principal.png)

## Funcionalidades

- Registrar pacientes con nombre, propietario, correo, fecha de alta y síntomas.
- Validar campos obligatorios, formato de correo, fecha y límite de caracteres.
- Mostrar mensajes de error junto a cada campo.
- Visualizar los pacientes registrados en tarjetas.
- Editar registros existentes y cancelar una edición en curso.
- Eliminar registros con confirmación previa.
- Persistir los datos en `localStorage`, incluso después de recargar la página.
- Mostrar notificaciones de éxito o error accesibles.
- Adaptar la interfaz a dispositivos móviles y pantallas grandes.

## Tecnologías utilizadas

- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- HTML5 y CSS3
- APIs del navegador: DOM, `localStorage`, `crypto.randomUUID` e `Intl.DateTimeFormat`
- Node.js para las herramientas de desarrollo y pruebas

## Instalación y uso

1. Clona este repositorio:

   ```bash
   git clone https://github.com/jpmo77/admin-pacientes-vet-ts.git
   ```

2. Entra en la carpeta del proyecto:

   ```bash
   cd admin-pacientes-vet-ts
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que Vite mostrará en la terminal, normalmente `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el entorno de desarrollo con Vite. |
| `npm run build` | Comprueba TypeScript y genera la versión optimizada en `dist/`. |
| `npm run preview` | Sirve localmente la versión generada con `build`. |
| `npm test` | Ejecuta las pruebas automatizadas de validación. |

## Estructura del proyecto

```text
src/
├── app.ts                  # Punto de entrada y escucha de eventos
├── funciones.ts            # Lógica del formulario y modo edición
├── validacion.ts           # Reglas de validación de citas
├── selectores.ts           # Referencias a elementos HTML
├── types.ts                # Tipos e interfaces de TypeScript
├── style.css               # Directivas de Tailwind CSS
└── classes/
    ├── AdminCitas.ts       # CRUD, persistencia y renderizado de tarjetas
    └── Notificacion.ts     # Mensajes de éxito y error

tests/
└── validacion.test.ts      # Pruebas de la lógica de validación

docs/capturas/
└── pantalla-principal.png  # Captura usada en este README
```

## Pruebas

El proyecto incluye pruebas automatizadas para validar los datos de una cita. Comprueban que los campos obligatorios, el correo electrónico y la fecha se validen correctamente.

```bash
npm test
```

## Persistencia de datos

Los registros se guardan únicamente en el `localStorage` del navegador. Esto permite conservarlos al recargar la página, pero no los envía a un servidor ni los comparte entre dispositivos.

## Autor

Jean Pierre Malvaceda
Proyecto de práctica para el aprendizaje de JavaScript y TypeScript.
