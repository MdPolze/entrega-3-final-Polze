# Sistema de Reservas para Canchas de Fútbol

## Descripción

Este proyecto es un sistema de gestión de turnos para canchas de fútbol. Permite reservar, editar y cancelar turnos de manera simple. Los datos se guardan en el navegador así que no se pierden al recargar la página.

## Cómo abrir el proyecto

**IMPORTANTE:** El proyecto necesita Live Server para funcionar correctamente porque usa fetch para cargar un archivo JSON.

### Pasos:

1. Abrir la carpeta del proyecto en VSCode
2. Instalar la extensión "Live Server" de Ritwick Dey (si no la tenés)
3. Click derecho sobre `index.html`
4. Seleccionar "Open with Live Server"

El proyecto se abrirá en `http://localhost:5500`

### Alternativa con Python:

Si tenés Python instalado, podés correr esto en la carpeta del proyecto:

```bash
python -m http.server 8000
```

Y después abrir: `http://localhost:8000`

## Funcionalidades

- **Reservar turno:** Completá el formulario con tus datos y elegí cancha y horario
- **Ver reservas:** Las cards muestran los horarios libres (verde) y ocupados (rojo)
- **Editar reserva:** Podés cambiar los datos de una reserva existente
- **Cancelar reserva:** Eliminar una reserva y liberar el horario
- **Vaciar agenda:** Cancelar todas las reservas de una vez

## Tecnologías

- HTML, CSS, JavaScript
- Fetch para cargar datos desde JSON
- LocalStorage para guardar reservas
- SweetAlert2 para los mensajes
- Funciones como forEach, filter, find, map

## Estructura

```
proyecto/
├── index.html
├── horarios.json
├── css/
│   └── estilos.css
└── js/
    ├── main.js
    └── utils.js
```

## Validaciones

- Nombre completo obligatorio
- Email con formato válido
- Teléfono de 10 dígitos
- Cancha y horario obligatorios

## Autor

Matias Polze 
