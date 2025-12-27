// app.js - Funcionalidades básicas del frontend
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sitio web cargado');
    
    // Elementos del DOM
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');
    const ctaPrincipal = document.getElementById('ctaPrincipal');
    const serverStatus = document.getElementById('serverStatus');
    const apiStatus = document.getElementById('apiStatus');
    const refreshBtn = document.getElementById('refreshStatus');
    const visitCounter = document.getElementById('visitCounter');
    
    // URL del backend
    const API_URL = 'http://localhost:3000/api';
    
    // 1. Menú móvil
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // 2. CTA Principal
    ctaPrincipal.addEventListener('click', function() {
        alert('¡Excelente! Vamos a comenzar tu proyecto.');
        document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    });
    
    // 3. Comprobar estado del servidor
    refreshBtn.addEventListener('click', checkServerStatus);
    
    // 4. Manejo del formulario
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            mensaje: document.getElementById('mensaje').value
        };
        
        if (!formData.nombre || !formData.email || !formData.mensaje) {
            showFormResponse('Por favor, completa todos los campos.', 'error');
            return;
        }
        
        try {
            const response = await fetch(`${API_URL}/contacto`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                showFormResponse('¡Mensaje enviado con éxito!', 'success');
                contactForm.reset();
            } else {
                showFormResponse('Error al enviar el mensaje.', 'error');
            }
        } catch (error) {
            showFormResponse('Error de conexión con el servidor.', 'error');
        }
    });
    
    // Funciones auxiliares
    async function checkServerStatus() {
        serverStatus.textContent = 'Comprobando...';
        apiStatus.textContent = 'Comprobando...';
        
        try {
            const response = await fetch(`${API_URL}/health`);
            if (response.ok) {
                serverStatus.textContent = '✅ En línea';
                serverStatus.style.color = '#27ae60';
                
                const apiResponse = await fetch(`${API_URL}/test`);
                if (apiResponse.ok) {
                    apiStatus.textContent = '✅ Funcionando';
                    apiStatus.style.color = '#27ae60';
                }
            }
        } catch (error) {
            serverStatus.textContent = '❌ Error de conexión';
            serverStatus.style.color = '#e74c3c';
            apiStatus.textContent = '❌ No disponible';
            apiStatus.style.color = '#e74c3c';
        }
    }
    
    function showFormResponse(message, type) {
        formResponse.textContent = message;
        formResponse.className = `response-message ${type}`;
    }
    
    // Estado inicial
    checkServerStatus();
});