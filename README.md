# Web Personal y Portfolio — Unai Cerezo ⚽
> Entrenador de Fútbol (UEFA C / Nivel 1 Sala) & Grado en Ciencias de la Actividad Física y del Deporte (CAFYD)

Sitio web profesional, moderno, ultra-rápido y con estética deportiva de alto rendimiento. Desarrollado con HTML5 semántico, Tailwind CSS, iconos Lucide y micro-interacciones interactivas, preparado para desplegarse en **Netlify** en menos de 1 minuto.

---

## 🚀 Cómo Desplegar en Netlify en 60 Segundos

Tienes dos opciones muy sencillas:

### Opción 1: Arrastrar y Soltar (Netlify Drop) — ¡La más rápida!
1. Entra en tu cuenta de [Netlify](https://app.netlify.com) y ve a [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta completa `unai-cerezo-portfolio` al recuadro en el navegador.
3. ¡Listo! En 5 segundos tendrás una URL pública activa (por ejemplo: `https://unai-cerezo.netlify.app`).
4. Si quieres cambiar el nombre de la URL o añadir tu propio dominio (ej. `unaicerezo.es` o `unaicerezo.com`), puedes hacerlo gratis desde **Site Configuration > Domain Management** en Netlify.

### Opción 2: Conectar con GitHub (Actualizaciones Automáticas)
1. Sube esta carpeta a un nuevo repositorio en tu cuenta de GitHub (ej. `unai-cerezo-web`).
2. En Netlify, pulsa en **"Add new site" > "Import an existing project"**.
3. Selecciona tu repositorio de GitHub.
4. En la configuración:
   - **Publish directory:** `.` (o déjalo en blanco)
   - **Build command:** *(dejar en blanco)*
5. Pulsa **Deploy site**. A partir de ese momento, cada vez que hagas un cambio en GitHub, Netlify actualizará tu web automáticamente.

---

## 📬 Formulario de Contacto (Netlify Forms)
El formulario de contacto de la web ya viene preconfigurado con el atributo nativo de Netlify (`data-netlify="true"`).

* Cada vez que un club, director deportivo o visitante rellene el formulario, el mensaje se guardará en tu panel de control de Netlify (**Forms**).
* Puedes activar las notificaciones por correo electrónico en **Site configuration > Notifications > Form submissions** para que cada mensaje te llegue directamente a `u.cg@icloud.com`.

---

## 📁 Estructura del Proyecto

```
unai-cerezo-portfolio/
│
├── index.html                   # Página principal completa
├── netlify.toml                 # Configuración de despliegue y cabeceras de seguridad
├── README.md                    # Esta guía
│
└── assets/
    ├── css/
    │   └── styles.css           # Estilos personalizados, gradientes y animaciones
    ├── js/
    │   └── main.js              # Filtros de experiencia, menú móvil, copiar al portapapeles
    ├── img/                     # Carpeta para tus fotos adicionales
    └── cv-unai-cerezo.pdf       # Tu currículum original (descargable directamente)
```

---

## 🛠️ Personalización
* **Foto de Perfil:** Si quieres usar tu propia foto en lugar del icono atlético en la tarjeta superior, simplemente guarda tu foto en `assets/img/unai.jpg` y edita en `index.html` la etiqueta de la tarjeta.
* **Descarga de CV:** El botón "Descargar CV" ya está enlazado a tu archivo `assets/cv-unai-cerezo.pdf`. Si actualizas tu CV en el futuro, solo sustituye ese archivo manteniendo el mismo nombre.
