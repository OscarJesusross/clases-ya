# Clases ya - Plataforma de Clases y Mentorías Personalizadas

Una aplicación web moderna que conecta estudiantes con profesores para clases y mentorías personalizadas, similar a Uber pero para educación.

## 🚀 Despliegue Rápido

Esta aplicación es completamente estática y puede desplegarse fácilmente en:
- **GitHub Pages** (recomendado)
- **Netlify**
- **Vercel**
- Cualquier servidor web estático

## 📋 Características

### Para Estudiantes:
- ✅ Registro e inicio de sesión
- ✅ Búsqueda de profesores por especialidad o nombre
- ✅ Visualización de calificaciones de profesores (sistema de estrellas)
- ✅ Agendamiento de clases personalizadas
- ✅ Visualización de clases programadas
- ✅ Historial de clases completadas y canceladas
- ✅ Evaluación de profesores después de cada clase
- ✅ Ver disponibilidad del profesor antes de agendar

### Para Profesores:
- ✅ Registro con especialidad y tarifa por hora
- ✅ Gestión de clases programadas
- ✅ Aceptar, iniciar, finalizar o cancelar clases
- ✅ Visualización de evaluaciones recibidas
- ✅ Estadísticas de desempeño
- ✅ Evaluación de alumnos después de cada clase
- ✅ Configuración de disponibilidad (días y horarios)
- ✅ Ver calificaciones de alumnos antes de aceptar clases
- ✅ Comentarios al cancelar clases

## 🛠️ Estructura del Proyecto

```
.
├── index.html          # Página principal con toda la interfaz
├── css/
│   └── styles.css     # Estilos de la aplicación
├── js/
│   └── app.js         # Lógica de la aplicación
└── README.md          # Este archivo
```

## 💻 Tecnologías Utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos modernos con diseño responsive
- **JavaScript (Vanilla)**: Lógica de la aplicación sin frameworks
- **LocalStorage**: Almacenamiento local de datos

## 📖 Cómo Usar Localmente

1. **Abrir la aplicación**: Simplemente abre el archivo `index.html` en tu navegador web.

2. **Registrarse**:
   - Haz clic en "Registrarse"
   - Completa el formulario con tus datos
   - Selecciona si eres "Estudiante" o "Profesor"
   - Si eres profesor, completa especialidad y tarifa por hora
   - Si eres estudiante, selecciona tu nivel educativo

3. **Iniciar Sesión**:
   - Ingresa tu email y contraseña
   - Serás redirigido a tu dashboard correspondiente

## 🌐 Desplegar en GitHub Pages

1. Crea una cuenta en [GitHub](https://github.com) si no tienes una
2. Crea un nuevo repositorio (público)
3. Sube todos los archivos del proyecto
4. Ve a Settings > Pages
5. Selecciona la rama `main` y la carpeta `/root`
6. Tu sitio estará disponible en `https://tu-usuario.github.io/nombre-repositorio`

## 🌐 Desplegar en Netlify

1. Ve a [Netlify](https://www.netlify.com) y crea una cuenta
2. Arrastra y suelta la carpeta del proyecto en Netlify
3. ¡Listo! Tu sitio estará disponible inmediatamente

## 📝 Notas Importantes

- Los datos se almacenan localmente en el navegador (LocalStorage)
- Al limpiar los datos del navegador, se perderá toda la información
- Esta es una aplicación de demostración sin backend real
- Para producción, se recomienda implementar un backend con base de datos

## 🔮 Próximas Mejoras Sugeridas

- [ ] Integración con sistema de pagos real
- [ ] Sala virtual integrada (Zoom, Google Meet, etc.)
- [ ] Notificaciones en tiempo real
- [ ] Chat entre estudiantes y profesores
- [ ] Sistema de recordatorios por email
- [ ] Filtros avanzados de búsqueda
- [ ] Perfiles públicos de profesores
- [ ] Calendario integrado

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo.
