// Estado de la aplicación
let currentUser = null;
let profesores = [];
let clases = [];
let evaluaciones = []; // Evaluaciones de profesores por alumnos
let evaluacionesAlumnos = []; // Evaluaciones de alumnos por profesores
let currentProfesorId = null;
let currentClaseId = null;
let currentAlumnoId = null;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
    checkAuth();
});

// Cargar datos del localStorage
function loadData() {
    const savedProfesores = localStorage.getItem('profesores');
    const savedClases = localStorage.getItem('clases');
    const savedEvaluaciones = localStorage.getItem('evaluaciones');
    const savedEvaluacionesAlumnos = localStorage.getItem('evaluacionesAlumnos');
    const savedUsers = localStorage.getItem('users');

    if (savedProfesores) profesores = JSON.parse(savedProfesores);
    if (savedClases) clases = JSON.parse(savedClases);
    if (savedEvaluaciones) evaluaciones = JSON.parse(savedEvaluaciones);
    if (savedEvaluacionesAlumnos) evaluacionesAlumnos = JSON.parse(savedEvaluacionesAlumnos);
    if (savedUsers) {
        const users = JSON.parse(savedUsers);
        // Si hay usuarios pero no profesores, crear profesores desde usuarios
        if (users.length > 0 && profesores.length === 0) {
            profesores = users.filter(u => u.tipoUsuario === 'profesor');
        }
    }
}

// Guardar datos en localStorage
function saveData() {
    localStorage.setItem('profesores', JSON.stringify(profesores));
    localStorage.setItem('clases', JSON.stringify(clases));
    localStorage.setItem('evaluaciones', JSON.stringify(evaluaciones));
    localStorage.setItem('evaluacionesAlumnos', JSON.stringify(evaluacionesAlumnos));
}

// Setup Event Listeners
function setupEventListeners() {
    // Tabs de autenticación
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            switchTab(tab);
        });
    });

    // Formularios
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('userType').addEventListener('change', handleUserTypeChange);
    document.getElementById('agendarForm').addEventListener('submit', handleAgendarClase);
    document.getElementById('evaluarForm').addEventListener('submit', handleEvaluar);
    const evaluarAlumnoForm = document.getElementById('evaluarAlumnoForm');
    if (evaluarAlumnoForm) {
        evaluarAlumnoForm.addEventListener('submit', handleEvaluarAlumno);
    }
    const disponibilidadForm = document.getElementById('disponibilidadForm');
    if (disponibilidadForm) {
        disponibilidadForm.addEventListener('submit', handleDisponibilidad);
    }
    const cancelarClaseForm = document.getElementById('cancelarClaseForm');
    if (cancelarClaseForm) {
        cancelarClaseForm.addEventListener('submit', handleConfirmarCancelacion);
    }
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchProfesor').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Navegación del dashboard
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.target.dataset.view;
            switchView(view);
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Modales
    setupModals();

    // Star rating
    setupStarRating();
}

