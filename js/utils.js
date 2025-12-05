// =========================
// Funciones auxiliares
// =========================

// Guardar en localStorage
const guardarEnStorage = (horarios) => {
  localStorage.setItem("reservas", JSON.stringify(horarios));
};

// Recuperar de localStorage
const recuperarDeStorage = () => {
  const data = localStorage.getItem("reservas");
  return data ? JSON.parse(data) : null;
};

// Buscar horario por ID usando .find()
const buscarHorarioPorId = (horarios, id) => {
  return horarios.find(horario => horario.id === parseInt(id));
};

// Filtrar horarios disponibles usando .filter()
const filtrarDisponibles = (horarios) => {
  return horarios.filter(horario => horario.disponible);
};

// Filtrar horarios ocupados usando .filter()
const filtrarOcupados = (horarios) => {
  return horarios.filter(horario => !horario.disponible);
};

// Filtrar por cancha usando .filter()
const filtrarPorCancha = (horarios, numeroCancha) => {
  return horarios.filter(horario => horario.cancha === parseInt(numeroCancha));
};

// Obtener lista de canchas únicas usando .map() y Set
const obtenerCanchas = (horarios) => {
  const canchas = horarios.map(horario => horario.cancha);
  return [...new Set(canchas)].sort();
};

// Validar email
const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validar teléfono (10 dígitos)
const validarTelefono = (telefono) => {
  const regex = /^\d{10}$/;
  return regex.test(telefono);
};

// Formatear datos de reserva
const formatearReserva = (nombreCompleto, telefono, email) => {
  return {
    nombreCompleto: nombreCompleto.trim(),
    telefono: telefono.trim(),
    email: email.trim(),
    fecha: new Date().toLocaleString('es-AR')
  };
};
