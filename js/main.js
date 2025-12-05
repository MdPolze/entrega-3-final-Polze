// Variables globales
let horarios = [];

// Elementos del DOM
const formulario = document.getElementById("formularioReserva");
const nombreInput = document.getElementById("nombreCompleto");
const telefonoInput = document.getElementById("telefono");
const emailInput = document.getElementById("email");
const canchaSelect = document.getElementById("canchaSeleccionada");
const horarioSelect = document.getElementById("horarioSeleccionado");
const contenedorHorarios = document.getElementById("contenedorHorarios");
const btnVaciarAgenda = document.getElementById("btnVaciarAgenda");

// Cargar datos desde JSON usando Fetch
const cargarDatos = async () => {
  try {
    const response = await fetch('./horarios.json');
    
    if (!response.ok) {
      throw new Error('Error al cargar los datos');
    }
    
    const data = await response.json();
    horarios = data;
    
    const reservasGuardadas = recuperarDeStorage();
    
    if (reservasGuardadas) {
      horarios.forEach((horario, index) => {
        if (reservasGuardadas[index]) {
          horario.disponible = reservasGuardadas[index].disponible;
          horario.reserva = reservasGuardadas[index].reserva;
        }
      });
    }
    
    cargarSelectCanchas();
    mostrarHorarios();
    
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error al cargar',
      html: `
        <p>No se pudieron cargar los datos.</p>
        <p><strong>Solución:</strong> Abrí el proyecto con Live Server</p>
        <ol style="text-align: left; margin-top: 15px;">
          <li>Instalá la extensión "Live Server" en VSCode</li>
          <li>Click derecho en index.html</li>
          <li>Seleccioná "Open with Live Server"</li>
        </ol>
      `,
      confirmButtonColor: '#4CAF50',
      confirmButtonText: 'Entendido'
    });
  }
};

// Cargar opciones del select de canchas
const cargarSelectCanchas = () => {
  const canchas = obtenerCanchas(horarios);
  
  canchaSelect.innerHTML = '<option value="">Seleccioná una cancha</option>';
  
  canchas.forEach(cancha => {
    const option = document.createElement('option');
    option.value = cancha;
    option.textContent = `Cancha ${cancha}`;
    canchaSelect.appendChild(option);
  });
};

// Actualizar select de horarios según cancha seleccionada
const actualizarSelectHorarios = () => {
  const canchaElegida = canchaSelect.value;
  
  horarioSelect.innerHTML = '<option value="">Seleccioná un horario</option>';
  horarioSelect.disabled = !canchaElegida;
  
  if (canchaElegida) {
    const horariosFiltrados = filtrarPorCancha(horarios, canchaElegida);
    
    horariosFiltrados.forEach(horario => {
      const option = document.createElement('option');
      option.value = horario.id;
      option.textContent = `${horario.hora} ${horario.disponible ? '✓' : '✗'}`;
      option.disabled = !horario.disponible;
      horarioSelect.appendChild(option);
    });
  }
};

// Mostrar horarios en cards usando .forEach()
const mostrarHorarios = () => {
  contenedorHorarios.innerHTML = '';
  
  const canchas = obtenerCanchas(horarios);
  
  canchas.forEach(numeroCancha => {
    const seccionCancha = document.createElement('div');
    seccionCancha.className = 'seccion-cancha';
    
    const titulo = document.createElement('h3');
    titulo.textContent = `Cancha ${numeroCancha}`;
    seccionCancha.appendChild(titulo);
    
    const horariosCancha = filtrarPorCancha(horarios, numeroCancha);
    
    horariosCancha.forEach(horario => {
      const card = document.createElement('div');
      card.className = `card-horario ${horario.disponible ? 'libre' : 'ocupado'}`;
      
      if (horario.disponible) {
        card.innerHTML = `
          <div class="info-horario">
            <span class="horario">${horario.hora}</span>
            <span class="estado">LIBRE</span>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="info-horario">
            <span class="horario">${horario.hora}</span>
            <span class="estado">OCUPADO por ${horario.reserva.nombreCompleto}</span>
            <span class="detalle">Tel: ${horario.reserva.telefono}</span>
          </div>
          <div class="botones-accion">
            <button class="btn-editar" onclick="editarReserva(${horario.id})">Editar</button>
            <button class="btn-cancelar" onclick="cancelarReserva(${horario.id})">Cancelar</button>
          </div>
        `;
      }
      
      seccionCancha.appendChild(card);
    });
    
    contenedorHorarios.appendChild(seccionCancha);
  });
};

