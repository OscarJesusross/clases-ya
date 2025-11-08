# 🚀 Guía para Subir tu Aplicación "Clases ya"

## Opción 1: GitHub Pages (Recomendado - GRATIS)

### Paso 1: Crear cuenta en GitHub
1. Ve a [github.com](https://github.com) y crea una cuenta (si no tienes una)

### Paso 2: Crear un repositorio
1. Haz clic en el botón "+" (arriba a la derecha) > "New repository"
2. Nombre del repositorio: `clases-ya` (o el que prefieras)
3. Marca como **Público** (necesario para GitHub Pages gratis)
4. **NO** marques "Initialize with README" (ya tienes uno)
5. Haz clic en "Create repository"

### Paso 3: Subir los archivos
**Opción A - Desde la web de GitHub:**
1. En la página del repositorio, haz clic en "uploading an existing file"
2. Arrastra todos los archivos de tu proyecto:
   - `index.html`
   - Carpeta `css/` con `styles.css`
   - Carpeta `js/` con `app.js`
   - `README.md`
3. Haz clic en "Commit changes"

**Opción B - Desde Git (si tienes Git instalado):**
```bash
# En la carpeta de tu proyecto
git init
git add .
git commit -m "Primera versión de Clases ya"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/clases-ya.git
git push -u origin main
```

### Paso 4: Activar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Haz clic en "Settings" (Configuración)
3. En el menú lateral, busca "Pages"
4. En "Source", selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
5. Haz clic en "Save"
6. Espera unos minutos y tu sitio estará en:
   `https://TU-USUARIO.github.io/clases-ya`

---

## Opción 2: Netlify (MUY FÁCIL - GRATIS)

### Paso 1: Crear cuenta
1. Ve a [netlify.com](https://www.netlify.com)
2. Crea una cuenta (puedes usar GitHub para registrarte)

### Paso 2: Desplegar
1. En el dashboard de Netlify, busca "Add new site" > "Deploy manually"
2. Arrastra toda la carpeta de tu proyecto
3. ¡Listo! Netlify te dará una URL automáticamente como:
   `https://random-name-123.netlify.app`

### Opción alternativa - Desde GitHub:
1. Conecta tu repositorio de GitHub con Netlify
2. Netlify detectará automáticamente los cambios y actualizará el sitio

---

## Opción 3: Vercel (GRATIS)

### Paso 1: Crear cuenta
1. Ve a [vercel.com](https://vercel.com)
2. Crea una cuenta (puedes usar GitHub)

### Paso 2: Desplegar
1. Haz clic en "Add New Project"
2. Importa tu repositorio de GitHub o arrastra la carpeta
3. Vercel detectará automáticamente que es un sitio estático
4. Haz clic en "Deploy"
5. Tu sitio estará en: `https://tu-proyecto.vercel.app`

---

## Opción 4: Surge.sh (GRATIS - Desde terminal)

### Requisito: Tener Node.js instalado

```bash
# Instalar surge globalmente
npm install -g surge

# En la carpeta de tu proyecto
surge

# Te pedirá:
# - Email y contraseña (crear cuenta)
# - Nombre del proyecto (ej: clases-ya.surge.sh)
```

---

## 📋 Comparación Rápida

| Plataforma | Dificultad | Tiempo | URL Personalizada |
|------------|-----------|--------|-------------------|
| **GitHub Pages** | ⭐⭐ Fácil | 5 min | ✅ Sí |
| **Netlify** | ⭐ Muy fácil | 2 min | ✅ Sí |
| **Vercel** | ⭐⭐ Fácil | 3 min | ✅ Sí |
| **Surge** | ⭐⭐⭐ Media | 5 min | ✅ Sí |

---

## 🎯 Recomendación

**Para empezar rápido:** Usa **Netlify** - solo arrastra y suelta
**Para algo más profesional:** Usa **GitHub Pages** - mejor para proyectos

---

## ⚠️ Nota Importante

Como tu aplicación usa **LocalStorage**, cada usuario que la visite tendrá su propia "base de datos" local. Esto significa que:
- ✅ Funciona perfectamente para pruebas
- ✅ Cada persona tiene sus propios datos
- ⚠️ Los datos no se comparten entre usuarios
- ⚠️ Si alguien limpia su navegador, pierde los datos

Para producción real, necesitarías un backend con base de datos.

---

## 🆘 ¿Necesitas Ayuda?

Si tienes problemas, puedes:
1. Revisar la documentación de cada plataforma
2. Buscar tutoriales en YouTube
3. Preguntarme cualquier duda específica

¡Buena suerte con tu despliegue! 🚀

