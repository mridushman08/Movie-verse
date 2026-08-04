const API_BASE = '/api';

/* ==========================================================================
   APP STATE MANAGEMENT
   ========================================================================== */
let currentUser = JSON.parse(localStorage.getItem('mv_user')) || null;
let userToken = localStorage.getItem('mv_token') || null;
let watchlist = [];
let activeRatingModalMovieId = null;
let selectedStarValue = 0;

/* ==========================================================================
   CORE INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  checkAuthState();
  fetchMovies();
});

function setupEventListeners() {
  // Live Search listener
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();
      fetchMovies('All', query);
    });
  }

  // Auth Forms
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLogin);

  const regForm = document.getElementById('registerForm');
  if (regForm) regForm.addEventListener('submit', handleRegister);

  // Modal Stars
  document.querySelectorAll('.star-btn').forEach(star => {
    star.addEventListener('click', (e) => {
      selectedStarValue = parseInt(e.target.getAttribute('data-val'));
      updateStarUI(selectedStarValue);
    });
  });
}

/* ==========================================================================
   AUTHENTICATION LOGIC (API CONNECTED)
   ========================================================================== */
function checkAuthState() {
  const loggedOutNav = document.getElementById('loggedOutNav');
  const loggedInNav = document.getElementById('loggedInNav');
  const authSection = document.getElementById('authSection');
  const appDashboard = document.getElementById('appDashboard');

  if (currentUser && userToken) {
    if (loggedOutNav) loggedOutNav.style.display = 'none';
    if (loggedInNav) loggedInNav.style.display = 'flex';
    if (authSection) authSection.style.display = 'none';
    if (appDashboard) appDashboard.style.display = 'block';

    document.getElementById('userBadgeName').innerText = currentUser.username.toUpperCase();
    document.getElementById('profileName').innerText = currentUser.fullName;
    document.getElementById('profileUsername').innerText = `@${currentUser.username}`;
    document.getElementById('avatarLetter').innerText = currentUser.fullName.charAt(0).toUpperCase();

    fetchWatchlist();
    fetchUserReviews();
  } else {
    if (loggedOutNav) loggedOutNav.style.display = 'flex';
    if (loggedInNav) loggedInNav.style.display = 'none';
    if (authSection) authSection.style.display = 'block';
    if (appDashboard) appDashboard.style.display = 'none';
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok) {
      currentUser = { username: data.username, fullName: data.fullName };
      userToken = data.token;
      localStorage.setItem('mv_user', JSON.stringify(currentUser));
      localStorage.setItem('mv_token', userToken);
      checkAuthState();
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (err) {
    console.error("Login Error:", err);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const fullName = document.getElementById('regFullName').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, username, password })
    });

    const data = await res.json();
    if (res.ok) {
      currentUser = { username: data.username, fullName: data.fullName };
      userToken = data.token;
      localStorage.setItem('mv_user', JSON.stringify(currentUser));
      localStorage.setItem('mv_token', userToken);
      checkAuthState();
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (err) {
    console.error("Register Error:", err);
  }
}

function logout() {
  localStorage.removeItem('mv_user');
  localStorage.removeItem('mv_token');
  currentUser = null;
  userToken = null;
  checkAuthState();
}

function toggleAuthMode(mode) {
  document.getElementById('loginCard').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('registerCard').style.display = mode === 'register' ? 'block' : 'none';
}

function showAuthModal(mode) {
  switchSection('home');
  toggleAuthMode(mode);
}

/* ==========================================================================
   NAVIGATION & TAB SWITCHING
   ========================================================================== */
function switchSection(sectionId) {
  document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
  
  const target = document.getElementById(`${sectionId}Section`);
  if (target) target.classList.add('active');

  if (sectionId === 'watchlist') renderWatchlist();
  if (sectionId === 'profile') fetchUserReviews();
}

/* ==========================================================================
   MOVIES & CATALOG LOGIC
   ========================================================================== */
async function fetchMovies(genre = 'All', search = '') {
  try {
    let url = `${API_BASE}/movies?genre=${genre}`;
    if (search) url += `&search=${search}`;

    const res = await fetch(url);
    const movies = await res.json();
    renderCatalog(movies);
  } catch (err) {
    console.error("Fetch Movies Error:", err);
  }
}

