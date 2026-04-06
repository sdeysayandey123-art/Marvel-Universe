document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let currentUser = JSON.parse(localStorage.getItem('marvel_current_user')) || null;
    let favorites = currentUser ? JSON.parse(localStorage.getItem(`marvel_favorites_${currentUser.username}`)) || [] : [];
    const pagination = {
        characters: 1,
        movies: 1,
        comics: 1,
        games: 1
    };
    const itemsPerPage = 6; // Increased from 4 for better desktop experience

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
    
    // Load More Buttons
    const loadMoreBtns = {
        characters: document.getElementById('load-more-characters'),
        movies: document.getElementById('load-more-movies'),
        comics: document.getElementById('load-more-comics'),
        games: document.getElementById('load-more-games')
    };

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
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');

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
            const proxiedImage = item.image.startsWith('http') ? `https://images.weserv.nl/?url=${encodeURIComponent(item.image)}&w=400&fit=cover` : item.image;
            card.innerHTML = `
                <div class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}">
                    <i class="fas fa-heart"></i>
                </div>
                <img src="${proxiedImage}" alt="${item.name}" class="card-img" loading="lazy" 
                    onerror="this.onerror=null; this.classList.add('img-error'); this.src='https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg';">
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
        renderCards(charactersContainer, marvelData.characters, pagination.characters * itemsPerPage);
        renderCards(moviesContainer, marvelData.movies, pagination.movies * itemsPerPage);
        renderCards(comicsContainer, marvelData.comics, pagination.comics * itemsPerPage);
        renderCards(gamesContainer, marvelData.games, pagination.games * itemsPerPage);
        
        // Update Load More visibility
        Object.keys(loadMoreBtns).forEach(category => {
            const containerMap = {
                characters: charactersContainer,
                movies: moviesContainer,
                comics: comicsContainer,
                games: gamesContainer
            };
            toggleSectionVisibility(containerMap[category], marvelData[category].length, category);
        });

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
                const proxiedImage = item.image.startsWith('http') ? `https://images.weserv.nl/?url=${encodeURIComponent(item.image)}&w=600&fit=cover` : item.image;
                card.innerHTML = `
                    <img src="${proxiedImage}" alt="${item.title || item.name}" class="card-img" loading="lazy"
                        onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg'">
                    <div class="card-content">
                        <span class="card-category">Latest News</span>
                        <h3 class="card-title">${item.title || item.name}</h3>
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
                item.category.toLowerCase().includes(q)
            ).slice(0, 8); 

            if (matches.length > 0) {
                searchSuggestions.innerHTML = '';
                matches.forEach(match => {
                    const div = document.createElement('div');
                    div.className = 'suggestion-item';
                    div.style.padding = '12px 15px';
                    div.style.cursor = 'pointer';
                    div.style.borderBottom = '1px solid rgba(226, 54, 54, 0.2)';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.gap = '10px';
                    
                    const highlightedName = match.name.replace(new RegExp(`(${q})`, 'gi'), '<span style="background: rgba(226, 54, 54, 0.3); color: white;">$1</span>');
                    
                    div.innerHTML = `
                        <img src="${match.image}" style="width: 30px; height: 30px; object-fit: cover; border-radius: 4px;" onerror="this.src='./Marvel_Logo.jpg.png'">
                        <div>
                            <div style="font-size: 0.85rem; font-weight: 700;">${highlightedName}</div>
                            <div style="font-size: 0.7rem; color: var(--primary-red); text-transform: uppercase;">${match.category}</div>
                        </div>
                    `;
                    div.addEventListener('click', () => {
                        searchInput.value = match.name;
                        searchSuggestions.style.display = 'none';
                        openModal(match);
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

    function toggleSectionVisibility(container, count, category = null) {
        const section = container.closest('section');
        section.style.display = count > 0 ? 'block' : 'none';
        
        // Handle Load More visibility
        if (category && loadMoreBtns[category]) {
            const isSearching = searchInput.value.length > 0;
            const hasMore = (pagination[category] * itemsPerPage < count);
            loadMoreBtns[category].style.display = (isSearching || !hasMore) ? 'none' : 'block';
        }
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
        const modalImg = document.getElementById('modal-image');
        modalImg.classList.remove('img-error');
        const proxiedImage = item.image.startsWith('http') ? `https://images.weserv.nl/?url=${encodeURIComponent(item.image)}&w=800` : item.image;
        modalImg.src = proxiedImage;
        modalImg.onerror = () => { 
            modalImg.onerror = null; 
            modalImg.classList.add('img-error'); 
            modalImg.src = 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg'; 
        };
        
        document.getElementById('modal-title').innerText = item.name;
        document.getElementById('modal-category').innerText = item.category;
        document.getElementById('modal-details').innerText = item.details || item.description;
        
        const modalLink = document.getElementById('modal-link');
        modalLink.href = item.link;
        modalLink.innerText = item.category === 'Characters' ? 'View on Wikipedia' : 'Learn More';
        
        const platformsDiv = document.getElementById('modal-platforms');
        platformsDiv.innerHTML = '';
        
        // Category specific logic
        if (item.category === 'Movies' && item.ott_links) {
            item.ott_links.forEach(ott => {
                const ottBtn = document.createElement('a');
                ottBtn.href = ott.url;
                ottBtn.target = '_blank';
                ottBtn.className = 'btn';
                ottBtn.style.padding = '5px 12px';
                ottBtn.style.fontSize = '0.75rem';
                ottBtn.style.background = '#1a1a1a';
                ottBtn.style.border = '1px solid var(--primary-red)';
                ottBtn.innerHTML = `<i class="fas fa-play" style="margin-right: 5px;"></i> ${ott.platform}`;
                platformsDiv.appendChild(ottBtn);
            });
        } else if (item.category === 'Games' && item.steam_url) {
            const steamBtn = document.createElement('a');
            steamBtn.href = item.steam_url;
            steamBtn.target = '_blank';
            steamBtn.className = 'btn';
            steamBtn.style.background = '#000';
            steamBtn.innerHTML = `<i class="fab fa-steam" style="margin-right: 8px;"></i> View on Steam`;
            platformsDiv.appendChild(steamBtn);
        } else if (item.category === 'Comics' && item.reading_url) {
            const readBtn = document.createElement('a');
            readBtn.href = item.reading_url;
            readBtn.target = '_blank';
            readBtn.className = 'btn';
            readBtn.innerHTML = `<i class="fas fa-book-open" style="margin-right: 8px;"></i> Read Online`;
            platformsDiv.appendChild(readBtn);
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

    hamburgerMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburgerMenu.querySelector('i');
        icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburgerMenu.querySelector('i').className = 'fas fa-bars';
        });
    });

    navbarFavorites.addEventListener('click', () => {
        favoritesSection.scrollIntoView({ behavior: 'smooth' });
        if (!currentUser) {
            alert('Please login to view your favorites!');
            loginModal.style.display = 'flex';
        } else if (favorites.length === 0) {
            alert('You haven\'t added any favorites yet!');
        }
    });
    
    searchInput.addEventListener('input', (e) => handleSearchInput(e.target.value));

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchSuggestions.style.display = 'none';
        }
        if (!e.target.closest('.nav-links') && !e.target.closest('.hamburger')) {
            navLinks.classList.remove('active');
            hamburgerMenu.querySelector('i').className = 'fas fa-bars';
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

    // Load More Event Listeners
    Object.keys(loadMoreBtns).forEach(category => {
        if (loadMoreBtns[category]) {
            loadMoreBtns[category].addEventListener('click', () => {
                pagination[category]++;
                renderAllSections();
            });
        }
    });

});
