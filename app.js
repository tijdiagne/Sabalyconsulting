document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const scrollThreshold = window.innerHeight * 0.7; // 70vh
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Vérifier aussi au chargement de la page
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add('scrolled');
    }
});

