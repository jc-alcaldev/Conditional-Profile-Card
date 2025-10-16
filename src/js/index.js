
// --- index.js ---

// 1. Mapeo de colores
const colorMap = {
    online: { bg: 'green-bg', btn: 'green-btn', text: 'ONLINE' },
    offline: { bg: 'red-bg', btn: 'red-btn', text: 'OFFLINE' },
    busy: { bg: 'blue-bg', btn: 'blue-btn', text: 'OCUPADO' }
};

// 2. Función principal que se ejecuta al cambiar el formulario (Relación 3)
function updateProfile() {
    // A. Obtener valores (interacción con el DOM del index.html)
    const name = document.getElementById('inputName').value;
    const apellido = document.getElementById('inputApellido').value;
    const redes = document.getElementById('inputRedesSociales').value;
    const location = document.getElementById('inputLocation').value;
    const statusKey = document.getElementById('inputStatus').value;
    const buttonText = document.getElementById('inputButtonText').value;

    // B. Obtener referencias
    const cardHeader = document.getElementById('cardHeader');
    const profileName = document.getElementById('profileName');
    const profileApellido = document.getElementById('profileApellido');
    const profileRedes = document.getElementById('profileRedes');
    const profileLocation = document.getElementById('profileLocation');
    const statusText = document.getElementById('statusText');
    const profileButton = document.getElementById('profileButton');

    // C. Aplicar los cambios de texto
    profileName.textContent = name;
    profileApellido.textContent = apellido;
    profileRedes.textContent = redes;
    profileLocation.textContent = location;
    profileButton.textContent = buttonText;

    // D. Aplicar los cambios condicionales (Color y Estado)
    const statusData = colorMap[statusKey];
    
    // Limpiar clases (las clases vienen del style.css)
    cardHeader.classList.remove('green-bg', 'red-bg', 'blue-bg');
    profileButton.classList.remove('green-btn', 'red-btn', 'blue-btn');

    // Aplicar nuevas clases
    cardHeader.classList.add(statusData.bg);
    profileButton.classList.add(statusData.btn);
    statusText.textContent = statusData.text;
}

// Inicializar la tarjeta al cargar la página (Relación 4: Ejecución)
// El script se ejecutará después de que el DOM esté listo gracias al 'defer' en el HTML.
document.addEventListener('DOMContentLoaded', updateProfile);
