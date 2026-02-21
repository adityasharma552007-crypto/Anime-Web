document.addEventListener('DOMContentLoaded', () => {
    // Mock Data
    const latestAnime = [
        { title: "Celestial Guardians", genre: "Magic, Fantasy", rating: "8.7", badge: "EP 08 / SUB", image: "assets/poster4.png" },
        { title: "Iron Court", genre: "Sports, Drama", rating: "9.0", badge: "EP 15 / SUB", image: "assets/poster5.png" },
        { title: "Beyond the Horizon (Special)", genre: "Adventure", rating: "9.5", badge: "MOVIE / SUB", image: "assets/hero.png" },
    ];

    const latestGrid = document.getElementById('latest-grid');

    // Populate Latest Grid
    function populateLatest() {
        if (!latestGrid) return;

        latestGrid.innerHTML = latestAnime.map(anime => `
            <div class="anime-card">
                <div class="card-img">
                    <img src="${anime.image}" alt="${anime.title}">
                    <span class="card-badge">${anime.badge}</span>
                </div>
                <div class="card-content">
                    <h3>${anime.title}</h3>
                    <div class="card-info">
                        <span>${anime.genre}</span>
                        <span>⭐ ${anime.rating}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    populateLatest();

    // Sticky Header Logic
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.8rem 5%';
            header.style.backgroundColor = 'rgba(11, 12, 16, 0.8)';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            header.style.padding = '1.2rem 5%';
            header.style.backgroundColor = 'rgba(11, 12, 16, 0.4)';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
        }
    });

    // Search Interaction (Visual only)
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.anime-card');

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if (title.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // Smooth Appearance on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
});
