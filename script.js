const TIPS_DATA = [
    { icon: '<i class="fas fa-broom"></i>', text: "Mantén tu PC libre de polvo para evitar sobrecalentamiento y daños en los componentes." },
    { icon: '<i class="fas fa-save"></i>', text: "Realiza copias de seguridad de tus archivos importantes al menos una vez al mes." },
    { icon: '<i class="fas fa-laptop"></i>', text: "No obstruyas las salidas de aire de tu laptop; úsala siempre sobre superficies rígidas." },
    { icon: '<i class="fas fa-power-off"></i>', text: "Reinicia tu computadora regularmente para liberar memoria y mantenerla rápida." },
    { icon: '<i class="fas fa-plug"></i>', text: "Utiliza un regulador de voltaje para proteger tu equipo de apagones eléctricos." },
    { icon: '<i class="fas fa-shield-virus"></i>', text: "Mantén tu antivirus actualizado para proteger tu información personal y laboral." },
    { icon: '<i class="fas fa-trash-alt"></i>', text: "Desinstala programas que no uses para liberar espacio y mejorar el rendimiento." },
    { icon: '<i class="fas fa-sync-alt"></i>', text: "Mantén tu sistema operativo actualizado para recibir parches de seguridad y mejoras." },
    { icon: '<i class="fas fa-ban"></i>', text: "Evita comer o beber cerca de tu equipo; los líquidos son el enemigo número uno de la electrónica." },
    { icon: '<i class="fas fa-key"></i>', text: "Usa contraseñas seguras y diferentes para cada cuenta; considera un gestor de contraseñas." },
    { icon: '<i class="fas fa-rocket"></i>', text: "Si tu PC está lenta, considera cambiar tu disco duro mecánico (HDD) por una unidad de estado sólido (SSD)." },
    { icon: '<i class="fab fa-usb"></i>', text: "No desconectes dispositivos USB sin expulsarlos con seguridad para evitar corrupción de datos." },
    { icon: '<i class="fas fa-envelope-open-text"></i>', text: "Ten cuidado con los correos electrónicos sospechosos (Phishing), no abras enlaces de desconocidos." },
    { icon: '<i class="fas fa-keyboard"></i>', text: "Limpia tu teclado y mouse regularmente con alcohol isopropílico para mantener la higiene." },
    { icon: '<i class="fas fa-cloud-bolt"></i>', text: "Desconecta tu equipo durante tormentas eléctricas si no tienes un UPS o supresor de picos." },
    { icon: '<i class="fas fa-thermometer-half"></i>', text: "Monitorea las temperaturas de tu CPU y GPU si notas que los ventiladores suenan mucho." }
];

document.addEventListener('DOMContentLoaded', function() {
    initTipsCarousel();
    initMobileMenu();
});

function initTipsCarousel() {
    const tipElement = document.getElementById('tip-text');
    if (!tipElement) return;

    let currentIndex = Math.floor(Math.random() * TIPS_DATA.length);
    
    function updateTip() {
        tipElement.classList.add('fade-out');
        
        setTimeout(() => {
            tipElement.innerHTML = `${TIPS_DATA[currentIndex].icon} ${TIPS_DATA[currentIndex].text}`;
            tipElement.classList.remove('fade-out');
            currentIndex = (currentIndex + 1) % TIPS_DATA.length;
        }, 500);
    }

    updateTip();
    setInterval(updateTip, 5000);
}

function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const navLinks = document.querySelector('.nav-links');

    if (!menuToggle || !navLinks) return;

    const toggleMenu = () => navLinks.classList.toggle('active');
    const closeMenu = () => navLinks.classList.remove('active');

    menuToggle.addEventListener('click', toggleMenu);

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', closeMenu);
    }

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}