// Reservar turno
const reservarTurno = async (event) => {
  event.preventDefault();
  
  const nombreCompleto = nombreInput.value.trim();
  const telefono = telefonoInput.value.trim();
  const email = emailInput.value.trim();
  const horarioId = horarioSelect.value;
  
  if (nombreCompleto === "") {
    Swal.fire({
      icon: 'warning',
      title: 'Atención',
      text: 'Por favor, ingresá tu nombre completo',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  if (!validarTelefono(telefono)) {
    Swal.fire({
      icon: 'warning',
      title: 'Atención',
      text: 'Por favor, ingresá un teléfono válido (10 dígitos)',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  if (!validarEmail(email)) {
    Swal.fire({
      icon: 'warning',
      title: 'Atención',
      text: 'Por favor, ingresá un email válido',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  if (horarioId === "") {
    Swal.fire({
      icon: 'warning',
      title: 'Atención',
      text: 'Por favor, seleccioná un horario',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  try {
    const horario = buscarHorarioPorId(horarios, horarioId);
    
    if (!horario) {
      throw new Error('Horario no encontrado');
    }
    
    if (!horario.disponible) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Ese horario ya está reservado',
        confirmButtonColor: '#4CAF50'
      });
      return;
    }
    
    horario.disponible = false;
    horario.reserva = formatearReserva(nombreCompleto, telefono, email);
    
    guardarEnStorage(horarios);
    
    await Swal.fire({
      icon: 'success',
      title: '¡Reserva confirmada!',
      html: `
        <p><strong>${nombreCompleto}</strong></p>
        <p>Cancha ${horario.cancha} - ${horario.hora}</p>
        <p>Te enviamos la confirmación a ${email}</p>
      `,
      confirmButtonColor: '#4CAF50'
    });
    
    formulario.reset();
    horarioSelect.disabled = true;
    mostrarHorarios();
    actualizarSelectHorarios();
    
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Ocurrió un error al procesar la reserva',
      confirmButtonColor: '#4CAF50'
    });
  }
};

// Editar reserva
const editarReserva = async (horarioId) => {
  const horario = buscarHorarioPorId(horarios, horarioId);
  
  if (!horario || horario.disponible) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'No se puede editar esta reserva',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  const { value: formValues } = await Swal.fire({
    title: 'Editar Reserva',
    html: `
      <input id="swal-nombre" class="swal2-input" placeholder="Nombre completo" value="${horario.reserva.nombreCompleto}">
      <input id="swal-telefono" class="swal2-input" placeholder="Teléfono" value="${horario.reserva.telefono}">
      <input id="swal-email" class="swal2-input" placeholder="Email" value="${horario.reserva.email}">
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: 'Guardar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#4CAF50',
    preConfirm: () => {
      const nombre = document.getElementById('swal-nombre').value.trim();
      const telefono = document.getElementById('swal-telefono').value.trim();
      const email = document.getElementById('swal-email').value.trim();
      
      if (!nombre || !validarTelefono(telefono) || !validarEmail(email)) {
        Swal.showValidationMessage('Por favor, completá todos los campos correctamente');
        return false;
      }
      
      return { nombre, telefono, email };
    }
  });
  
  if (formValues) {
    horario.reserva = formatearReserva(formValues.nombre, formValues.telefono, formValues.email);
    guardarEnStorage(horarios);
    mostrarHorarios();
    
    Swal.fire({
      icon: 'success',
      title: 'Reserva actualizada',
      text: 'Los datos se modificaron correctamente',
      confirmButtonColor: '#4CAF50'
    });
  }
};

// Cancelar reserva
const cancelarReserva = async (horarioId) => {
  const resultado = await Swal.fire({
    title: '¿Estás seguro?',
    text: 'Esta acción cancelará la reserva',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Sí, cancelar',
    cancelButtonText: 'No'
  });
  
  if (resultado.isConfirmed) {
    const horario = buscarHorarioPorId(horarios, horarioId);
    
    if (horario) {
      horario.disponible = true;
      horario.reserva = null;
      
      guardarEnStorage(horarios);
      mostrarHorarios();
      actualizarSelectHorarios();
      
      Swal.fire({
        icon: 'success',
        title: 'Reserva cancelada',
        text: 'El horario quedó disponible nuevamente',
        confirmButtonColor: '#4CAF50'
      });
    }
  }
};

// Vaciar toda la agenda
const vaciarAgenda = async () => {
  const horariosOcupados = filtrarOcupados(horarios);
  
  if (horariosOcupados.length === 0) {
    Swal.fire({
      icon: 'info',
      title: 'Información',
      text: 'No hay reservas para cancelar',
      confirmButtonColor: '#4CAF50'
    });
    return;
  }
  
  const resultado = await Swal.fire({
    title: '¿Vaciar toda la agenda?',
    text: `Se cancelarán ${horariosOcupados.length} reserva(s)`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Sí, vaciar',
    cancelButtonText: 'Cancelar'
  });
  
  if (resultado.isConfirmed) {
    horarios.forEach(horario => {
      horario.disponible = true;
      horario.reserva = null;
    });
    
    guardarEnStorage(horarios);
    mostrarHorarios();
    actualizarSelectHorarios();
    
    Swal.fire({
      icon: 'success',
      title: 'Agenda vaciada',
      text: 'Todas las reservas fueron canceladas',
      confirmButtonColor: '#4CAF50'
    });
  }
};

// Event listeners
formulario.addEventListener("submit", reservarTurno);
canchaSelect.addEventListener("change", actualizarSelectHorarios);
btnVaciarAgenda.addEventListener("click", vaciarAgenda);

// Inicializar aplicación
cargarDatos();
