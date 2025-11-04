document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.app-screen');
    const saveBtn = document.querySelector('.save-btn');
    const savedNote = document.querySelector('.nota-guardado');
    const currentDateElement = document.getElementById('current-date');
    const actividadTitulo = document.getElementById('actividad-titulo');

    // --- Funcionalidad 1: Navegación ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-section');

            // 1. Ocultar todas las pantallas y desactivar botones
            screens.forEach(screen => screen.classList.remove('active'));
            navItems.forEach(nav => nav.classList.remove('active-nav'));

            // 2. Mostrar la pantalla objetivo y activar el botón
            document.getElementById(targetId).classList.add('active');
            item.classList.add('active-nav');
        });
    });

    // --- Funcionalidad 2: Actualizar Fecha y Actividad ---
    const updateHeader = () => {
        const date = new Date();
        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        currentDateElement.textContent = `Hoy: ${date.toLocaleDateString('es-ES', options)}`;

        // Lógica simple para determinar la actividad diaria basada en el día de la semana
        const dayOfWeek = date.getDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
        const activities = [
            "⭐ Arte y Conexión (Domingo)",
            "💫 Visualización (Lunes)",
            "🎶 Música & Estimulación (Martes)",
            "🗣️ Estimulación Verbal (Miércoles)",
            "✍️ Escritura Creativa (Jueves)",
            "🤝 Actividad en Pareja (Viernes)",
            "🧘 Yoga Prenatal (Sábado)"
        ];
        
        actividadTitulo.textContent = activities[dayOfWeek];
    };

    updateHeader();

    // --- Funcionalidad 3: Guardar Diario (Simulación) ---
    saveBtn.addEventListener('click', () => {
        const emocion = document.getElementById('emocion-input').value;
        const sueños = document.getElementById('sueños-input').value;
        
        if (emocion || sueños) {
            // Aquí se simularía el almacenamiento real (ej. en localStorage o una base de datos)
            console.log("Diario guardado:", { emocion, sueños });
            
            // Mostrar nota de guardado
            savedNote.style.display = 'block';
            setTimeout(() => {
                savedNote.style.display = 'none';
            }, 3000);
            
            // Opcional: Limpiar campos
            // document.getElementById('emocion-input').value = '';
            // document.getElementById('sueños-input').value = '';
        } else {
            alert("Escribe algo en el diario antes de guardar.");
        }
    });
});