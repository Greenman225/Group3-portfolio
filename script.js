document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const content = document.querySelector('.content');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('active');
        content.classList.toggle('shifted');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!sidebar.contains(event.target) && !hamburger.contains(event.target)) {
            hamburger.classList.remove('active');
            sidebar.classList.remove('active');
            content.classList.remove('shifted');
        }
    });
});