// Cambiar tab de autenticación
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });

    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Form`).classList.add('active');
}

// Cambiar tipo de usuario en registro
function handleUserTypeChange(e) {
    const userType = e.target.value;
    const profesorFields = document.getElementById('profesorFields');
    const profesorFields2 = document.getElementById('profesorFields2');
    const alumnoFields = document.getElementById('alumnoFields');

    if (userType === 'profesor') {
        profesorFields.style.display = 'block';
        profesorFields2.style.display = 'block';
        alumnoFields.style.display = 'none';
    } else if (userType === 'alumno') {
        profesorFields.style.display = 'none';
        profesorFields2.style.display = 'none';
        alumnoFields.style.display = 'block';
    } else {
        profesorFields.style.display = 'none';
        profesorFields2.style.display = 'none';
        alumnoFields.style.display = 'none';
    }
}

// Manejar login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.contraseña === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard();
    } else {
        alert('Email o contraseña incorrectos');
    }
}

// Manejar registro
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const userType = document.getElementById('userType').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Este email ya está registrado');
        return;
    }

    const newUser = {
        idUsuario: Date.now().toString(),
        nombre: name,
        email: email,
        contraseña: password,
        tipoUsuario: userType
    };

    if (userType === 'profesor') {
        newUser.especialidad = document.getElementById('especialidad').value;
        newUser.tarifaPorHora = parseFloat(document.getElementById('tarifaPorHora').value) || 0;
        newUser.disponibilidad = [];
        newUser.reputación = 0;
        profesores.push(newUser);
    } else if (userType === 'alumno') {
        newUser.nivelEducativo = document.getElementById('nivelEducativo').value;
        newUser.preferencias = [];
        newUser.historialClases = [];
    }

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    saveData();

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showDashboard();
}

// Verificar autenticación
function checkAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

// Mostrar dashboard
function showDashboard() {
    document.getElementById('authContainer').style.display = 'none';
    document.getElementById('dashboardContainer').style.display = 'block';
    
    document.getElementById('userName').textContent = currentUser.nombre;

    if (currentUser.tipoUsuario === 'alumno') {
        document.getElementById('studentDashboard').style.display = 'block';
        document.getElementById('teacherDashboard').style.display = 'none';
        loadStudentDashboard();
    } else {
        document.getElementById('studentDashboard').style.display = 'none';
        document.getElementById('teacherDashboard').style.display = 'block';
        loadTeacherDashboard();
    }
}

// Cargar dashboard de estudiante
function loadStudentDashboard() {
    loadProfesores();
    loadMisClases();
    loadHistorial();
}

// Cargar profesores
function loadProfesores(filter = '') {
    const profesoresList = document.getElementById('profesoresList');
    profesoresList.innerHTML = '';

    let filteredProfesores = profesores;
    if (filter) {
        filteredProfesores = profesores.filter(p => 
            p.nombre.toLowerCase().includes(filter.toLowerCase()) ||
            p.especialidad?.toLowerCase().includes(filter.toLowerCase())
        );
    }

    if (filteredProfesores.length === 0) {
        profesoresList.innerHTML = '<p>No se encontraron profesores</p>';
        return;
    }

    filteredProfesores.forEach(profesor => {
        const card = createProfesorCard(profesor);
        profesoresList.appendChild(card);
    });
}

// Crear tarjeta de profesor
function createProfesorCard(profesor) {
    const card = document.createElement('div');
    card.className = 'profesor-card';

    const promedio = calcularPromedioProfesor(profesor.idUsuario);
    const estrellas = '★'.repeat(Math.round(promedio)) + '☆'.repeat(5 - Math.round(promedio));

    card.innerHTML = `
        <div class="profesor-header">
            <div class="profesor-name">${profesor.nombre}</div>
            <div class="profesor-rating">
                <span class="stars">${estrellas}</span>
                <span>${promedio.toFixed(1)}</span>
            </div>
        </div>
        <div class="profesor-info">
            <p><strong>Especialidad:</strong> ${profesor.especialidad || 'N/A'}</p>
            <p><strong>Tarifa:</strong> $${profesor.tarifaPorHora || 0}/hora</p>
            <p><strong>Email:</strong> ${profesor.email}</p>
        </div>
        <div class="profesor-actions">
            <button class="btn btn-primary" onclick="abrirModalAgendar('${profesor.idUsuario}')">Agendar Clase</button>
        </div>
    `;

    return card;
}

// Calcular promedio de profesor
function calcularPromedioProfesor(profesorId) {
    const profEvaluaciones = evaluaciones.filter(e => e.idProfesor === profesorId);
    if (profEvaluaciones.length === 0) return 0;
    const suma = profEvaluaciones.reduce((acc, e) => acc + e.puntaje, 0);
    return suma / profEvaluaciones.length;
}

// Buscar profesores
function handleSearch() {
    const searchTerm = document.getElementById('searchProfesor').value;
    loadProfesores(searchTerm);
}

// Cambiar vista
function switchView(viewName) {
    // Ocultar todas las vistas
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar vista seleccionada
    document.getElementById(`${viewName}View`).classList.add('active');
    document.querySelector(`[data-view="${viewName}"]`).classList.add('active');
    
    // Si es la vista de disponibilidad, cargar los datos
    if (viewName === 'disponibilidad' && currentUser && currentUser.tipoUsuario === 'profesor') {
        loadDisponibilidad();
    }
}

// Abrir modal de agendar
function abrirModalAgendar(profesorId) {
    currentProfesorId = profesorId;
    const profesor = profesores.find(p => p.idUsuario === profesorId);
    const disponibilidadInfo = document.getElementById('disponibilidadProfesorInfo');
    
    // Mostrar disponibilidad del profesor
    if (profesor && profesor.disponibilidad && profesor.disponibilidad.length > 0) {
        const diasNombres = {
            'lunes': 'Lunes',
            'martes': 'Martes',
            'miercoles': 'Miércoles',
            'jueves': 'Jueves',
            'viernes': 'Viernes',
            'sabado': 'Sábado',
            'domingo': 'Domingo'
        };
        
        let disponibilidadHTML = '<div class="disponibilidad-profesor"><h3>📅 Disponibilidad del Profesor</h3><ul>';
        profesor.disponibilidad.forEach(disp => {
            const diaNombre = diasNombres[disp.dia] || disp.dia;
            disponibilidadHTML += `<li><strong>${diaNombre}:</strong> ${disp.horaInicio} - ${disp.horaFin}</li>`;
        });
        disponibilidadHTML += '</ul></div>';
        disponibilidadInfo.innerHTML = disponibilidadHTML;
    } else {
        disponibilidadInfo.innerHTML = '<div class="disponibilidad-profesor"><p>⚠️ Este profesor no ha configurado su disponibilidad aún.</p></div>';
    }
    
    document.getElementById('agendarModal').classList.add('active');
    // Establecer fecha mínima como hoy
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fechaClase').setAttribute('min', today);
}

// Manejar agendamiento de clase
function handleAgendarClase(e) {
    e.preventDefault();
    const fecha = document.getElementById('fechaClase').value;
    const hora = document.getElementById('horaClase').value;
    const duracion = parseFloat(document.getElementById('duracionClase').value);
    const esClasePrueba = document.getElementById('esClasePrueba').checked;

    const nuevaClase = {
        idClase: Date.now().toString(),
        idAlumno: currentUser.idUsuario,
        idProfesor: currentProfesorId,
        fecha: fecha,
        hora: hora,
        duracion: duracion,
        estado: 'pending', // Pendiente de confirmación del profesor
        esClasePrueba: esClasePrueba,
        fechaCreacion: new Date().toISOString()
    };

    clases.push(nuevaClase);
    saveData();
    localStorage.setItem('clases', JSON.stringify(clases));

    // Obtener información del profesor para el mensaje
    const profesor = profesores.find(p => p.idUsuario === currentProfesorId);
    let mensaje = 'Solicitud de clase enviada. Esperando confirmación del profesor.';
    
    if (profesor && profesor.disponibilidad && profesor.disponibilidad.length > 0) {
        const diasNombres = {
            'lunes': 'Lunes',
            'martes': 'Martes',
            'miercoles': 'Miércoles',
            'jueves': 'Jueves',
            'viernes': 'Viernes',
            'sabado': 'Sábado',
            'domingo': 'Domingo'
        };
        
        mensaje += '\n\n📅 Recuerde que el profesor ' + profesor.nombre + ' solo trabaja en los siguientes horarios:\n\n';
        profesor.disponibilidad.forEach(disp => {
            const diaNombre = diasNombres[disp.dia] || disp.dia;
            mensaje += `• ${diaNombre}: ${disp.horaInicio} - ${disp.horaFin}\n`;
        });
    }

    cerrarModal('agendarModal');
    loadMisClases();
    alert(mensaje);
}

// Cargar mis clases (estudiante)
function loadMisClases() {
    const misClasesList = document.getElementById('misClasesList');
    misClasesList.innerHTML = '';

    const misClases = clases.filter(c => 
        c.idAlumno === currentUser.idUsuario && 
        (c.estado === 'pending' || c.estado === 'scheduled' || c.estado === 'in-progress')
    );

    if (misClases.length === 0) {
        misClasesList.innerHTML = '<p>No tienes clases programadas</p>';
        return;
    }

    misClases.forEach(clase => {
        const profesor = profesores.find(p => p.idUsuario === clase.idProfesor);
        const card = createClaseCard(clase, profesor, 'student');
        misClasesList.appendChild(card);
    });
}

// Cargar historial (estudiante)
function loadHistorial() {
    const historialList = document.getElementById('historialList');
    historialList.innerHTML = '';

    // Incluir clases completadas y canceladas en el historial
    const historial = clases.filter(c => 
        c.idAlumno === currentUser.idUsuario && 
        (c.estado === 'completed' || c.estado === 'cancelled')
    );

    if (historial.length === 0) {
        historialList.innerHTML = '<p>No tienes clases en tu historial</p>';
        return;
    }

    historial.forEach(clase => {
        const profesor = profesores.find(p => p.idUsuario === clase.idProfesor);
        const card = createClaseCard(clase, profesor, 'student', true);
        historialList.appendChild(card);
    });
}

// Crear tarjeta de clase
function createClaseCard(clase, profesor, userType, isHistorial = false) {
    const card = document.createElement('div');
    card.className = 'clase-card';

    const estadoLabels = {
        'pending': { text: 'Pendiente de confirmación', class: 'status-pending' },
        'scheduled': { text: 'Programada', class: 'status-scheduled' },
        'in-progress': { text: 'En Curso', class: 'status-in-progress' },
        'completed': { text: 'Completada', class: 'status-completed' },
        'cancelled': { text: 'Cancelada', class: 'status-cancelled' }
    };

    const estado = estadoLabels[clase.estado] || estadoLabels['scheduled'];

    let actionsHTML = '';
    if (userType === 'student' && isHistorial) {
        const yaEvaluado = evaluaciones.some(e => e.idClase === clase.idClase && e.idAlumno === currentUser.idUsuario);
        if (!yaEvaluado) {
            actionsHTML = `<button class="btn btn-success" onclick="abrirModalEvaluar('${clase.idClase}', '${clase.idProfesor}')">Evaluar Profesor</button>`;
        }
    } else if (userType === 'teacher') {
        if (clase.estado === 'pending') {
            // Verificar si ya fue aceptada (no debería pasar, pero por seguridad)
            if (!clase.aceptada) {
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const alumno = users.find(u => u.idUsuario === clase.idAlumno);
                const promedioAlumno = calcularPromedioAlumno(clase.idAlumno);
                const estrellasAlumno = '★'.repeat(Math.round(promedioAlumno)) + '☆'.repeat(5 - Math.round(promedioAlumno));
                
                actionsHTML = `
                    <button class="btn btn-info" onclick="verInfoAlumno('${clase.idAlumno}')">Ver Info Alumno (${promedioAlumno.toFixed(1)} ${estrellasAlumno})</button>
                    <button class="btn btn-success" onclick="aceptarClase('${clase.idClase}')">Aceptar</button>
                    <button class="btn btn-danger" onclick="cancelarClase('${clase.idClase}')">Rechazar</button>
                `;
            }
        } else if (clase.estado === 'scheduled') {
            actionsHTML = `
                <button class="btn btn-primary" onclick="iniciarClase('${clase.idClase}')">Iniciar Clase</button>
                <button class="btn btn-danger" onclick="cancelarClase('${clase.idClase}')">Cancelar</button>
            `;
        } else if (clase.estado === 'in-progress') {
            actionsHTML = `<button class="btn btn-success" onclick="finalizarClase('${clase.idClase}')">Finalizar Clase</button>`;
        } else if (clase.estado === 'completed') {
            // Permitir evaluar al alumno después de completar la clase
            const yaEvaluado = evaluacionesAlumnos.some(e => e.idClase === clase.idClase && e.idProfesor === currentUser.idUsuario);
            if (!yaEvaluado) {
                actionsHTML = `<button class="btn btn-success" onclick="abrirModalEvaluarAlumno('${clase.idClase}', '${clase.idAlumno}')">Evaluar Alumno</button>`;
            }
        }
    }

    // Mostrar comentario de cancelación si existe
    let comentarioCancelacionHTML = '';
    if (clase.estado === 'cancelled' && clase.comentarioCancelacion) {
        const fechaCancelacion = clase.fechaCancelacion ? 
            new Date(clase.fechaCancelacion).toLocaleDateString('es-ES') : '';
        comentarioCancelacionHTML = `
            <div class="comentario-cancelacion">
                <p><strong>⚠️ Motivo de cancelación:</strong></p>
                <p>${clase.comentarioCancelacion}</p>
                ${fechaCancelacion ? `<p class="fecha-cancelacion"><small>Cancelada el ${fechaCancelacion}</small></p>` : ''}
            </div>
        `;
    }
    
    card.innerHTML = `
        <div class="clase-info">
            <h3>${profesor ? profesor.nombre : 'Profesor no encontrado'}</h3>
            <p><strong>Fecha:</strong> ${formatearFecha(clase.fecha)}</p>
            <p><strong>Hora:</strong> ${clase.hora}</p>
            <p><strong>Duración:</strong> ${clase.duracion} horas</p>
            ${clase.esClasePrueba ? '<p><strong>Clase de Prueba</strong></p>' : ''}
            ${comentarioCancelacionHTML}
        </div>
        <div>
            <span class="clase-status ${estado.class}">${estado.text}</span>
        </div>
        <div class="clase-actions">
            ${actionsHTML}
        </div>
    `;

    return card;
}

// Formatear fecha
function formatearFecha(fecha) {
    // La fecha viene en formato YYYY-MM-DD del input date
    // Para evitar problemas de zona horaria, la parseamos manualmente
    if (fecha && fecha.includes('-')) {
        const [year, month, day] = fecha.split('-');
        // Crear fecha en zona horaria local sin conversión UTC
        const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        return date.toLocaleDateString('es-ES', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
    // Fallback si la fecha viene en otro formato
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Cargar dashboard de profesor
function loadTeacherDashboard() {
    loadTeacherClases();
    loadEvaluaciones();
    loadEstadisticas();
    loadDisponibilidad();
}

// Cargar clases del profesor
function loadTeacherClases() {
    const teacherClasesList = document.getElementById('teacherClasesList');
    teacherClasesList.innerHTML = '';

    // Mostrar todas las clases del profesor (incluyendo completadas para poder evaluar)
    const teacherClases = clases.filter(c => c.idProfesor === currentUser.idUsuario);

    if (teacherClases.length === 0) {
        teacherClasesList.innerHTML = '<p>No tienes clases programadas</p>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    teacherClases.forEach(clase => {
        const alumno = users.find(u => u.idUsuario === clase.idAlumno);
        const card = createClaseCard(clase, alumno, 'teacher');
        teacherClasesList.appendChild(card);
    });
}

// Aceptar clase
function aceptarClase(claseId) {
    const clase = clases.find(c => c.idClase === claseId);
    if (clase) {
        clase.estado = 'scheduled'; // Cambiar de pending a scheduled cuando se acepta
        clase.aceptada = true;
        saveData();
        localStorage.setItem('clases', JSON.stringify(clases));
        loadTeacherClases();
        alert('Clase aceptada. El estudiante será notificado.');
    }
}

// Variable global para guardar el ID de la clase a cancelar
let claseACancelarId = null;

// Abrir modal para cancelar clase
function cancelarClase(claseId) {
    claseACancelarId = claseId;
    document.getElementById('comentarioCancelacion').value = '';
    document.getElementById('cancelarClaseModal').classList.add('active');
}

// Confirmar cancelación con comentario
function handleConfirmarCancelacion(e) {
    e.preventDefault();
    const comentario = document.getElementById('comentarioCancelacion').value;
    
    if (!comentario.trim()) {
        alert('Por favor, ingresa un motivo para la cancelación');
        return;
    }
    
    const clase = clases.find(c => c.idClase === claseACancelarId);
    if (clase) {
        clase.estado = 'cancelled';
        clase.comentarioCancelacion = comentario;
        clase.fechaCancelacion = new Date().toISOString();
        clase.canceladaPor = currentUser.idUsuario; // Guardar quién canceló
        
        saveData();
        localStorage.setItem('clases', JSON.stringify(clases));
        
        cerrarModal('cancelarClaseModal');
        
        // Recargar vistas según el tipo de usuario
        if (currentUser.tipoUsuario === 'profesor') {
            loadTeacherClases();
        } else {
            loadMisClases();
            loadHistorial();
        }
        
        alert('Clase cancelada exitosamente. El alumno será notificado.');
        claseACancelarId = null;
    }
}

// Iniciar clase
function iniciarClase(claseId) {
    const clase = clases.find(c => c.idClase === claseId);
    if (clase) {
        clase.estado = 'in-progress';
        saveData();
        localStorage.setItem('clases', JSON.stringify(clases));
        loadTeacherClases();
        alert('Clase iniciada');
    }
}

// Finalizar clase
function finalizarClase(claseId) {
    if (confirm('¿Deseas finalizar esta clase?')) {
        const clase = clases.find(c => c.idClase === claseId);
        if (clase) {
            clase.estado = 'completed';
            saveData();
            localStorage.setItem('clases', JSON.stringify(clases));
            loadTeacherClases();
            loadEstadisticas();
            alert('Clase finalizada. El estudiante podrá evaluarte.');
        }
    }
}

// Abrir modal de evaluar
function abrirModalEvaluar(claseId, profesorId) {
    currentClaseId = claseId;
    currentProfesorId = profesorId;
    document.getElementById('ratingValue').value = 0;
    document.getElementById('comentarioEvaluacion').value = '';
    resetStars();
    document.getElementById('evaluarModal').classList.add('active');
    // Reconfigurar los listeners de las estrellas cuando se abre el modal
    setTimeout(() => {
        attachStarListeners();
    }, 100);
}

// Setup star rating
function setupStarRating() {
    // Esta función se llama al inicio, pero también configuramos los listeners cuando se abre el modal
    attachStarListeners();
}

// Adjuntar listeners a las estrellas
function attachStarListeners() {
    const starRating = document.querySelector('.star-rating');
    if (!starRating) return;
    
    // Usar event delegation para manejar clicks y hovers
    // Remover listeners anteriores
    const newStarRating = starRating.cloneNode(true);
    starRating.parentNode.replaceChild(newStarRating, starRating);
    
    // Agregar listeners usando event delegation
    const stars = newStarRating.querySelectorAll('.star');
    stars.forEach(star => {
        star.addEventListener('click', function(e) {
            e.stopPropagation();
            const rating = parseInt(this.dataset.rating);
            setRating(rating);
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.dataset.rating);
            highlightStars(rating);
        });
    });
    
    // Restaurar cuando el mouse sale del contenedor
    newStarRating.addEventListener('mouseleave', function() {
        const currentRating = parseInt(document.getElementById('ratingValue').value) || 0;
        highlightStars(currentRating);
    });
}

// Set rating
function setRating(rating) {
    document.getElementById('ratingValue').value = rating;
    highlightStars(rating);
}

// Resaltar estrellas según el rating
function highlightStars(rating) {
    const stars = document.querySelectorAll('.star-rating .star');
    stars.forEach((star) => {
        const starRating = parseInt(star.dataset.rating);
        if (starRating <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Reset stars
function resetStars() {
    document.querySelectorAll('.star-rating .star').forEach(star => {
        star.classList.remove('active');
    });
}

// Manejar evaluación
function handleEvaluar(e) {
    e.preventDefault();
    const puntaje = parseInt(document.getElementById('ratingValue').value);
    const comentario = document.getElementById('comentarioEvaluacion').value;

    if (puntaje === 0) {
        alert('Por favor selecciona una calificación');
        return;
    }

    const nuevaEvaluacion = {
        idEvaluacion: Date.now().toString(),
        idClase: currentClaseId,
        idAlumno: currentUser.idUsuario,
        idProfesor: currentProfesorId,
        puntaje: puntaje,
        comentario: comentario,
        fecha: new Date().toISOString()
    };

    evaluaciones.push(nuevaEvaluacion);
    saveData();
    localStorage.setItem('evaluaciones', JSON.stringify(evaluaciones));

    // Actualizar reputación del profesor
    const profesor = profesores.find(p => p.idUsuario === currentProfesorId);
    if (profesor) {
        profesor.reputación = calcularPromedioProfesor(currentProfesorId);
    }
    saveData();

    cerrarModal('evaluarModal');
    loadHistorial();
    alert('Evaluación enviada exitosamente');
}

// Cargar evaluaciones del profesor
function loadEvaluaciones() {
    const evaluacionesList = document.getElementById('evaluacionesList');
    evaluacionesList.innerHTML = '';

    const profEvaluaciones = evaluaciones.filter(e => e.idProfesor === currentUser.idUsuario);

    if (profEvaluaciones.length === 0) {
        evaluacionesList.innerHTML = '<p>No has recibido evaluaciones aún</p>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    profEvaluaciones.forEach(evaluacion => {
        const alumno = users.find(u => u.idUsuario === evaluacion.idAlumno);
        const card = createEvaluacionCard(evaluacion, alumno);
        evaluacionesList.appendChild(card);
    });
}

// Crear tarjeta de evaluación
function createEvaluacionCard(evaluacion, alumno) {
    const card = document.createElement('div');
    card.className = 'evaluacion-card';

    const estrellas = '★'.repeat(evaluacion.puntaje) + '☆'.repeat(5 - evaluacion.puntaje);
    const fecha = new Date(evaluacion.fecha).toLocaleDateString('es-ES');

    card.innerHTML = `
        <div class="evaluacion-header">
            <div>
                <strong>${alumno ? alumno.nombre : 'Alumno'}</strong>
                <div class="evaluacion-rating">
                    <span class="stars">${estrellas}</span>
                </div>
            </div>
            <div class="evaluacion-date">${fecha}</div>
        </div>
        <div class="evaluacion-comentario">${evaluacion.comentario || 'Sin comentario'}</div>
    `;

    return card;
}

// Cargar estadísticas
function loadEstadisticas() {
    const statsContent = document.getElementById('estadisticasContent');
    
    const totalClases = clases.filter(c => c.idProfesor === currentUser.idUsuario).length;
    const clasesCompletadas = clases.filter(c => 
        c.idProfesor === currentUser.idUsuario && c.estado === 'completed'
    ).length;
    const promedioRating = calcularPromedioProfesor(currentUser.idUsuario);
    const totalEvaluaciones = evaluaciones.filter(e => e.idProfesor === currentUser.idUsuario).length;

    statsContent.innerHTML = `
        <div class="stat-card">
            <div class="stat-value">${totalClases}</div>
            <div class="stat-label">Total de Clases</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${clasesCompletadas}</div>
            <div class="stat-label">Clases Completadas</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${promedioRating.toFixed(1)}</div>
            <div class="stat-label">Calificación Promedio</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${totalEvaluaciones}</div>
            <div class="stat-label">Total Evaluaciones</div>
        </div>
    `;
}

// Setup modales
function setupModals() {
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            cerrarModal(modal.id);
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            cerrarModal(e.target.id);
        }
    });
}

// Cerrar modal
function cerrarModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Logout
function handleLogout() {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        document.getElementById('authContainer').style.display = 'flex';
        document.getElementById('dashboardContainer').style.display = 'none';
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
    }
}

// Calcular promedio de calificaciones de un alumno
function calcularPromedioAlumno(alumnoId) {
    const alumnoEvaluaciones = evaluacionesAlumnos.filter(e => e.idAlumno === alumnoId);
    if (alumnoEvaluaciones.length === 0) return 0;
    const suma = alumnoEvaluaciones.reduce((acc, e) => acc + e.puntaje, 0);
    return suma / alumnoEvaluaciones.length;
}

// Ver información del alumno
function verInfoAlumno(alumnoId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const alumno = users.find(u => u.idUsuario === alumnoId);
    if (!alumno) {
        alert('Alumno no encontrado');
        return;
    }

    const promedio = calcularPromedioAlumno(alumnoId);
    const estrellas = '★'.repeat(Math.round(promedio)) + '☆'.repeat(5 - Math.round(promedio));
    const evaluacionesAlumno = evaluacionesAlumnos.filter(e => e.idAlumno === alumnoId);
    const totalClases = clases.filter(c => c.idAlumno === alumnoId && c.estado === 'completed').length;

    const content = document.getElementById('infoAlumnoContent');
    content.innerHTML = `
        <div class="alumno-info">
            <h3>${alumno.nombre}</h3>
            <p><strong>Email:</strong> ${alumno.email}</p>
            <p><strong>Nivel Educativo:</strong> ${alumno.nivelEducativo || 'No especificado'}</p>
            <div class="rating-info">
                <p><strong>Calificación Promedio:</strong> ${promedio.toFixed(1)} ${estrellas}</p>
                <p><strong>Total de Evaluaciones:</strong> ${evaluacionesAlumno.length}</p>
                <p><strong>Clases Completadas:</strong> ${totalClases}</p>
            </div>
            ${evaluacionesAlumno.length > 0 ? `
                <div class="evaluaciones-alumno">
                    <h4>Evaluaciones Recibidas:</h4>
                    ${evaluacionesAlumno.map(e => {
                        const prof = users.find(u => u.idUsuario === e.idProfesor);
                        const estrellasEval = '★'.repeat(e.puntaje) + '☆'.repeat(5 - e.puntaje);
                        return `
                            <div class="evaluacion-item">
                                <p><strong>${prof ? prof.nombre : 'Profesor'}</strong> - ${estrellasEval}</p>
                                <p>${e.comentario || 'Sin comentario'}</p>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : '<p>Este alumno aún no tiene evaluaciones.</p>'}
        </div>
    `;

    document.getElementById('infoAlumnoModal').classList.add('active');
}

// Abrir modal para evaluar alumno
function abrirModalEvaluarAlumno(claseId, alumnoId) {
    currentClaseId = claseId;
    currentAlumnoId = alumnoId;
    document.getElementById('ratingAlumnoValue').value = 0;
    document.getElementById('comentarioEvaluacionAlumno').value = '';
    resetStarsAlumno();
    document.getElementById('evaluarAlumnoModal').classList.add('active');
    setTimeout(() => {
        attachStarListenersAlumno();
    }, 100);
}

// Reset stars para evaluación de alumno
function resetStarsAlumno() {
    document.querySelectorAll('.star-rating-alumno .star').forEach(star => {
        star.classList.remove('active');
    });
}

// Adjuntar listeners para estrellas de evaluación de alumno
function attachStarListenersAlumno() {
    const starRating = document.querySelector('.star-rating-alumno');
    if (!starRating) return;
    
    const newStarRating = starRating.cloneNode(true);
    starRating.parentNode.replaceChild(newStarRating, starRating);
    
    const stars = newStarRating.querySelectorAll('.star');
    stars.forEach(star => {
        star.addEventListener('click', function(e) {
            e.stopPropagation();
            const rating = parseInt(this.dataset.rating);
            setRatingAlumno(rating);
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.dataset.rating);
            highlightStarsAlumno(rating);
        });
    });
    
    newStarRating.addEventListener('mouseleave', function() {
        const currentRating = parseInt(document.getElementById('ratingAlumnoValue').value) || 0;
        highlightStarsAlumno(currentRating);
    });
}

// Set rating para alumno
function setRatingAlumno(rating) {
    document.getElementById('ratingAlumnoValue').value = rating;
    highlightStarsAlumno(rating);
}

// Resaltar estrellas para evaluación de alumno
function highlightStarsAlumno(rating) {
    const stars = document.querySelectorAll('.star-rating-alumno .star');
    stars.forEach((star) => {
        const starRating = parseInt(star.dataset.rating);
        if (starRating <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Manejar evaluación de alumno
function handleEvaluarAlumno(e) {
    e.preventDefault();
    const puntaje = parseInt(document.getElementById('ratingAlumnoValue').value);
    const comentario = document.getElementById('comentarioEvaluacionAlumno').value;

    if (puntaje === 0) {
        alert('Por favor selecciona una calificación');
        return;
    }

    const nuevaEvaluacion = {
        idEvaluacion: Date.now().toString(),
        idClase: currentClaseId,
        idAlumno: currentAlumnoId,
        idProfesor: currentUser.idUsuario,
        puntaje: puntaje,
        comentario: comentario,
        fecha: new Date().toISOString()
    };

    evaluacionesAlumnos.push(nuevaEvaluacion);
    saveData();
    localStorage.setItem('evaluacionesAlumnos', JSON.stringify(evaluacionesAlumnos));

    cerrarModal('evaluarAlumnoModal');
    loadTeacherClases();
    alert('Evaluación enviada exitosamente');
}

// Manejar disponibilidad
function handleDisponibilidad(e) {
    e.preventDefault();
    const diasSeleccionados = [];
    const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    
    dias.forEach(dia => {
        const checkbox = document.getElementById(`dia-${dia}`);
        if (checkbox && checkbox.checked) {
            const horaInicio = document.getElementById(`hora-inicio-${dia}`).value;
            const horaFin = document.getElementById(`hora-fin-${dia}`).value;
            if (horaInicio && horaFin) {
                diasSeleccionados.push({
                    dia: dia,
                    horaInicio: horaInicio,
                    horaFin: horaFin
                });
            }
        }
    });

    if (diasSeleccionados.length === 0) {
        alert('Por favor selecciona al menos un día con horarios');
        return;
    }

    // Guardar disponibilidad en el perfil del profesor
    const profesor = profesores.find(p => p.idUsuario === currentUser.idUsuario);
    if (profesor) {
        profesor.disponibilidad = diasSeleccionados;
        saveData();
        alert('Disponibilidad guardada exitosamente');
    }
}

// Cargar disponibilidad
function loadDisponibilidad() {
    const profesor = profesores.find(p => p.idUsuario === currentUser.idUsuario);
    const horariosContainer = document.getElementById('horariosContainer');
    
    if (!horariosContainer) return;
    
    horariosContainer.innerHTML = '';
    
    const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    
    dias.forEach(dia => {
        const checkbox = document.getElementById(`dia-${dia}`);
        const horarioDiv = document.createElement('div');
        horarioDiv.className = 'horario-dia';
        horarioDiv.id = `horario-${dia}`;
        horarioDiv.style.display = 'none';
        
        horarioDiv.innerHTML = `
            <label>Hora inicio:</label>
            <input type="time" id="hora-inicio-${dia}">
            <label>Hora fin:</label>
            <input type="time" id="hora-fin-${dia}">
        `;
        
        horariosContainer.appendChild(horarioDiv);
        
        if (checkbox) {
            checkbox.addEventListener('change', function() {
                horarioDiv.style.display = this.checked ? 'block' : 'none';
            });
        }
    });
    
    // Cargar disponibilidad guardada
    if (profesor && profesor.disponibilidad) {
        profesor.disponibilidad.forEach(disp => {
            const checkbox = document.getElementById(`dia-${disp.dia}`);
            const horarioDiv = document.getElementById(`horario-${disp.dia}`);
            if (checkbox && horarioDiv) {
                checkbox.checked = true;
                horarioDiv.style.display = 'block';
                document.getElementById(`hora-inicio-${disp.dia}`).value = disp.horaInicio;
                document.getElementById(`hora-fin-${disp.dia}`).value = disp.horaFin;
            }
        });
    }
}