function renderCatalog(movieList) {
  const topPicksGrid = document.getElementById('topPicksGrid');
  const browseGrid = document.getElementById('browseGrid');
  const movieCountTag = document.getElementById('movieCountTag');

  if (movieCountTag) movieCountTag.innerText = movieList.length;

  const cardsHTML = movieList.map(movie => createMovieCardHTML(movie)).join('');

  if (topPicksGrid) topPicksGrid.innerHTML = movieList.slice(0, 8).map(m => createMovieCardHTML(m)).join('');
  if (browseGrid) browseGrid.innerHTML = cardsHTML;
}

function createMovieCardHTML(movie) {
  const isWatchlisted = watchlist.some(id => id === movie._id);
  return `
    <div class="movie-card">
      <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" onerror="this.src='https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80'" />
      <div class="movie-details">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-meta">${movie.year} • ${movie.genre} • <span class="acid-text">★ ${movie.rating}</span></p>
        <div class="card-actions">
          <button class="btn-neo btn-acid" onclick="openReviewModal('${movie._id}', '${movie.title.replace(/'/g, "\\'")}')">★ RATE</button>
          <button class="btn-neo btn-outline" onclick="toggleWatchlist('${movie._id}')">
            ${isWatchlisted ? '✓ ADDED' : '+ LIST'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function filterGenre(genre) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.innerText === genre.toUpperCase() || (genre === 'All' && btn.innerText === 'ALL TITLES'));
  });

  fetchMovies(genre);
}

/* ==========================================================================
   WATCHLIST SYSTEM (API CONNECTED)
   ========================================================================== */
async function fetchWatchlist() {
  if (!userToken) return;
  try {
    const res = await fetch(`${API_BASE}/watchlist`, {
      headers: { 'Authorization': `Bearer ${userToken}` }
    });
    const data = await res.json();
    watchlist = data.map(m => m._id);
    document.getElementById('watchlistCount').innerText = watchlist.length;
  } catch (err) {
    console.error("Watchlist Fetch Error:", err);
  }
}

async function toggleWatchlist(movieId) {
  if (!userToken) {
    alert("Please log in to manage your watchlist!");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/watchlist/toggle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({ movieId })
    });

    const updatedWatchlist = await res.json();
    watchlist = updatedWatchlist;
    document.getElementById('watchlistCount').innerText = watchlist.length;

    fetchMovies();
  } catch (err) {
    console.error("Toggle Watchlist Error:", err);
  }
}

/* ==========================================================================
   REVIEWS & MODAL SYSTEM (API CONNECTED)
   ========================================================================== */
function openReviewModal(movieId, title) {
  if (!userToken) {
    alert("Please log in to submit reviews!");
    return;
  }

  activeRatingModalMovieId = movieId;
  selectedStarValue = 0;
  updateStarUI(0);

  document.getElementById('modalMovieTitle').innerText = title.toUpperCase();
  document.getElementById('reviewText').value = '';
  document.getElementById('reviewModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('reviewModal').style.display = 'none';
}

function updateStarUI(val) {
  document.querySelectorAll('.star-btn').forEach(star => {
    const starVal = parseInt(star.getAttribute('data-val'));
    star.classList.toggle('active', starVal <= val);
  });
}

async function submitReview() {
  const text = document.getElementById('reviewText').value.trim();
  if (selectedStarValue === 0) {
    alert("Please select a star rating.");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({
        movieId: activeRatingModalMovieId,
        rating: selectedStarValue,
        text: text || "No written review provided."
      })
    });

    if (res.ok) {
      closeModal();
      fetchMovies();
      switchSection('profile');
    } else {
      alert("Failed to submit review");
    }
  } catch (err) {
    console.error("Submit Review Error:", err);
  }
}

async function fetchUserReviews() {
  if (!userToken) return;
  try {
    const res = await fetch(`${API_BASE}/reviews/me`, {
      headers: { 'Authorization': `Bearer ${userToken}` }
    });
    const reviews = await res.json();
    renderUserReviews(reviews);
  } catch (err) {
    console.error("Fetch Reviews Error:", err);
  }
}

function renderUserReviews(reviews) {
  const container = document.getElementById('userReviewsList');
  if (!reviews || reviews.length === 0) {
    container.innerHTML = '<div class="empty-box"><p>NO REVIEWS SUBMITTED YET.</p></div>';
    return;
  }

  container.innerHTML = reviews.map(r => `
    <div class="review-item">
      <h4>${r.movie ? r.movie.title : 'Movie'} — <span class="acid-text">★ ${r.rating}/5</span></h4>
      <p style="margin: 8px 0; color: #ddd;">"${r.text}"</p>
      <small style="color: var(--text-muted);">${new Date(r.createdAt).toLocaleDateString()}</small>
    </div>
  `).join('');
}