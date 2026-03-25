document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let currentUser = JSON.parse(localStorage.getItem('marvel_current_user')) || null;
    let favorites = currentUser ? JSON.parse(localStorage.getItem(`marvel_favorites_${currentUser.username}`)) || [] : [];
    let characterPage = 1;
    const itemsPerPage = 4;

    // --- DOM Elements ---
    const newsContainer = document.getElementById('news-container');
    const charactersContainer = document.getElementById('characters-container');
    const moviesContainer = document.getElementById('movies-container');
    const comicsContainer = document.getElementById('comics-container');
    const gamesContainer = document.getElementById('games-container');
    const favoritesContainer = document.getElementById('favorites-container');
    const favoritesSection = document.getElementById('favorites-section');
    
    const themeToggle = document.getElementById('theme-toggle');
    const navbarFavorites = document.getElementById('navbar-favorites');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const searchInput = document.getElementById('search-input');
    const searchSuggestions = document.getElementById('search-suggestions');
    const modalOverlay = document.getElementById('modal-overlay');
    const loadMoreBtn = document.getElementById('load-more-characters');

    // Auth Elements
    const loginTrigger = document.getElementById('login-trigger');
    const loginModal = document.getElementById('login-modal-overlay');
    const closeLoginBtn = document.getElementById('close-login-modal');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const signupSwitch = document.getElementById('signup-switch');
    const loginSwitch = document.getElementById('login-switch');
    const userInfo = document.getElementById('user-info');
    const usernameDisplay = document.getElementById('username-display');
    const logoutBtn = document.getElementById('logout-btn');

    // --- Initialization ---
    initTheme();
    updateAuthUI();
    renderAllSections();
    fetchRealTimeNews();

    // --- Core Functions ---

    function initTheme() {
        const savedTheme = localStorage.getItem('marvel_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('marvel_theme', newTheme);
        updateThemeIcon(newTheme);
    }

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    function renderCards(container, data, limit = null) {
        if (!container) return;
        container.innerHTML = '';
        const displayData = limit ? data.slice(0, limit) : data;

        displayData.forEach(item => {
            const isFav = favorites.includes(item.id);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}">
                    <i class="fas fa-heart"></i>
                </div>
                <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy" onerror="this.onerror=null; this.src='https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg';">
                <div class="card-content">
                    <span class="card-category">${item.category}</span>
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-desc">${item.description}</p>
                </div>
            `;
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.fav-btn')) {
                    openModal(item);
                }
            });
            
            card.querySelector('.fav-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavorite(item.id, e.currentTarget);
            });

            container.appendChild(card);
        });
    }

    function renderAllSections() {
        renderCards(charactersContainer, marvelData.characters, characterPage * itemsPerPage);
        renderCards(moviesContainer, marvelData.movies);
        renderCards(comicsContainer, marvelData.comics);
        renderCards(gamesContainer, marvelData.games);
        renderFavorites();
    }

    function renderFavorites() {
        if (!currentUser) {
            favoritesSection.style.display = 'none';
            return;
        }

        const allItems = [
            ...marvelData.characters,
            ...marvelData.movies,
            ...marvelData.comics,
            ...marvelData.games
        ];
        const favItems = allItems.filter(item => favorites.includes(item.id));
        
        if (favItems.length > 0) {
            favoritesSection.style.display = 'block';
            renderCards(favoritesContainer, favItems);
        } else {
            favoritesSection.style.display = 'none';
        }
    }

    async function fetchRealTimeNews() {
        try {
            const news = marvelData.news;
            newsContainer.innerHTML = '';
            
            news.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card news-card';
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" class="card-img" loading="lazy">
                    <div class="card-content">
                        <span class="card-category">Latest News</span>
                        <h3 class="card-title">${item.title}</h3>
                        <p class="card-desc">${item.description}</p>
                        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn" style="margin-top:15px; width: 100%; text-align: center;">Read More</a>
                    </div>
                `;
                newsContainer.appendChild(card);
            });
        } catch (error) {
            console.error('Error fetching news:', error);
            newsContainer.innerHTML = '<p>Unable to load live news. Showing offline updates.</p>';
        }
    }

    // --- Search Logic (Live Suggestions & Debounce) ---
    let searchTimeout;
    function handleSearchInput(query) {
        clearTimeout(searchTimeout);
        if (!query) {
            searchSuggestions.style.display = 'none';
            renderAllSections();
            return;
        }

        searchTimeout = setTimeout(() => {
            const q = query.toLowerCase();
            const allItems = [
                ...marvelData.characters,
                ...marvelData.movies,
                ...marvelData.comics,
                ...marvelData.games
            ];

            const matches = allItems.filter(item => 
                item.name.toLowerCase().includes(q) || 
                item.description.toLowerCase().includes(q)
            ).slice(0, 5); 

            if (matches.length > 0) {
                searchSuggestions.innerHTML = '';
                matches.forEach(match => {
                    const div = document.createElement('div');
                    div.className = 'suggestion-item';
                    div.style.padding = '10px 15px';
                    div.style.cursor = 'pointer';
                    div.style.borderBottom = '1px solid rgba(226, 54, 54, 0.2)';
                    div.innerHTML = `<span style="color: var(--primary-red); font-weight: 700;">${match.category}:</span> ${match.name}`;
                    div.addEventListener('click', () => {
                        searchInput.value = match.name;
                        searchSuggestions.style.display = 'none';
                        filterSections(match.name);
                    });
                    searchSuggestions.appendChild(div);
                });
                searchSuggestions.style.display = 'block';
            } else {
                searchSuggestions.style.display = 'none';
            }

            filterSections(q);
        }, 300);
    }

    function filterSections(query) {
        const q = query.toLowerCase();
        const results = (data) => data.filter(item => 
            item.name.toLowerCase().includes(q) || 
            item.description.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        );

        const charMatches = results(marvelData.characters);
        const movieMatches = results(marvelData.movies);
        const comicMatches = results(marvelData.comics);
        const gameMatches = results(marvelData.games);

        renderCards(charactersContainer, charMatches);
        renderCards(moviesContainer, movieMatches);
        renderCards(comicsContainer, comicMatches);
        renderCards(gamesContainer, gameMatches);
        
        toggleSectionVisibility(charactersContainer, charMatches.length);
        toggleSectionVisibility(moviesContainer, movieMatches.length);
        toggleSectionVisibility(comicsContainer, comicMatches.length);
        toggleSectionVisibility(gamesContainer, gameMatches.length);
    }

    function toggleSectionVisibility(container, count) {
        const section = container.closest('section');
        section.style.display = count > 0 ? 'block' : 'none';
    }

    // --- Authentication Logic ---
    function updateAuthUI() {
        if (currentUser) {
            loginTrigger.style.display = 'none';
            userInfo.style.display = 'flex';
            usernameDisplay.innerText = currentUser.username;
            favorites = JSON.parse(localStorage.getItem(`marvel_favorites_${currentUser.username}`)) || [];
        } else {
            loginTrigger.style.display = 'block';
            userInfo.style.display = 'none';
            favorites = [];
        }
        renderAllSections();
    }

    function handleLogin(e) {
        e.preventDefault();
        const user = document.getElementById('login-username').value;
        const pass = document.getElementById('login-password').value;
        const users = JSON.parse(localStorage.getItem('marvel_users')) || [];
        
        const found = users.find(u => u.username === user && u.password === pass);
        if (found) {
            currentUser = { username: user };
            localStorage.setItem('marvel_current_user', JSON.stringify(currentUser));
            updateAuthUI();
            closeLoginModalFunc();
            alert(`Welcome back, ${user}!`);
        } else {
            alert('Invalid credentials!');
        }
    }

    function handleSignup(e) {
        e.preventDefault();
        const user = document.getElementById('signup-username').value;
        const pass = document.getElementById('signup-password').value;
        const users = JSON.parse(localStorage.getItem('marvel_users')) || [];

        if (users.find(u => u.username === user)) {
            alert('Username already exists!');
            return;
        }

        users.push({ username: user, password: pass });
        localStorage.setItem('marvel_users', JSON.stringify(users));
        alert('Signup successful! Please login.');
        signupForm.reset();
        signupForm.style.display = 'none';
        loginForm.style.display = 'flex';
    }

    function closeLoginModalFunc() {
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // --- Modal Logic ---
    function openModal(item) {
        document.getElementById('modal-image').src = item.image;
        document.getElementById('modal-title').innerText = item.name;
        document.getElementById('modal-category').innerText = item.category;
        document.getElementById('modal-details').innerText = item.details || item.description;
        document.getElementById('modal-link').href = item.link;
        document.getElementById('modal-link').setAttribute('rel', 'noopener noreferrer');
        
        const platformsDiv = document.getElementById('modal-platforms');
        platformsDiv.innerHTML = '';
        if (item.platforms) {
            item.platforms.forEach(p => {
                const badge = document.createElement('span');
                badge.style.padding = '4px 8px';
                badge.style.background = 'var(--primary-red)';
                badge.style.borderRadius = '4px';
                badge.style.fontSize = '0.7rem';
                badge.style.fontWeight = '700';
                badge.innerText = p;
                platformsDiv.appendChild(badge);
            });
        }

        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // --- Favorites Logic ---
    function toggleFavorite(id, element) {
        if (!currentUser) {
            alert('Please login to add favorites!');
            loginModal.style.display = 'flex';
            return;
        }

        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
            element.classList.remove('active');
        } else {
            favorites.push(id);
            element.classList.add('active');
        }
        localStorage.setItem(`marvel_favorites_${currentUser.username}`, JSON.stringify(favorites));
        renderFavorites();
    }

    // --- Event Listeners ---
    themeToggle.addEventListener('click', toggleTheme);

    navbarFavorites.addEventListener('click', () => {
        favoritesSection.scrollIntoView({ behavior: 'smooth' });
        if (!currentUser) {
            alert('Please login to view your favorites!');
            loginModal.style.display = 'flex';
        } else if (favorites.length === 0) {
            alert('You haven\'t added any favorites yet!');
        }
    });
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchSuggestions.style.display = 'none';
        }
    });

    document.getElementById('close-modal').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Auth Listeners
    loginTrigger.addEventListener('click', () => {
        loginModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    closeLoginBtn.addEventListener('click', closeLoginModalFunc);
    
    signupSwitch.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'flex';
    });

    loginSwitch.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'flex';
    });

    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    
    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('marvel_current_user');
        updateAuthUI();
    });

    loadMoreBtn.addEventListener('click', () => {
        characterPage++;
        const total = marvelData.characters.length;
        renderCards(charactersContainer, marvelData.characters, characterPage * itemsPerPage);
        if (characterPage * itemsPerPage >= total) {
            loadMoreBtn.style.display = 'none';
        }
    });

});
